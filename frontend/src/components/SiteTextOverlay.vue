<script setup>
import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import {
  closeSiteTextEditor,
  exitSiteTextEditing,
  getSiteTextMaxLength,
  saveSiteTextEdit,
  siteTextState,
} from '@/composables/siteTexts'

const route = useRoute()
const { currentUser } = useAuth()
const maxLength = getSiteTextMaxLength()
const draft = ref('')
const textareaRef = ref(null)

function displayText(value) {
  return value === '' ? '（空）' : value
}

watch(
  () => siteTextState.editor,
  async (editor) => {
    draft.value = editor ? editor.text ?? '' : ''
    if (editor) {
      await nextTick()
      textareaRef.value?.focus()
    }
  },
  { immediate: true },
)

watch(
  () => route.fullPath,
  () => closeSiteTextEditor(),
)

watch(
  () => currentUser.value?.role,
  (role) => {
    if (siteTextState.editing && role !== 'admin') exitSiteTextEditing()
  },
)

async function save() {
  await saveSiteTextEdit(draft.value)
}

async function restore() {
  if (!siteTextState.editor) return
  await saveSiteTextEdit(siteTextState.editor.originalText)
}

function exitEditing() {
  exitSiteTextEditing()
}

function onPanelKeydown(event) {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault()
    save()
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="siteTextState.editing && currentUser?.role === 'admin'"
      class="site-edit-toolbar"
      data-phd-editor-ui
    >
      <span class="site-edit-dot" aria-hidden="true"></span>
      <strong class="site-edit-toolbar-title">文字编辑模式</strong>
      <span class="site-edit-toolbar-hint">单击文字编辑；按钮 / 链接单击使用、双击编辑；输入框双击编辑提示语</span>
      <nav class="site-edit-toolbar-links" aria-label="编辑模式快捷导航">
        <router-link to="/">首页</router-link>
        <router-link to="/settings">设置</router-link>
        <router-link to="/admin/edit-logs">编辑日志</router-link>
      </nav>
      <button type="button" class="site-edit-exit" @click="exitEditing">退出编辑模式</button>
    </div>

    <div
      v-if="siteTextState.editing && currentUser?.role === 'admin' && siteTextState.editor"
      class="site-edit-panel"
      data-phd-editor-ui
      role="dialog"
      aria-label="修改页面文字"
      @keydown="onPanelKeydown"
    >
      <header class="site-edit-panel-head">
        <div>
          <span class="site-edit-eyebrow">编辑文字</span>
          <strong>修改页面文案</strong>
        </div>
        <button
          type="button"
          class="site-edit-panel-close"
          aria-label="关闭文字编辑面板"
          :disabled="siteTextState.saving"
          @click="closeSiteTextEditor"
        >
          ×
        </button>
      </header>

      <div class="site-edit-panel-body">
        <div class="site-edit-field">
          <span class="site-edit-label">所在位置</span>
          <p class="site-edit-location">{{ siteTextState.editor.location || '当前页面' }}</p>
        </div>
        <div class="site-edit-field">
          <span class="site-edit-label">原始文字</span>
          <p class="site-edit-original">{{ displayText(siteTextState.editor.originalText) }}</p>
        </div>
        <div class="site-edit-field">
          <label class="site-edit-label" for="site-edit-textarea">修改后的文字</label>
          <textarea
            id="site-edit-textarea"
            ref="textareaRef"
            v-model="draft"
            class="site-edit-textarea"
            :maxlength="maxLength"
            rows="5"
            placeholder="输入新的文字；留空表示删除这处文字"
            :disabled="siteTextState.saving"
          ></textarea>
          <div class="site-edit-meta">
            <span v-if="draft === ''" class="site-edit-delete-hint">内容为空，保存后会删除这一处文字</span>
            <span v-else class="site-edit-count">{{ draft.length }} / {{ maxLength }}</span>
          </div>
        </div>
        <p class="site-edit-tip">
          只修改文字内容，不会改变页面结构和布局；保存后会立即生效并记录到编辑日志。
        </p>
      </div>

      <footer class="site-edit-panel-foot">
        <button
          type="button"
          class="btn btn-sm btn-ghost"
          :disabled="siteTextState.saving"
          @click="restore"
        >
          还原原文
        </button>
        <span class="site-edit-spacer"></span>
        <button
          type="button"
          class="btn btn-sm"
          :disabled="siteTextState.saving"
          @click="closeSiteTextEditor"
        >
          取消
        </button>
        <button
          type="button"
          class="btn btn-sm btn-primary"
          :disabled="siteTextState.saving"
          @click="save"
        >
          {{ siteTextState.saving ? '保存中…' : '保存修改' }}
        </button>
      </footer>
    </div>
  </Teleport>
</template>
