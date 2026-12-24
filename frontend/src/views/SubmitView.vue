<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import { TOPICS } from '@/data/topics'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const { currentUser } = useAuth()
const toast = useToast()

const URL_RE = /^https?:\/\/[^\s]+$/i
const TITLE_MAX = 160
const SOURCE_MAX = 100
const REASON_MAX = 200
const COVER_MAX_FILE_SIZE = 5 * 1024 * 1024
const COVER_MAX_DIM = 640
const COVER_QUALITY = 0.8
const COVER_MAX_DATA_LENGTH = 2_000_000
const COVER_TYPE_RE = /^image\/(?:png|jpe?g|webp|gif)$/i

const RESOURCE_TYPE_OPTIONS = [
  { value: 'article', label: '文章', hint: '图文网页、文档或 PDF 等' },
  { value: 'video', label: '视频', hint: '课程、讲座或短视频等' },
]

const form = reactive({
  title: '',
  url: '',
  source: '',
  reason: '',
  scope: 'category',
  rootId: '',
  smallId: '',
  thirdId: '',
  topicSlug: '',
  resourceType: 'article',
  cover: '',
  anonymous: false,
})

const errors = reactive({
  title: '',
  url: '',
  source: '',
  reason: '',
  category: '',
  resourceType: '',
  cover: '',
})

const generalError = ref('')
const submitting = ref(false)
const tree = ref([])
const treeLoading = ref(true)
const treeError = ref('')
const touched = reactive({
  title: false,
  url: false,
  source: false,
  reason: false,
  category: false,
  resourceType: false,
  cover: false,
})

const coverInput = ref(null)
const coverProcessing = ref(false)
const isVideo = computed(() => form.resourceType === 'video')
const isAdminUser = computed(() => currentUser.value?.role === 'admin')
const isTopicScope = computed(() => form.scope === 'topic')
const selectedTopic = computed(
  () => TOPICS.find((topic) => topic.slug === form.topicSlug) || null,
)
const selectedTargetLabel = computed(() => {
  if (isTopicScope.value) {
    return selectedTopic.value ? `专题 / ${selectedTopic.value.name}` : ''
  }
  return selectedPath.value.join(' / ')
})

const selectedRoot = computed(() => tree.value.find((item) => item.id === form.rootId) || null)
const smallOptions = computed(() => selectedRoot.value?.children || [])
const selectedSmall = computed(
  () => smallOptions.value.find((item) => item.id === form.smallId) || null,
)
const thirdOptions = computed(() => selectedSmall.value?.children || [])
const smallIsLeaf = computed(
  () => !!selectedSmall.value && thirdOptions.value.length === 0,
)
const smallNeedsThird = computed(
  () => !!selectedSmall.value && thirdOptions.value.length > 0,
)
const selectedThird = computed(
  () => thirdOptions.value.find((item) => item.id === form.thirdId) || null,
)
const resolvedNodeId = computed(() => {
  if (selectedThird.value) return selectedThird.value.id
  if (smallIsLeaf.value) return selectedSmall.value.id
  return ''
})
const selectedLeaf = computed(
  () =>
    selectedThird.value ||
    (smallIsLeaf.value ? selectedSmall.value : null),
)
const selectedPath = computed(() => {
  const parts = []
  if (selectedRoot.value) parts.push(selectedRoot.value.name)
  if (selectedSmall.value) parts.push(selectedSmall.value.name)
  if (selectedThird.value) parts.push(selectedThird.value.name)
  return parts
})
const hasErrors = computed(() => Object.values(errors).some(Boolean))

async function loadTree() {
  treeLoading.value = true
  treeError.value = ''
  try {
    tree.value = await api.getCategoryTree()
    await prefillFromQuery()
  } catch (error) {
    treeError.value = error?.message || '栏目加载失败'
  } finally {
    treeLoading.value = false
  }
}

