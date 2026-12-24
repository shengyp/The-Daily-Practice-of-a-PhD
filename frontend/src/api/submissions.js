import {
  ApiError,
  readSubmissions,
  readUsers,
  requireAdmin,
  requireUser,
  uid,
  wait,
  writeSubmissions,
} from './mockStore'
import { TOPICS } from '../data/topics'
import { getNode, getNodePath, isLeaf } from './taxonomy'
import { resolveSubmitter } from './users'

export const SUBMISSION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn',
}

const ACTIVE_STATUSES = new Set([SUBMISSION_STATUS.PENDING, SUBMISSION_STATUS.APPROVED])

export const RESOURCE_TYPES = {
  ARTICLE: 'article',
  VIDEO: 'video',
}

export const COVER_DATA_URL_RE = /^data:image\/(?:png|jpe?g|webp|gif);base64,/i
export const MAX_COVER_LENGTH = 2_000_000

export function normalizeResourceType(value) {
  return value === RESOURCE_TYPES.VIDEO ? RESOURCE_TYPES.VIDEO : RESOURCE_TYPES.ARTICLE
}

function normalizeUrl(value) {
  let url
  try {
    url = new URL(String(value || '').trim())
  } catch (error) {
    throw new ApiError('VALIDATION', '请输入正确的 http/https 资源链接')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new ApiError('VALIDATION', '资源链接仅支持 http:// 或 https://')
  }
  return url.toString()
}

function normalizeCover(value, resourceType) {
  const cover = typeof value === 'string' ? value.trim() : ''
  if (!cover) {
    if (resourceType === RESOURCE_TYPES.VIDEO) {
      throw new ApiError('VALIDATION', '视频投稿必须上传封面图片')
    }
    return ''
  }
  if (!COVER_DATA_URL_RE.test(cover)) {
    throw new ApiError('VALIDATION', '封面图片格式无效，请重新选择图片')
  }
  if (cover.length > MAX_COVER_LENGTH) {
    throw new ApiError('VALIDATION', '封面图片过大，请换一张更小的图片')
  }
  return cover
}

function topicNameOf(slug) {
  return TOPICS.find((topic) => topic.slug === slug)?.name || ''
}

function targetLabel(scope, path, nodeName, topicSlug, topicName) {
  if (scope === 'topic') {
    if (!topicSlug) return ''
    return `专题 / ${topicName || topicSlug}`
  }
  if (path.length) return path.join(' / ')
  return nodeName || ''
}

function decorate(submission, users) {
  const scope = submission.scope === 'topic' ? 'topic' : 'category'
  const expectedNodeId = scope === 'topic' ? '' : submission.expectedNodeId || ''
  const finalNodeId = scope === 'topic' ? '' : submission.finalNodeId || ''
  const expectedTopicSlug = scope === 'topic' ? submission.expectedTopicSlug || '' : ''
  const finalTopicSlug = scope === 'topic' ? submission.finalTopicSlug || '' : ''
  const expectedPath = scope === 'topic' ? [] : getNodePath(expectedNodeId).map((item) => item.name)
  const finalPath =
    scope === 'topic' || !finalNodeId
      ? []
      : getNodePath(finalNodeId).map((item) => item.name)
  const expectedNodeName = scope === 'topic' ? '' : getNode(expectedNodeId)?.name || ''
  const finalNodeName = scope === 'topic' ? '' : getNode(finalNodeId)?.name || ''
  const expectedTopicName = topicNameOf(expectedTopicSlug)
  const finalTopicName = topicNameOf(finalTopicSlug)
  const resourceType = normalizeResourceType(submission.resourceType)
  return {
    ...submission,
    scope,
    expectedNodeId,
    finalNodeId,
    expectedTopicSlug,
    finalTopicSlug,
    resourceType,
    cover: typeof submission.cover === 'string' ? submission.cover : '',
    expectedPath,
    finalPath,
    expectedNodeName,
    finalNodeName,
    expectedTopicName,
    finalTopicName,
    expectedLabel: targetLabel(scope, expectedPath, expectedNodeName, expectedTopicSlug, expectedTopicName),
    finalLabel: targetLabel(scope, finalPath, finalNodeName, finalTopicSlug, finalTopicName),
    ...resolveSubmitter(submission, users || readUsers()),
  }
}

