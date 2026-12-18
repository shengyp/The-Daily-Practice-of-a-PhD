import {
  ApiError,
  getCurrentUser,
  readJson,
  requireUser,
  STORAGE_KEYS,
  userKey,
  wait,
  writeJson,
} from './mockStore'
import { getLeafIds, getNode, getNodePath } from './taxonomy'

const CHANNELS = new Set(['email', 'phone'])

function defaultRecord() {
  return { leafIds: [], channel: 'email', updatedAt: '' }
}

function readSubscriptionRecord(userId) {
  const record = readJson(userKey(STORAGE_KEYS.subscriptionsPrefix, userId), null)
  if (!record || typeof record !== 'object') return defaultRecord()
  return {
    leafIds: Array.isArray(record.leafIds) ? [...new Set(record.leafIds)] : [],
    channel: CHANNELS.has(record.channel) ? record.channel : 'email',
    updatedAt: record.updatedAt || '',
  }
}

function contactFor(user, channel) {
  return channel === 'phone' ? user.phone || '' : user.email || ''
}

function present(user, record) {
  const leafIds = record.leafIds.filter((id) => {
    const node = getNode(id)
    return node && (!node.children || node.children.length === 0)
  })
  return {
    authenticated: !!user,
    leafIds,
    channel: record.channel,
    email: user?.email || '',
    phone: user?.phone || '',
    contact: user ? contactFor(user, record.channel) : '',
    updatedAt: record.updatedAt || '',
  }
}

/** Unauthenticated callers receive an empty, read-only snapshot instead of an error. */
export async function get() {
  await wait(90)
  const user = getCurrentUser()
  if (!user) return present(null, defaultRecord())
  return present(user, readSubscriptionRecord(user.id))
}

export async function save({ leafIds = [], channel = 'email' }) {
  await wait(160)
  const user = requireUser()
  if (!CHANNELS.has(channel)) throw new ApiError('VALIDATION', '请选择通知方式：邮箱或手机号')
  const uniqueIds = [...new Set(Array.isArray(leafIds) ? leafIds : [])]
  for (const id of uniqueIds) {
    const node = getNode(id)
    if (!node) throw new ApiError('VALIDATION', '订阅列表包含未知栏目')
    if (node.children && node.children.length > 0) {
      throw new ApiError('VALIDATION', '订阅单位必须是末级栏目')
    }
  }
  const contact = contactFor(user, channel)
  if (!contact) {
    throw new ApiError(
      'NO_CONTACT',
      channel === 'phone'
        ? '当前账号未绑定手机号，请先在个人资料中补充手机号'
        : '当前账号未绑定邮箱，请先在个人资料中补充邮箱',
    )
  }
  const record = { leafIds: uniqueIds, channel, updatedAt: new Date().toISOString() }
  writeJson(userKey(STORAGE_KEYS.subscriptionsPrefix, user.id), record)
  return present(user, record)
}

/** Helper used by the category page to describe which leaf nodes a node covers. */
export function leafIdsForNode(nodeId) {
  return getLeafIds(getNode(nodeId))
}

export function categoryPathForNode(nodeId) {
  return getNodePath(nodeId).map((item) => item.name)
}
