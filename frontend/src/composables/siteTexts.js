/**
 * Site-wide editable text runtime.
 *
 * Design goals (stable / low risk):
 * - Keys are derived from route + DOM structure + text-node index, never from
 *   the editable text itself.
 * - Every override stores the original source text. Before applying it, the
 *   runtime verifies that the current DOM node still holds that source text
 *   (or already holds the saved text). If the page structure changed, the
 *   override is skipped instead of being applied to the wrong element.
 * - The runtime only changes text nodes / placeholder attributes; the layout
 *   is never replaced or re-parented. Empty edits keep a zero-width text node
 *   so line boxes (and buttons) do not collapse.
 * - Teleported UI (modals, drawer, toasts) is covered; the editor toolbar and
 *   panel live outside the editable tree and are ignored by the scanner.
 */
import { reactive } from 'vue'
import { siteTexts as siteTextsApi } from '../api/http'
import { useToast } from './useToast'

const { success: toastSuccess, error: toastError } = useToast()

const ZERO_WIDTH = '\u200B'
const MAX_TEXT = 2000
const KEY_VERSION = 'v2'
const OBSERVER_OPTIONS = { childList: true, subtree: true, characterData: true }

const overrides = new Map()
const nodeStates = new WeakMap()
const placeholderStates = new WeakMap()
const registry = new Map()
let markedHosts = new Set()
let observer = null
let applyTimer = null
let runtimeStarted = false
let pendingJump = null
let jumpTimer = null
let jumpDeadline = 0

export const siteTextState = reactive({
  editing: false,
  editor: null,
  saving: false,
  loaded: false,
  loadError: '',
})

function hashRouteParts() {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash || ''
  if (!hash.startsWith('#/')) return null
  const value = hash.slice(1)
  const queryIndex = value.indexOf('?')
  return {
    path: queryIndex >= 0 ? value.slice(0, queryIndex) || '/' : value || '/',
    search: queryIndex >= 0 ? value.slice(queryIndex) : '',
  }
}

function currentRoute() {
  if (typeof window === 'undefined') return '/'
  const hash = hashRouteParts()
  if (hash) return `${hash.path}${hash.search}`
  return `${window.location.pathname}${window.location.search}` || '/'
}

function currentPathname() {
  if (typeof window === 'undefined') return '/'
  const hash = hashRouteParts()
  if (hash) return hash.path || '/'
  return window.location.pathname || '/'
}