async function prefillFromQuery() {
  const topicSlug = typeof route.query.topic === 'string' ? route.query.topic : ''
  if (topicSlug && TOPICS.some((topic) => topic.slug === topicSlug)) {
    form.scope = 'topic'
    form.topicSlug = topicSlug
    return
  }
  const nodeId = typeof route.query.nodeId === 'string' ? route.query.nodeId : ''
  if (!nodeId) return
  try {
    const info = await api.getCategoryInfo(nodeId)
    const ids = info?.path?.map((item) => item.id) || []
    if (ids[0]) form.rootId = ids[0]
    if (ids[1]) form.smallId = ids[1]
    if (ids[2]) form.thirdId = ids[2]
  } catch (error) {
    // Prefill is a convenience — ignore unknown node ids and let the user pick.
  }
}

function onScopeChange() {
  errors.category = ''
  touched.category = false
  if (form.scope === 'topic') {
    form.rootId = ''
    form.smallId = ''
    form.thirdId = ''
  } else {
    form.topicSlug = ''
  }
}

function onRootChange() {
  form.smallId = ''
  form.thirdId = ''
  validateCategory(false)
}

function onSmallChange() {
  form.thirdId = ''
  validateCategory(false)
}

function validateTitle() {
  const value = form.title.trim()
  if (!value) errors.title = '请填写资源标题'
  else if (value.length > TITLE_MAX) errors.title = `资源标题不能超过 ${TITLE_MAX} 个字符`
  else errors.title = ''
}

function validateUrl() {
  const value = form.url.trim()
  if (!value) errors.url = '请填写资源链接'
  else if (!URL_RE.test(value)) errors.url = '请输入正确的 http:// 或 https:// 资源链接'
  else errors.url = ''
}

function validateResourceType() {
  if (form.resourceType !== 'article' && form.resourceType !== 'video') {
    errors.resourceType = '请选择资源类型'
  } else {
    errors.resourceType = ''
  }
  return !errors.resourceType
}

function validateCover() {
  if (isVideo.value && !form.cover) {
    errors.cover = '视频投稿必须上传封面图片'
  } else {
    errors.cover = ''
  }
  return !errors.cover
}

function onResourceTypeChange() {
  touched.resourceType = true
  validateResourceType()
  validateCover()
}

function validateSource() {
  if (form.source.trim().length > SOURCE_MAX) errors.source = `来源/作者不能超过 ${SOURCE_MAX} 个字符`
  else errors.source = ''
}

function validateReason() {
  if (form.reason.trim().length > REASON_MAX) errors.reason = `推荐理由不能超过 ${REASON_MAX} 字`
  else errors.reason = ''
}

function validateCategory(showAll = true) {
  if (form.scope === 'topic') {
    errors.category = form.topicSlug ? '' : '请选择专题'
  } else if (!form.rootId) {
    errors.category = '请选择大类栏目'
  } else if (!form.smallId) {
    errors.category = '请选择小类栏目'
  } else if (smallNeedsThird.value && !form.thirdId) {
    errors.category = '请选择第三级栏目'
  } else {
    errors.category = ''
  }
  if (!showAll) return !errors.category
  return !errors.category
}

function validateAll() {
  validateTitle()
  validateUrl()
  validateSource()
  validateReason()
  validateCategory()
  validateResourceType()
  validateCover()
  return !hasErrors.value
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => reject(new Error('read-failed'))
    reader.readAsDataURL(file)
  })
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('decode-failed'))
    image.src = src
  })
}

