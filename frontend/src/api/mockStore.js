/**
 * Local mock storage. Every key is namespaced with `phd.` so the MVP data can be
 * cleared without touching the rest of the origin's localStorage.
 */
export const STORAGE_KEYS = {
  users: 'phd.users.v1',
  session: 'phd.session.v1',
  submissions: 'phd.submissions.v1',
  favoritesPrefix: 'phd.favorites.v1:',
  subscriptionsPrefix: 'phd.subscriptions.v1:',
  recentSearches: 'phd.recentSearches.v1',
}

export const ADMIN_EMAIL = 'admin@example.com'

export class ApiError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

export function wait(ms = 80) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch (error) {
    return fallback
  }
}

export function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    throw new ApiError('STORAGE_ERROR', '本地存储写入失败，请检查浏览器隐私设置或可用空间', 500)
  }
}

export function removeKey(key) {
  try {
    window.localStorage.removeItem(key)
  } catch (error) {
    // ignore
  }
}

export function uid(prefix = 'id') {
  let random
  try {
    random = globalThis.crypto?.randomUUID?.()
  } catch (error) {
    random = null
  }
  if (!random) random = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  return `${prefix}_${random}`
}

/* ---------------------------- Users & session ---------------------------- */

export function ensureAdmin() {
  const users = readJson(STORAGE_KEYS.users, [])
  if (!Array.isArray(users)) {
    writeJson(STORAGE_KEYS.users, [])
  }
  const list = Array.isArray(users) ? users : []
  if (!list.some((user) => user && user.email === ADMIN_EMAIL)) {
    list.unshift({
      id: 'u_admin',
      nickname: '管理员',
      email: ADMIN_EMAIL,
      phone: '',
      role: 'admin',
      createdAt: '2024-01-03T00:00:00.000Z',
    })
    writeJson(STORAGE_KEYS.users, list)
  }
}

export function readUsers() {
  ensureAdmin()
  const users = readJson(STORAGE_KEYS.users, [])
  return Array.isArray(users) ? users : []
}

export function writeUsers(users) {
  writeJson(STORAGE_KEYS.users, users)
}

export function getSessionUserId() {
  return readJson(STORAGE_KEYS.session, null)
}

export function setSessionUserId(userId) {
  writeJson(STORAGE_KEYS.session, userId)
}

export function clearSession() {
  removeKey(STORAGE_KEYS.session)
}

export function toPublicUser(user) {
  if (!user) return null
  return {
    id: user.id,
    nickname: user.nickname,
    email: user.email || '',
    phone: user.phone || '',
    role: user.role || 'user',
    createdAt: user.createdAt || '',
  }
}

export function getCurrentUser() {
  const userId = getSessionUserId()
  if (!userId) return null
  const user = readUsers().find((item) => item.id === userId)
  if (!user) {
    clearSession()
    return null
  }
  return user
}

export function requireUser() {
  const user = getCurrentUser()
  if (!user) throw new ApiError('UNAUTHORIZED', '请先登录后再操作', 401)
  return user
}

export function requireAdmin() {
  const user = requireUser()
  if (user.role !== 'admin') throw new ApiError('FORBIDDEN', '仅管理员可以访问该功能', 403)
  return user
}

export function findUserByAccount(account) {
  const normalized = String(account || '').trim().toLowerCase()
  if (!normalized) return null
  return (
    readUsers().find(
      (user) =>
        (user.email && user.email.toLowerCase() === normalized) ||
        (user.phone && user.phone === normalized),
    ) || null
  )
}

/* ------------------------------- Submissions ------------------------------ */

export function readSubmissions() {
  const list = readJson(STORAGE_KEYS.submissions, [])
  return Array.isArray(list) ? list : []
}

export function writeSubmissions(list) {
  writeJson(STORAGE_KEYS.submissions, list)
}

/* ---------------------------- Per-user namespaced ---------------------------- */

export function userKey(prefix, userId) {
  return `${prefix}${userId}`
}

export function resetMockData() {
  const keys = []
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i)
    if (key && key.startsWith('phd.')) keys.push(key)
  }
  keys.forEach(removeKey)
}