function stableHash(text) {
  let hash = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

function buildKey(kind, elementPath, suffix) {
  const pathname = currentPathname()
  const full = `${KEY_VERSION}|${pathname}|${kind}|${elementPath}|${suffix}`
  if (full.length <= 500) return full
  return `${KEY_VERSION}|${pathname.slice(0, 160)}|h|${stableHash(full)}`
}

/** Element chain relative to <body>; ignores our own editor UI siblings. */
function buildElementPath(element) {
  if (!element || element === document.body || element.nodeType !== 1) return null
  const chain = []
  let cursor = element
  while (cursor && cursor !== document.body) {
    if (
      cursor.hasAttribute('data-phd-editor-ui') ||
      cursor.hasAttribute('data-phd-ignore')
    ) {
      return null
    }
    const parent = cursor.parentElement
    if (!parent) return null
    const tag = cursor.tagName
    let index = 0
    for (const child of parent.children) {
      if (
        child.hasAttribute('data-phd-editor-ui') ||
        child.hasAttribute('data-phd-ignore')
      ) {
        continue
      }
      if (child.tagName === tag) {
        index += 1
        if (child === cursor) break
      }
    }
    if (!index) return null
    chain.unshift(`${tag.toLowerCase()}:${index}`)
    cursor = parent
  }
  if (!cursor || chain.length === 0) return null
  return chain.join('/')
}

function textIndexOf(node) {
  let index = 0
  let previous = node.previousSibling
  while (previous) {
    if (previous.nodeType === 3) index += 1
    previous = previous.previousSibling
  }
  return index
}

function isSkippedTextElement(element) {
  if (!element) return true
  if (element.closest('[data-phd-editor-ui]')) return true
  if (element.closest('[data-phd-no-edit]')) return true
  if (element.closest('.toast-container')) return true
  if (element.closest('script, style, noscript, template, textarea, select, option, svg')) {
    return true
  }
  if (element.isContentEditable) return true
  return false
}

function isSkippedPlaceholderElement(element) {
  if (!element) return true
  if (element.closest('[data-phd-editor-ui]')) return true
  if (element.closest('[data-phd-no-edit]')) return true
  if (element.closest('.toast-container')) return true
  return false
}

function describePageLocation(route) {
  const title = typeof document !== 'undefined' ? document.title || '' : ''
  return `页面 ${route}${title ? ` · ${title}` : ''}`.slice(0, 300)
}

function describeLocation(element, text, kind) {
  const route = currentRoute()
  const tag = element && element.tagName ? element.tagName.toLowerCase() : ''
  let typeLabel = '文字'
  if (kind === 'placeholder') typeLabel = '占位提示'
  else if (tag === 'button') typeLabel = '按钮'
  else if (tag === 'a') typeLabel = '链接'
  else if (/^h[1-6]$/.test(tag)) typeLabel = '标题'
  else if (tag === 'label') typeLabel = '表单标签'
  else if (tag === 'p') typeLabel = '段落'

  const clean = String(text || '')
    .replace(/\u200B/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const snippet = clean ? clean.slice(0, 28) : '（空）'
  const parts = [`${typeLabel}「${snippet}」`, `页面 ${route}`]

  if (element) {
    if (element.closest('[role="dialog"], .modal-overlay, .modal-card')) parts.push('弹窗')
    else if (element.closest('.drawer-panel')) parts.push('侧边导航')
    else if (element.closest('.admin-shell')) parts.push('管理后台')
    else if (element.closest('header')) parts.push('页头')
    else if (element.closest('footer')) parts.push('页脚')

    const scope = element.closest('main, [role="dialog"], .drawer-panel, .admin-shell, .modal-card')
    if (scope) {
      const heading = scope.querySelector('h1, [role="dialog"] h2, .admin-title')
      if (heading && heading !== element && !heading.contains(element)) {
        const headingText = (heading.textContent || '').replace(/\s+/g, ' ').trim()
        if (headingText) parts.push(`所在区块「${headingText.slice(0, 24)}」`)
      }
    }
  }
  return parts.join(' · ').slice(0, 300)
}

export async function loadSiteTextOverrides() {
  try {
    const data = await siteTextsApi.list()
    overrides.clear()
    const items = Array.isArray(data?.items) ? data.items : []
    for (const item of items) {
      if (!item || typeof item.key !== 'string') continue
      overrides.set(item.key, {
        key: item.key,
        text: String(item.text ?? ''),
        originalText: String(item.originalText ?? ''),
        route: String(item.route ?? ''),
        location: String(item.location ?? ''),
      })
    }
    siteTextState.loaded = true
    siteTextState.loadError = ''
  } catch (error) {
    // Never block the site because the override endpoint is unavailable.
    siteTextState.loaded = true
    siteTextState.loadError = error?.message || '文字覆盖加载失败'
  }
}

function scheduleApply() {
  if (applyTimer) return
  applyTimer = window.setTimeout(() => {
    applyTimer = null
    scanAndApply()
  }, 30)
}

function scanAndApply() {
  if (typeof document === 'undefined' || !document.body) return
  if (observer) observer.disconnect()
  try {
    registry.clear()
    const hosts = new Set()
    const emptyKeys = new Map()

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    let node = walker.nextNode()
    while (node) {
      const next = walker.nextNode()
      const parent = node.parentElement
      if (!parent || isSkippedTextElement(parent)) {
        node = next
        continue
      }

      let state = nodeStates.get(node)
      const raw = node.nodeValue == null ? '' : node.nodeValue
      const blank = raw.replace(/\u200B/g, '').trim() === ''
      if (!state && blank) {
        node = next
        continue
      }

      const elementPath = buildElementPath(parent)
      if (!elementPath) {
        node = next
        continue
      }
      const key = buildKey('t', elementPath, String(textIndexOf(node)))
      if (!key) {
        node = next
        continue
      }

      if (state && state.key !== key) {
        if (state.applied && node.nodeValue !== state.originalText) {
          node.nodeValue = state.originalText
        }
        nodeStates.delete(node)
        state = undefined
      }

      let base
      let override = overrides.get(key)

      if (state) {
        base = state.originalText
        if (override) {
          const target = override.text === '' ? ZERO_WIDTH : override.text
          if (node.nodeValue !== target) node.nodeValue = target
          state.applied = true
        } else {
          if (state.applied && node.nodeValue !== base) node.nodeValue = base
          state.applied = false
          const source = node.nodeValue === ZERO_WIDTH ? '' : node.nodeValue || ''
          if (source !== base) {
            base = source
            state.originalText = base
          }
        }
      } else {
        base = raw === ZERO_WIDTH ? '' : raw
        if (override) {
          const matchesSource = raw === override.originalText
          const matchesSaved =
            raw === override.text || (override.text === '' && raw === ZERO_WIDTH)
          if (matchesSource) {
            const target = override.text === '' ? ZERO_WIDTH : override.text
            if (node.nodeValue !== target) node.nodeValue = target
            nodeStates.set(node, { key, originalText: base, applied: true })
            state = nodeStates.get(node)
          } else if (matchesSaved) {
            nodeStates.set(node, {
              key,
              originalText: override.originalText,
              applied: true,
            })
            state = nodeStates.get(node)
            base = override.originalText
          }
        }
      }

      override = overrides.get(key)
      const applied = Boolean(state && state.applied && override)
      const currentText = applied ? override.text : base
      const originalText = applied ? (state?.originalText ?? override.originalText) : base
      const location = describeLocation(parent, base, 'text')
      registry.set(key, {
        key,
        type: 'text',
        node,
        element: parent,
        text: currentText,
        originalText,
        route: currentRoute(),
        location,
      })
      hosts.add(parent)
      if (applied && currentText === '') emptyKeys.set(parent, key)
      node = next
    }

    const placeholders = document.querySelectorAll('input[placeholder], textarea[placeholder]')
    for (const element of placeholders) {
      if (isSkippedPlaceholderElement(element)) continue
      const elementPath = buildElementPath(element)
      if (!elementPath) continue
      const key = buildKey('a', elementPath, 'placeholder')
      if (!key) continue

      let state = placeholderStates.get(element)
      const raw = element.getAttribute('placeholder') || ''
      if (state && state.key !== key) {
        if (state.applied && element.getAttribute('placeholder') !== state.originalValue) {
          element.setAttribute('placeholder', state.originalValue)
        }
        placeholderStates.delete(element)
        state = undefined
      }

      let base
      let override = overrides.get(key)

      if (state) {
        base = state.originalValue
        if (override) {
          if (element.getAttribute('placeholder') !== override.text) {
            element.setAttribute('placeholder', override.text)
          }
          state.applied = true
        } else {
          if (state.applied) {
            element.setAttribute('placeholder', base)
            state.applied = false
          }
          const source = element.getAttribute('placeholder') || ''
          if (source !== base) {
            base = source
            state.originalValue = base
          }
        }
      } else {
        base = raw
        if (!base.trim() && !override) continue
        if (override && raw === override.originalText) {
          element.setAttribute('placeholder', override.text)
          placeholderStates.set(element, { key, originalValue: base, applied: true })
          state = placeholderStates.get(element)
        }
      }

      if (!base.trim() && !state) continue
      override = overrides.get(key)
      const applied = Boolean(state && state.applied && override)
      const currentText = applied ? override.text : base
      const originalText = applied ? (state?.originalValue ?? override.originalText) : base
      registry.set(key, {
        key,
        type: 'placeholder',
        node: null,
        element,
        text: currentText,
        originalText,
        route: currentRoute(),
        location: describeLocation(element, base, 'placeholder'),
      })
      hosts.add(element)
    }

    document.querySelectorAll('[data-phd-empty-key]').forEach((element) => {
      element.removeAttribute('data-phd-empty-key')
    })
    for (const [element, key] of emptyKeys) {
      element.setAttribute('data-phd-empty-key', key)
    }

    if (siteTextState.editing) {
      for (const element of markedHosts) {
        if (!hosts.has(element)) element.classList.remove('phd-editable-host')
      }
      for (const element of hosts) element.classList.add('phd-editable-host')
      markedHosts = hosts
    } else if (markedHosts.size) {
      for (const element of markedHosts) element.classList.remove('phd-editable-host')
      markedHosts = new Set()
    }
  } finally {
    if (observer) observer.observe(document.body, OBSERVER_OPTIONS)
  }
  tryLocatePendingJump()
}

function getCaretRangeFromPoint(x, y) {
  if (typeof document.caretRangeFromPoint === 'function') {
    return document.caretRangeFromPoint(x, y)
  }
  if (typeof document.caretPositionFromPoint === 'function') {
    const position = document.caretPositionFromPoint(x, y)
    if (position) {
      const range = document.createRange()
      range.setStart(position.offsetNode, position.offset)
      range.collapse(true)
      return range
    }
  }
  return null
}

function findEntryForNode(node) {
  for (const entry of registry.values()) {
    if (entry.type === 'text' && entry.node === node) return entry
  }
  return null
}

function findEntryForElement(element) {
  let best = null
  let bestDepth = Infinity
  for (const entry of registry.values()) {
    if (!entry.element) continue
    if (
      entry.element === element ||
      entry.element.contains(element) ||
      element.contains(entry.element)
    ) {
      const depth = entry.element === element ? 0 : 1
      if (depth < bestDepth) {
        best = entry
        bestDepth = depth
      }
    }
  }
  return best
}

function openSiteTextEditor(entry) {
  if (!entry) return
  siteTextState.editor = {
    key: entry.key,
    type: entry.type,
    node: entry.node,
    element: entry.element,
    text: entry.text ?? '',
    originalText: entry.originalText ?? '',
    route: currentRoute(),
    location:
      entry.location ||
      describeLocation(entry.element, entry.originalText || entry.text, entry.type),
  }
}

const INTERACTIVE_SELECTOR =
  'a[href], button, summary, label, [role="button"], [role="link"], [role="tab"], [role="menuitem"], [role="option"]'
const INTERACTIVE_CLICK_DELAY = 280
let pendingInteractiveClicks = []
let replayingInteractiveClick = false

function cancelPendingInteractiveClicks() {
  for (const item of pendingInteractiveClicks) {
    if (item && item.timer) window.clearTimeout(item.timer)
  }
  pendingInteractiveClicks = []
}

function queueInteractiveClick(control) {
  const item = { control, timer: 0 }
  item.timer = window.setTimeout(() => {
    const index = pendingInteractiveClicks.indexOf(item)
    if (index >= 0) pendingInteractiveClicks.splice(index, 1)
    if (!control || !control.isConnected) return
    try {
      replayingInteractiveClick = true
      control.click()
    } finally {
      replayingInteractiveClick = false
    }
  }, INTERACTIVE_CLICK_DELAY)
  pendingInteractiveClicks.push(item)
}

function findEntryFromEvent(event, target) {
  let entry = null
  const range = getCaretRangeFromPoint(event.clientX, event.clientY)
  if (range) {
    const start = range.startContainer
    if (start && start.nodeType === 3) {
      entry = findEntryForNode(start)
    } else if (start && start.nodeType === 1) {
      const emptyHost = start.closest('[data-phd-empty-key]')
      if (emptyHost) {
        entry = registry.get(emptyHost.getAttribute('data-phd-empty-key')) || null
      }
    }
  }

  if (!entry) {
    const emptyHost = target.closest('[data-phd-empty-key]')
    if (emptyHost) {
      entry = registry.get(emptyHost.getAttribute('data-phd-empty-key')) || null
    }
  }
  if (!entry) entry = findEntryForElement(target)
  return entry
}

function handleEditClick(event) {
  if (!siteTextState.editing || replayingInteractiveClick) return
  const rawTarget = event.target
  const target =
    rawTarget instanceof Element
      ? rawTarget
      : rawTarget && rawTarget.parentElement
        ? rawTarget.parentElement
        : null
  if (!target) return
  if (target.closest('[data-phd-editor-ui]')) return
  if (target.closest('[data-phd-no-edit]')) return

  // 输入类控件保持正常交互；双击时才编辑 placeholder。
  if (target.closest('input, textarea, select, option')) return

  const control = target.closest(INTERACTIVE_SELECTOR)
  if (control) {
    // 链接、按钮等交互控件的操作延时 240ms 执行，
    // 给双击留出窗口；若在窗口内双击，取消单击操作并打开文字编辑面板。
    const entry = findEntryFromEvent(event, target)
    if (!entry) return
    event.preventDefault()
    event.stopPropagation()
    queueInteractiveClick(control)
    return
  }

  const entry = findEntryFromEvent(event, target)
  if (!entry) return

  event.preventDefault()
  event.stopPropagation()
  openSiteTextEditor(entry)
}

function handleEditDblClick(event) {
  if (!siteTextState.editing || replayingInteractiveClick) return
  const rawTarget = event.target
  const target =
    rawTarget instanceof Element
      ? rawTarget
      : rawTarget && rawTarget.parentElement
        ? rawTarget.parentElement
        : null
  if (!target) return
  if (target.closest('[data-phd-editor-ui]')) return
  if (target.closest('[data-phd-no-edit]')) return

  const placeholderElement = target.closest('input[placeholder], textarea[placeholder]')
  if (placeholderElement) {
    const entry = findEntryForElement(placeholderElement)
    if (entry && entry.type === 'placeholder') {
      event.preventDefault()
      event.stopPropagation()
      cancelPendingInteractiveClicks()
      openSiteTextEditor(entry)
    }
    return
  }

  // 只有交互控件需要双击；普通文字单击即可编辑。
  const control = target.closest(INTERACTIVE_SELECTOR)
  if (!control) return
  const entry = findEntryFromEvent(event, target)
  if (!entry) return
  event.preventDefault()
  event.stopPropagation()
  cancelPendingInteractiveClicks()
  openSiteTextEditor(entry)
}

export function enterSiteTextEditing() {
  return startSiteTextEditing()
}

async function startSiteTextEditing() {
  if (siteTextState.editing) return true
  cancelPendingInteractiveClicks()
  const route = currentRoute()
  try {
    await siteTextsApi.recordEnter({
      route,
      location: describePageLocation(route),
    })
  } catch (error) {
    toastError(error?.message || '开启编辑模式失败，请确认管理员登录状态')
    return false
  }
  siteTextState.editing = true
  siteTextState.editor = null
  document.body.classList.add('phd-editing')
  scanAndApply()
  return true
}

export function exitSiteTextEditing() {
  cancelPendingInteractiveClicks()
  siteTextState.editing = false
  siteTextState.editor = null
  if (typeof document !== 'undefined') {
    document.body.classList.remove('phd-editing')
  }
  scanAndApply()
}

export function openSiteTextEditorByKey(key) {
  const entry = registry.get(key)
  if (entry) openSiteTextEditor(entry)
}

export function closeSiteTextEditor() {
  siteTextState.editor = null
}

export async function saveSiteTextEdit(text) {
  const editor = siteTextState.editor
  if (!editor || siteTextState.saving) return false
  const value = String(text ?? '')
  if (value.length > MAX_TEXT) {
    toastError(`修改后的文字不能超过 ${MAX_TEXT} 个字符`)
    return false
  }
  if (editor.element && !editor.element.isConnected) {
    toastError('文字位置已失效，请重新选择')
    return false
  }
  siteTextState.saving = true
  try {
    const response = await siteTextsApi.save({
      key: editor.key,
      text: value,
      originalText: editor.originalText,
      route: currentRoute(),
      location:
        editor.element && editor.element.isConnected
          ? describeLocation(editor.element, editor.originalText, editor.type)
          : editor.location,
    })
    const item = response?.item
    if (item && item.active) {
      overrides.set(item.key, {
        key: item.key,
        text: String(item.text ?? ''),
        originalText: String(item.originalText ?? ''),
        route: String(item.route ?? ''),
        location: String(item.location ?? ''),
      })
      toastSuccess(item.text === '' ? '文字已删除并保存' : '修改已保存')
    } else {
      if (item?.key) overrides.delete(item.key)
      toastSuccess('已恢复原文')
    }
    siteTextState.editor = null
    scanAndApply()
    return true
  } catch (error) {
    toastError(error?.message || '保存失败，请稍后重试')
    return false
  } finally {
    siteTextState.saving = false
  }
}

export function jumpToTextLocation(target) {
  clearPendingJump()
  if (!target || !target.textKey) return
  pendingJump = {
    textKey: String(target.textKey),
    route: String(target.route || ''),
    location: String(target.location || ''),
  }
  jumpDeadline = Date.now() + 5000
  scanAndApply()
  if (tryLocatePendingJump()) return
  const tick = () => {
    if (!pendingJump) return
    scanAndApply()
    if (!pendingJump) return
    if (Date.now() < jumpDeadline) {
      jumpTimer = window.setTimeout(tick, 150)
    } else {
      pendingJump = null
      toastError('未找到该文字位置，页面结构可能已变化')
    }
  }
  jumpTimer = window.setTimeout(tick, 150)
}

function clearPendingJump() {
  if (jumpTimer) {
    window.clearTimeout(jumpTimer)
    jumpTimer = null
  }
  pendingJump = null
}

function tryLocatePendingJump() {
  if (!pendingJump) return false
  const entry = registry.get(pendingJump.textKey)
  if (!entry || !entry.element || !entry.element.isConnected) return false
  const element = entry.element
  pendingJump = null
  if (jumpTimer) {
    window.clearTimeout(jumpTimer)
    jumpTimer = null
  }
  element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
  element.classList.add('phd-jump-highlight')
  window.setTimeout(() => element.classList.remove('phd-jump-highlight'), 3200)
  return true
}

export function startSiteTextRuntime(router) {
  if (runtimeStarted || typeof document === 'undefined') return
  runtimeStarted = true
  observer = new MutationObserver(() => scheduleApply())
  if (document.body) observer.observe(document.body, OBSERVER_OPTIONS)
  document.addEventListener('click', handleEditClick, true)
  document.addEventListener('dblclick', handleEditDblClick, true)
  if (router && typeof router.afterEach === 'function') {
    router.afterEach(() => {
      cancelPendingInteractiveClicks()
      scheduleApply()
      if (pendingJump) {
        window.setTimeout(() => {
          scanAndApply()
          tryLocatePendingJump()
        }, 120)
      }
    })
  }
  scheduleApply()
}

export function getSiteTextMaxLength() {
  return MAX_TEXT
}