async function compressCover(file) {
  const dataUrl = await readFileAsDataUrl(file)
  const image = await loadImage(dataUrl)
  const sourceWidth = image.naturalWidth || image.width || COVER_MAX_DIM
  const sourceHeight = image.naturalHeight || image.height || COVER_MAX_DIM
  const scale = Math.min(1, COVER_MAX_DIM / Math.max(sourceWidth, sourceHeight))
  const width = Math.max(1, Math.round(sourceWidth * scale))
  const height = Math.max(1, Math.round(sourceHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return dataUrl
  // Fill white so transparent PNG/WebP images do not turn black after JPEG conversion.
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, width, height)
  context.drawImage(image, 0, 0, width, height)
  return canvas.toDataURL('image/jpeg', COVER_QUALITY)
}

function triggerCoverPick() {
  if (coverProcessing.value) return
  coverInput.value?.click()
}

function clearCover() {
  form.cover = ''
  errors.cover = ''
  if (coverInput.value) coverInput.value.value = ''
  validateCover()
}

async function onCoverChange(event) {
  const input = event.target
  const file = input.files && input.files[0]
  if (!file) return
  touched.cover = true
  errors.cover = ''
  if (!COVER_TYPE_RE.test(file.type)) {
    errors.cover = '仅支持 PNG / JPG / WebP / GIF 格式的图片'
    input.value = ''
    return
  }
  if (file.size > COVER_MAX_FILE_SIZE) {
    errors.cover = '图片不能超过 5MB，请压缩后再上传'
    input.value = ''
    return
  }
  coverProcessing.value = true
  try {
    const dataUrl = await compressCover(file)
    if (!dataUrl || dataUrl.length > COVER_MAX_DATA_LENGTH) {
      errors.cover = '封面图片处理后仍然过大，请换一张更小的图片'
      form.cover = ''
    } else {
      form.cover = dataUrl
      validateCover()
    }
  } catch (error) {
    errors.cover = '图片读取失败，请重新选择图片'
  } finally {
    coverProcessing.value = false
    input.value = ''
  }
}

function onTitleBlur() {
  touched.title = true
  validateTitle()
}

function onUrlBlur() {
  touched.url = true
  validateUrl()
}

function readNodeId() {
  validateCategory()
  return resolvedNodeId.value
}

async function submit() {
  if (submitting.value) return
  generalError.value = ''
  touched.title = true
  touched.url = true
  touched.source = true
  touched.reason = true
  touched.category = true
  touched.resourceType = true
  touched.cover = true
  if (!validateAll()) return
  const scope = form.scope
  const nodeId = scope === 'category' ? readNodeId() : ''
  if (scope === 'category' && !nodeId) return
  if (scope === 'topic' && !selectedTopic.value) return
  submitting.value = true
  try {
    await api.submissions.create({
      title: form.title.trim(),
      url: form.url.trim(),
      scope,
      nodeId,
      topicSlug: scope === 'topic' ? form.topicSlug : '',
      source: form.source.trim(),
      reason: form.reason.trim(),
      resourceType: form.resourceType,
      cover: form.cover,
      anonymous: form.anonymous,
    })
    toast.success('投稿已提交，等待管理员审核')
    router.push({ path: '/me', query: { tab: 'submissions' } })
  } catch (error) {
    const message = error?.message || '投稿提交失败，请稍后再试'
    generalError.value = message
    if (error?.code === 'DUPLICATE_SUBMISSION') {
      toast.error('该链接已投稿，请勿重复提交')
    } else if (error?.code === 'VALIDATION') {
      toast.error(message)
    } else {
      toast.error(message)
    }
  } finally {
    submitting.value = false
  }
}

function onReasonInput() {
  if (form.reason.length > REASON_MAX) {
    form.reason = form.reason.slice(0, REASON_MAX)
  }
  if (touched.reason) validateReason()
}

onMounted(loadTree)
</script>

<template>
  <div class="page submit-page">
    <div class="container">
      <header class="submit-head">
        <div>
          <span class="eyebrow">投稿推荐</span>
          <h1 class="page-title">推荐一份值得看的资源</h1>
          <p class="submit-sub">
            把你读到的好文章、好视频分享给更多人。提交后由管理员审核，通过后会并入对应栏目或专题的资源列表。
          </p>
        </div>
        <div class="submit-user" v-if="currentUser">
          <span class="submit-user-label">当前投稿人</span>
          <span class="submit-user-name">{{ currentUser.nickname }}</span>
        </div>
      </header>

      <div class="submit-layout">
        <form class="submit-form card" novalidate @submit.prevent="submit">
          <div class="form-section-title">
            <span class="form-section-index">01</span>
            <div>
              <h2>资源信息</h2>
              <p>先告诉我们你想推荐的是文章还是视频。</p>
            </div>
          </div>

          <div v-if="generalError" class="notice notice-danger form-alert" role="alert">
            <span aria-hidden="true">⚠️</span>
            <span>{{ generalError }}</span>
          </div>

          <div class="field">
            <span id="submit-type-label" class="field-label">
              资源类型 <span class="required-mark" aria-hidden="true">*</span>
            </span>
            <div class="type-options" role="radiogroup" aria-labelledby="submit-type-label">
              <label
                v-for="option in RESOURCE_TYPE_OPTIONS"
                :key="option.value"
                class="type-option"
                :class="{ active: form.resourceType === option.value }"
              >
                <input
                  v-model="form.resourceType"
                  type="radio"
                  name="submit-resource-type"
                  :value="option.value"
                  @change="onResourceTypeChange"
                />
                <span class="type-option-label">{{ option.label }}</span>
                <small class="type-option-hint">{{ option.hint }}</small>
              </label>
            </div>
            <p v-if="touched.resourceType && errors.resourceType" class="field-error">{{ errors.resourceType }}</p>
          </div>

          <div class="field">
            <label class="field-label" for="submit-title">
              {{ isVideo ? '视频标题' : '文章标题' }} <span class="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="submit-title"
              v-model="form.title"
              type="text"
              class="input"
              :class="{ 'is-invalid': touched.title && errors.title }"
              :placeholder="isVideo ? '例如：如何高效阅读一篇论文（视频）' : '例如：给博士新生的一些建议'"
              maxlength="240"
              autocomplete="off"
              aria-required="true"
              :aria-invalid="!!(touched.title && errors.title)"
              @blur="onTitleBlur"
              @input="touched.title && validateTitle()"
            />
            <p v-if="touched.title && errors.title" class="field-error">{{ errors.title }}</p>
            <p v-else class="field-hint">建议使用原标题，最多 {{ TITLE_MAX }} 个字符。</p>
          </div>

          <div class="field">
            <label class="field-label" for="submit-url">
              {{ isVideo ? '视频链接' : '文章链接' }} <span class="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="submit-url"
              v-model="form.url"
              type="url"
              inputmode="url"
              class="input"
              :class="{ 'is-invalid': touched.url && errors.url }"
              :placeholder="isVideo ? 'https://www.bilibili.com/video/...' : 'https://example.com/article'"
              autocomplete="off"
              spellcheck="false"
              aria-required="true"
              :aria-invalid="!!(touched.url && errors.url)"
              @blur="onUrlBlur"
              @input="touched.url && validateUrl()"
            />
            <p v-if="touched.url && errors.url" class="field-error">{{ errors.url }}</p>
            <p v-else class="field-hint">仅支持 http:// 或 https:// 开头的链接；相同链接不可重复投稿。</p>
          </div>

          <div class="field">
            <div class="label-row">
              <span class="field-label">
                封面图片
                <span v-if="isVideo" class="required-mark" aria-hidden="true">*</span>
                <span class="cover-requirement">{{ isVideo ? '视频必填' : '选填' }}</span>
              </span>
              <button
                v-if="form.cover"
                type="button"
                class="btn btn-sm btn-ghost cover-clear"
                :disabled="coverProcessing"
                @click="clearCover"
              >
                移除封面
              </button>
            </div>
            <div v-if="form.cover" class="cover-preview">
              <img :src="form.cover" class="cover-preview-image" alt="封面预览" />
              <div class="cover-preview-side">
                <span class="cover-preview-name">封面已选择</span>
                <span class="cover-preview-hint">
                  {{ isVideo ? '将显示在列表与审核页的视频条目上。' : '将作为 16:9 缩略图显示在文章条目上。' }}
                </span>
                <button
                  type="button"
                  class="btn btn-sm"
                  :disabled="coverProcessing"
                  @click="triggerCoverPick"
                >
                  {{ coverProcessing ? '处理中…' : '更换封面' }}
                </button>
              </div>
            </div>
            <button
              v-else
              type="button"
              class="cover-picker"
              :class="{ 'is-invalid': touched.cover && errors.cover }"
              :disabled="coverProcessing"
              @click="triggerCoverPick"
            >
              <span class="cover-picker-icon" aria-hidden="true">＋</span>
              <span class="cover-picker-title">{{ coverProcessing ? '图片处理中…' : '选择封面图片' }}</span>
              <span class="cover-picker-hint">支持 PNG / JPG / WebP / GIF，自动压缩到 640px 内（不超过 5MB）</span>
            </button>
            <input
              ref="coverInput"
              type="file"
              accept="image/*"
              class="cover-input"
              tabindex="-1"
              aria-hidden="true"
              @change="onCoverChange"
            />
            <p v-if="touched.cover && errors.cover" class="field-error">{{ errors.cover }}</p>
            <p v-else-if="isVideo" class="field-hint">视频投稿必须上传封面图片，未上传将无法提交。</p>
          </div>

          <div class="form-section-title second">
            <span class="form-section-index">02</span>
            <div>
              <h2>投放位置</h2>
              <p>栏目与专题二选一。栏目按「大类 → 小类 → 第三级」选择，无第三级的小类即为最终栏目。</p>
            </div>
          </div>

          <div class="field">
            <span id="submit-scope-label" class="field-label">资源归属 <span class="required-mark" aria-hidden="true">*</span></span>
            <div class="scope-options" role="radiogroup" aria-labelledby="submit-scope-label">
              <label class="scope-option" :class="{ active: form.scope === 'category' }">
                <input
                  v-model="form.scope"
                  type="radio"
                  name="submit-scope"
                  value="category"
                  @change="onScopeChange"
                />
                <span class="scope-option-label">投放到栏目</span>
                <small class="scope-option-hint">并入栏目分类树下的文章列表</small>
              </label>
              <label class="scope-option" :class="{ active: form.scope === 'topic' }">
                <input
                  v-model="form.scope"
                  type="radio"
                  name="submit-scope"
                  value="topic"
                  @change="onScopeChange"
                />
                <span class="scope-option-label">投放到专题</span>
                <small class="scope-option-hint">独立归档到某个专题，不进入栏目</small>
              </label>
            </div>
          </div>

          <template v-if="!isTopicScope">
            <div v-if="treeError" class="notice notice-danger form-alert" role="alert">
              <span aria-hidden="true">⚠️</span>
              <span>{{ treeError }}</span>
              <button type="button" class="btn btn-sm" @click="loadTree">重试</button>
            </div>

            <div v-else-if="treeLoading" class="cascade-skeleton" aria-hidden="true">
              <div v-for="index in 3" :key="index" class="cascade-skeleton-item">
                <div class="skeleton skeleton-line-sm"></div>
                <div class="skeleton skeleton-input"></div>
              </div>
            </div>

            <div v-else class="cascade-grid">
              <div class="field">
                <label class="field-label" for="submit-root">
                  大类 <span class="required-mark" aria-hidden="true">*</span>
                </label>
                <select
                  id="submit-root"
                  v-model="form.rootId"
                  class="select"
                  :class="{ 'is-invalid': touched.category && errors.category && !form.rootId }"
                  @change="onRootChange"
                >
                  <option value="" disabled>请选择大类</option>
                  <option v-for="root in tree" :key="root.id" :value="root.id">{{ root.name }}</option>
                </select>
              </div>

              <div class="field">
                <label class="field-label" for="submit-small">
                  小类 <span class="required-mark" aria-hidden="true">*</span>
                </label>
                <select
                  id="submit-small"
                  v-model="form.smallId"
                  class="select"
                  :class="{ 'is-invalid': touched.category && errors.category && form.rootId && !form.smallId }"
                  :disabled="!form.rootId"
                  @change="onSmallChange"
                >
                  <option value="" disabled>请选择小类</option>
                  <option v-for="small in smallOptions" :key="small.id" :value="small.id">
                    {{ small.name }}
                  </option>
                </select>
              </div>

              <div class="field">
                <label class="field-label" for="submit-third">第三级</label>
                <select
                  id="submit-third"
                  v-model="form.thirdId"
                  class="select"
                  :class="{ 'is-invalid': touched.category && errors.category && smallNeedsThird && !form.thirdId }"
                  :disabled="!form.smallId || smallIsLeaf"
                  @change="validateCategory(false)"
                >
                  <option value="" disabled>
                    {{ smallIsLeaf ? '该小类无第三级' : '请选择第三级' }}
                  </option>
                  <option v-for="third in thirdOptions" :key="third.id" :value="third.id">
                    {{ third.name }}
                  </option>
                </select>
              </div>
            </div>

            <p v-if="smallIsLeaf" class="cascade-note">
              <span aria-hidden="true">✓</span>「{{ selectedSmall.name }}」没有第三级，已作为最终投稿栏目。
            </p>
            <p v-if="touched.category && errors.category" class="field-error cascade-error">{{ errors.category }}</p>
          </template>

          <div v-else class="topic-picker">
            <div class="field">
              <label class="field-label" for="submit-topic">
                专题 <span class="required-mark" aria-hidden="true">*</span>
              </label>
              <select
                id="submit-topic"
                v-model="form.topicSlug"
                class="select"
                :class="{ 'is-invalid': touched.category && errors.category }"
                @change="validateCategory(false)"
              >
                <option value="" disabled>请选择专题</option>
                <option v-for="topic in TOPICS" :key="topic.slug" :value="topic.slug">
                  {{ topic.icon }} {{ topic.name }}
                </option>
              </select>
              <p v-if="selectedTopic?.description" class="field-hint">{{ selectedTopic.description }}</p>
              <p v-if="touched.category && errors.category" class="field-error">{{ errors.category }}</p>
            </div>
          </div>

          <div v-if="selectedTargetLabel" class="target-preview">
            <span class="target-preview-label">将投稿至</span>
            <span class="target-preview-part">{{ selectedTargetLabel }}</span>
            <span v-if="isTopicScope" class="tag tag-gold">专题</span>
            <span v-else-if="selectedLeaf && !selectedThird" class="tag tag-success">末级栏目</span>
          </div>

          <div class="form-section-title second">
            <span class="form-section-index">03</span>
            <div>
              <h2>补充信息</h2>
              <p>可选填，帮助审核者更快了解这份资源。</p>
            </div>
          </div>

          <div class="field">
            <label v-if="!isAdminUser" class="anonymous-option" :class="{ active: form.anonymous }">
              <input v-model="form.anonymous" type="checkbox" />
              <span class="anonymous-option-text">
                <span class="anonymous-option-title">匿名投稿</span>
                <span class="anonymous-option-hint">通过审核后资源会显示「匿名」标签，其他用户无法点击查看你的主页。</span>
              </span>
            </label>
            <p v-else class="anonymous-admin-note">管理员投稿将显示「管理员」标签，其他用户可以点击查看你的主页。</p>
          </div>

          <div class="field">
            <label class="field-label" for="submit-source">来源 / 作者</label>
            <input
              id="submit-source"
              v-model="form.source"
              type="text"
              class="input"
              :class="{ 'is-invalid': touched.source && errors.source }"
              placeholder="例如：公众号名称、作者姓名或期刊"
              autocomplete="off"
              @blur="touched.source = true; validateSource()"
              @input="touched.source && validateSource()"
            />
            <p v-if="touched.source && errors.source" class="field-error">{{ errors.source }}</p>
          </div>

          <div class="field">
            <div class="label-row">
              <label class="field-label" for="submit-reason">推荐理由</label>
              <span class="char-count" :class="{ 'is-over': form.reason.length > REASON_MAX }">
                {{ form.reason.length }} / {{ REASON_MAX }}
              </span>
            </div>
            <textarea
              id="submit-reason"
              v-model="form.reason"
              class="textarea"
              :class="{ 'is-invalid': errors.reason }"
              rows="4"
              placeholder="这份资源为什么值得看？它解决了什么问题，或给了你什么启发？"
              @input="onReasonInput"
              @blur="touched.reason = true; validateReason()"
            ></textarea>
            <p v-if="errors.reason" class="field-error">{{ errors.reason }}</p>
            <p v-else class="field-hint">最多 {{ REASON_MAX }} 字，简明扼要即可。</p>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-lg" :disabled="submitting || treeLoading">
              {{ submitting ? '提交中…' : '提交投稿' }}
            </button>
            <router-link :to="{ path: '/me', query: { tab: 'submissions' } }" class="btn btn-ghost btn-lg">
              查看我的投稿
            </router-link>
          </div>
        </form>

        <aside class="submit-aside">
          <div class="aside-card card">
            <h2 class="aside-title">审核流程</h2>
            <ol class="flow-list">
              <li>
                <span class="flow-index">1</span>
                <div>
                  <strong>提交</strong>
                  <p>填写资源信息并选择最终栏目或专题。</p>
                </div>
              </li>
              <li>
                <span class="flow-index">2</span>
                <div>
                  <strong>审核</strong>
                  <p>管理员可通过、在同维度内调整栏目或专题，或驳回并说明原因。</p>
                </div>
              </li>
              <li>
                <span class="flow-index">3</span>
                <div>
                  <strong>收录</strong>
                  <p>通过后资源会出现在对应栏目页或专题页，并标注「投稿收录」。</p>
                </div>
              </li>
            </ol>
          </div>

          <div class="aside-card card aside-tip">
            <h2 class="aside-title">投稿小贴士</h2>
            <ul class="tip-list">
              <li>优先推荐你真正看过、确实有收获的资源。</li>
              <li>标题尽量与原文一致，避免夸张改写；视频请配一张清晰的封面。</li>
              <li>链接最好是公开可访问的网页，而非需要登录的私有链接。</li>
              <li>投稿记录保存在服务器，可在「我的投稿」中撤回待审核投稿。</li>
            </ul>
          </div>

          <div class="aside-quote">
            <p>“分享一份好资源，也是在为后来者点一盏灯。”</p>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.submit-page {
  padding-top: 30px;
  padding-bottom: 48px;
}

.submit-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 7px;
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.06em;
}