function validateLeafNode(nodeId, fieldLabel = '期望投稿分类') {
  const node = getNode(nodeId)
  if (!node) throw new ApiError('VALIDATION', `请选择${fieldLabel}`)
  if (!isLeaf(node)) throw new ApiError('VALIDATION', `${fieldLabel}需选择到最末级栏目`)
  return node
}

function validateTopic(topicSlug, fieldLabel = '期望投稿专题') {
  if (!topicSlug || !TOPICS.some((topic) => topic.slug === topicSlug)) {
    throw new ApiError('VALIDATION', `请选择有效的${fieldLabel}`)
  }
}

export async function create({
  title,
  url,
  nodeId = '',
  topicSlug = '',
  scope = 'category',
  source = '',
  reason = '',
  resourceType = 'article',
  cover = '',
  anonymous = false,
}) {
  await wait(150)
  const user = requireUser()
  const cleanTitle = String(title || '').trim()
  if (!cleanTitle) throw new ApiError('VALIDATION', '请填写资源标题')
  if (cleanTitle.length > 160) throw new ApiError('VALIDATION', '资源标题不能超过 160 个字符')
  if (resourceType !== RESOURCE_TYPES.ARTICLE && resourceType !== RESOURCE_TYPES.VIDEO) {
    throw new ApiError('VALIDATION', '请选择正确的资源类型')
  }
  const normalizedResourceType = normalizeResourceType(resourceType)
  const normalizedUrl = normalizeUrl(url)
  const normalizedScope = scope === 'topic' ? 'topic' : 'category'
  let finalNodeId = ''
  let finalTopicSlug = ''
  if (normalizedScope === 'topic') {
    validateTopic(topicSlug)
    finalTopicSlug = topicSlug
  } else {
    validateLeafNode(nodeId)
    finalNodeId = nodeId
  }
  const normalizedCover = normalizeCover(cover, normalizedResourceType)
  const cleanSource = String(source || '').trim()
  const cleanReason = String(reason || '').trim()
  if (cleanSource.length > 100) throw new ApiError('VALIDATION', '来源/作者不能超过 100 个字符')
  if (cleanReason.length > 200) throw new ApiError('VALIDATION', '推荐理由不能超过 200 字')

  const submissions = readSubmissions()
  const duplicate = submissions.find(
    (item) => ACTIVE_STATUSES.has(item.status) && String(item.url).trim() === normalizedUrl,
  )
  if (duplicate) {
    const statusText = duplicate.status === 'approved' ? '已通过审核' : '正在审核中'
    throw new ApiError('DUPLICATE_SUBMISSION', `该链接已投稿（${statusText}），请勿重复提交`, 409)
  }

  const isAnonymous = !!anonymous && user.role !== 'admin'
  const now = new Date().toISOString()
  const record = {
    id: uid('sub'),
    userId: user.id,
    submitterName: isAnonymous ? '匿名' : user.nickname,
    anonymous: isAnonymous,
    title: cleanTitle,
    url: normalizedUrl,
    source: cleanSource,
    reason: cleanReason,
    scope: normalizedScope,
    expectedNodeId: finalNodeId,
    finalNodeId: '',
    expectedTopicSlug: finalTopicSlug,
    finalTopicSlug: '',
    resourceType: normalizedResourceType,
    cover: normalizedCover,
    status: SUBMISSION_STATUS.PENDING,
    rejectReason: '',
    createdAt: now,
    updatedAt: now,
    reviewedAt: '',
    reviewerId: '',
  }
  submissions.push(record)
  writeSubmissions(submissions)
  return decorate(record, readUsers())
}

export async function listMine() {
  await wait(100)
  const user = requireUser()
  const users = readUsers()
  return readSubmissions()
    .filter((item) => item.userId === user.id)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map((item) => decorate(item, users))
}