.submit-sub {
  max-width: 650px;
  margin-top: 7px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.submit-user {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  padding: 8px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.submit-user-label {
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.submit-user-name {
  font-size: 13.5px;
  font-weight: 600;
}

.submit-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  align-items: start;
  gap: 22px;
}

.submit-form {
  padding: 24px 26px;
}

.form-section-title {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
}

.form-section-title.second {
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--color-border);
}

.form-section-index {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: 1px;
  border: 1px solid var(--color-primary-border);
  border-radius: var(--radius-sm);
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
}

.form-section-title h2 {
  font-size: 15px;
  font-weight: 650;
}

.form-section-title p {
  margin-top: 2px;
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.55;
}

.form-alert {
  margin-bottom: 16px;
  justify-content: flex-start;
  align-items: flex-start;
  flex-wrap: wrap;
}

.submit-form .field {
  margin-bottom: 17px;
}

.required-mark {
  margin-left: 2px;
  color: #dc2626;
}

.cover-requirement {
  margin-left: 6px;
  padding: 1px 6px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-bg-muted);
  color: var(--color-text-muted);
  font-size: 11px;
  font-weight: 500;
}

.type-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.type-option {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px 10px 36px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  cursor: pointer;
  transition: border-color var(--duration-fast), background-color var(--duration-fast), box-shadow var(--duration-fast);
}

.type-option:hover {
  border-color: var(--color-primary-border);
}

.type-option.active {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
  box-shadow: 0 0 0 1px var(--color-primary) inset;
}

.type-option input[type='radio'] {
  position: absolute;
  left: 12px;
  top: 13px;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--color-primary);
}

.type-option-label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}

.type-option.active .type-option-label {
  color: var(--color-primary);
}

.type-option-hint {
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.5;
}

.cover-requirement {
  vertical-align: middle;
}

.cover-picker {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  padding: 18px 14px;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  text-align: center;
  transition: border-color var(--duration-fast), background-color var(--duration-fast), color var(--duration-fast);
}

.cover-picker:hover:not(:disabled) {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.cover-picker:disabled {
  opacity: 0.7;
  cursor: progress;
}

.cover-picker.is-invalid {
  border-color: var(--color-danger);
}

.cover-picker-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: var(--color-surface);
  color: var(--color-primary);
  font-size: 18px;
  font-weight: 600;
  line-height: 1;
}

.cover-picker-title {
  color: var(--color-text);
  font-size: 13.5px;
  font-weight: 550;
}

.cover-picker-hint {
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.6;
}

.cover-input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.cover-preview {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
}

.cover-preview-image {
  flex: none;
  width: 144px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg-muted);
  display: block;
}