export async function listAll({ status = '' } = {}) {
  await wait(120)
  requireAdmin()
  const users = readUsers()
  return readSubmissions()
    .filter((item) => !status || item.status === status)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map((item) => decorate(item, users))
}

export async function withdraw(id) {
  await wait(100)
  const user = requireUser()
  const submissions = readSubmissions()
  const target = submissions.find((item) => item.id === id)
  if (!target) throw new ApiError('NOT_FOUND', '投稿记录不存在', 404)
  if (target.userId !== user.id) throw new ApiError('FORBIDDEN', '只能撤回自己的投稿', 403)
  if (target.status !== SUBMISSION_STATUS.PENDING) {
    throw new ApiError('INVALID_STATE', '只有待审核的投稿可以撤回')
  }
  target.status = SUBMISSION_STATUS.WITHDRAWN
  target.updatedAt = new Date().toISOString()
  writeSubmissions(submissions)
  return decorate(target, readUsers())
}

function applyReview(submissions, submission, { action, nodeId, topicSlug, reason, reviewerId }) {
  if (submission.status !== SUBMISSION_STATUS.PENDING) {
    throw new ApiError('INVALID_STATE', '该投稿已处理，不能重复审核')
  }
  const now = new Date().toISOString()
  if (action === 'approve') {
    const scope = submission.scope === 'topic' ? 'topic' : 'category'
    submission.scope = scope
    if (scope === 'topic') {
      const finalTopicSlug = topicSlug || submission.expectedTopicSlug || ''
      validateTopic(finalTopicSlug, '最终专题')
      submission.finalTopicSlug = finalTopicSlug
      submission.finalNodeId = ''
    } else {
      const finalNodeId = nodeId || submission.expectedNodeId
      validateLeafNode(finalNodeId, '最终分类')
      submission.finalNodeId = finalNodeId
      submission.finalTopicSlug = ''
    }
    submission.status = SUBMISSION_STATUS.APPROVED
    submission.rejectReason = ''
  } else if (action === 'reject') {
    const cleanReason = String(reason || '').trim()
    if (!cleanReason) throw new ApiError('VALIDATION', '驳回时必须填写原因')
    if (cleanReason.length > 200) throw new ApiError('VALIDATION', '驳回原因不能超过 200 字')
    submission.status = SUBMISSION_STATUS.REJECTED
    submission.rejectReason = cleanReason
  } else {
    throw new ApiError('VALIDATION', '未知的审核操作')
  }
  submission.reviewedAt = now
  submission.updatedAt = now
  submission.reviewerId = reviewerId
  return submission
}

export async function review({ id, action, nodeId = '', topicSlug = '', reason = '' }) {
  await wait(160)
  const admin = requireAdmin()
  const submissions = readSubmissions()
  const target = submissions.find((item) => item.id === id)
  if (!target) throw new ApiError('NOT_FOUND', '投稿记录不存在', 404)
  applyReview(submissions, target, { action, nodeId, topicSlug, reason, reviewerId: admin.id })
  writeSubmissions(submissions)
  return decorate(target, readUsers())
}

export async function reviewBatch({ ids, action, nodeId = '', topicSlug = '', reason = '' }) {
  await wait(220)
  const admin = requireAdmin()
  if (!Array.isArray(ids) || !ids.length) throw new ApiError('VALIDATION', '请选择要审核的投稿')
  const submissions = readSubmissions()
  const reviewed = []
  const failed = []
  for (const id of ids) {
    const target = submissions.find((item) => item.id === id)
    try {
      if (!target) throw new ApiError('NOT_FOUND', '投稿记录不存在', 404)
      applyReview(submissions, target, { action, nodeId, topicSlug, reason, reviewerId: admin.id })
      reviewed.push(target.id)
    } catch (error) {
      failed.push({ id, message: error.message || '审核失败' })
    }
  }
  writeSubmissions(submissions)
  return { reviewed, failed }
}