.cover-preview-side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  min-width: 0;
}

.cover-preview-name {
  color: var(--color-text);
  font-size: 13px;
  font-weight: 600;
}

.cover-preview-hint {
  margin-bottom: 4px;
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.cover-clear {
  color: var(--color-text-secondary);
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.char-count {
  color: var(--color-text-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.char-count.is-over {
  color: var(--color-danger);
}

.cascade-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.cascade-grid .field {
  margin-bottom: 0;
}

.cascade-grid .select:disabled {
  background-color: var(--color-bg-muted);
  color: var(--color-text-muted);
  cursor: not-allowed;
  opacity: 0.78;
}

.cascade-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  color: var(--color-success);
  font-size: 12.5px;
}

.cascade-error {
  margin-top: 8px;
}

.target-preview {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 14px;
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg-soft);
  font-size: 12.5px;
}

.target-preview-label {
  margin-right: 3px;
  color: var(--color-text-muted);
}

.target-preview-part {
  color: var(--color-text);
  font-weight: 550;
}

.target-preview-sep {
  margin-left: 5px;
  color: var(--color-text-muted);
  font-weight: 400;
}

.cascade-skeleton {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.cascade-skeleton-item {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.skeleton-line-sm {
  width: 52px;
  height: 13px;
}

.skeleton-input {
  height: 42px;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}

.form-actions .btn {
  min-width: 130px;
}

.submit-aside {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 128px;
}

.aside-card {
  padding: 18px 18px 16px;
}

.aside-title {
  font-size: 14px;
  font-weight: 650;
}

.flow-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 14px;
}

.flow-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.flow-index {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
}

.flow-list strong {
  font-size: 13px;
  font-weight: 600;
}

.flow-list p {
  margin-top: 2px;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.aside-tip {
  background: var(--color-bg-soft);
}

.tip-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.65;
}

.tip-list li {
  position: relative;
  padding-left: 12px;
}

.tip-list li::before {
  content: '·';
  position: absolute;
  left: 2px;
  top: -1px;
  color: var(--color-primary);
  font-weight: 800;
}

.aside-quote {
  padding: 2px 6px;
  color: var(--color-text-muted);
  font-size: 12px;
  line-height: 1.75;
}

.anonymous-option {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  cursor: pointer;
  transition: border-color var(--duration-fast), background-color var(--duration-fast);
}

.anonymous-option:hover {
  border-color: var(--color-primary-border);
}

.anonymous-option.active {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
}

.anonymous-option input[type='checkbox'] {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 2px 0 0;
  accent-color: var(--color-primary);
}

.anonymous-option-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.anonymous-option-title {
  color: var(--color-text);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.5;
}

.anonymous-option.active .anonymous-option-title {
  color: var(--color-primary);
}

.anonymous-option-hint {
  color: var(--color-text-muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.anonymous-admin-note {
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.6;
}

@media (max-width: 1023px) {
  .submit-layout {
    grid-template-columns: 1fr;
  }

  .submit-aside {
    position: static;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .aside-quote {
    grid-column: 1 / -1;
    padding-top: 4px;
  }
}

@media (max-width: 767px) {
  .submit-page {
    padding-top: 20px;
    padding-bottom: 36px;
  }

  .submit-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .submit-user {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    padding: 6px 11px;
  }

  .submit-form {
    padding: 18px 16px;
  }

  .cascade-grid,
  .cascade-skeleton {
    grid-template-columns: 1fr;
  }

  .cascade-grid .field {
    margin-bottom: 0;
  }

  .submit-aside {
    grid-template-columns: 1fr;
  }

  .aside-quote {
    grid-column: auto;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions .btn {
    width: 100%;
  }
}

.scope-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.scope-option {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 9px;
  align-items: center;
  padding: 11px 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.scope-option:hover {
  border-color: #b9cbe0;
}

.scope-option.active {
  border-color: var(--color-primary);
  background: #f3f8ff;
  box-shadow: 0 0 0 2px rgba(20, 80, 140, 0.08);
}

.scope-option input[type='radio'] {
  grid-row: 1 / span 2;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--color-primary);
}

.scope-option-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.scope-option.active .scope-option-label {
  color: var(--color-primary-dark);
}

.scope-option-hint {
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-text-soft);
}

.topic-picker {
  max-width: 520px;
}

@media (max-width: 640px) {
  .scope-options {
    grid-template-columns: 1fr;
  }
}
</style>
