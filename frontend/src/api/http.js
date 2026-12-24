/**
 * HTTP data-access adapter for the Spring Boot backend.
 * Mirrors the function names/shapes exported by the mock API layer.
 * All requests are same-origin (`/api`), so the HttpOnly session cookie is
 * sent automatically by the browser in dev (via Vite proxy) and production.
 */
const BASE = '/api'

export class ApiError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

function buildQuery(params = {}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    query.set(key, String(value))
  }
  const text = query.toString()
  return text ? `?${text}` : ''
}

async function request(path, { method = 'GET', body, query } = {}) {
  const url = `${BASE}${path}${buildQuery(query)}`
  let response
  try {
    response = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: 'same-origin',
    })
  } catch (error) {
    throw new ApiError('NETWORK_ERROR', '无法连接服务器，请确认后端服务已启动', 0)
  }
  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch (error) {
      data = text
    }
  }
  if (!response.ok) {
    const code = data && typeof data === 'object' && data.code ? data.code : 'HTTP_ERROR'
    const message =
      data && typeof data === 'object' && data.message
        ? data.message
        : `请求失败（${response.status}）`
    throw new ApiError(code, message, response.status)
  }
  return data
}

/* ------------------------------- taxonomy ------------------------------- */

export const getTaxonomy = () => request('/taxonomy')
export const getCategoryTree = () => request('/categories/tree')

export async function getCategoryInfo(slug) {
  try {
    return await request(`/categories/${encodeURIComponent(slug)}`)
  } catch (error) {
    if (error.code === 'NOT_FOUND') return null
    throw error
  }
}

/* ------------------------------- articles ------------------------------- */

export const getArticles = ({ nodeId, page = 1, pageSize = 20, sort = 'default' } = {}) =>
  request('/articles', { query: { nodeId, page, pageSize, sort } })

export const getLatestArticles = ({ limit = 8 } = {}) =>
  request('/articles/latest', { query: { limit } })

export const getTopics = () => request('/topics')

export async function getTopicInfo(slug) {
  try {
    return await request(`/topics/${encodeURIComponent(slug)}`)
  } catch (error) {
    if (error.code === 'NOT_FOUND') return null
    throw error
  }
}

export const getTopicArticles = ({ slug, page = 1, pageSize = 20 } = {}) =>
  request(`/topics/${encodeURIComponent(slug)}/articles`, { query: { page, pageSize } })

export const getUserProfile = (userId) =>
  request(`/users/${encodeURIComponent(userId)}`)

export const getSearchFacets = () => request('/search/facets')

export const searchArticles = ({
  q = '',
  rootId = '',
  year = '',
  source = '',
  page = 1,
  pageSize = 20,
  sort = 'relevance',
} = {}) =>
  request('/search', { query: { q, rootId, year, source, page, pageSize, sort } })

/* --------------------- recent searches (browser-local) ------------------ */

const RECENT_KEY = 'phd.recentSearches.v1'
const RECENT_LIMIT = 8

export function getRecentSearches() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]')
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : []
  } catch (error) {
    return []
  }
}

export function addRecentSearch(keyword) {
  const value = String(keyword || '').trim()
  if (!value) return getRecentSearches()
  const list = [value, ...getRecentSearches().filter((item) => item !== value)].slice(0, RECENT_LIMIT)
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(list))
  } catch (error) {
    // ignore storage failures
  }
  return list
}

export function clearRecentSearches() {
  try {
    window.localStorage.removeItem(RECENT_KEY)
  } catch (error) {
    // ignore storage failures
  }
  return []
}

/* --------------------------------- auth --------------------------------- */

export const auth = {
  sendCode: ({ account, type = 'email' }) =>
    request('/auth/code', { method: 'POST', body: { account, type } }),
  login: ({ account, type = 'email', code, autoLogin = false }) =>
    request('/auth/login', { method: 'POST', body: { account, type, code, autoLogin } }),
  register: ({ nickname, account, type = 'email', code, agree }) =>
    request('/auth/register', { method: 'POST', body: { nickname, account, type, code, agree } }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),
}

export const profile = {
  update: ({ nickname, email, phone }) =>
    request('/me', { method: 'PATCH', body: { nickname, email, phone } }),
}

/* ------------------------------- favorites ------------------------------- */

export const favorites = {
  list: () => request('/favorites'),
  ids: () => request('/favorites/ids'),
  toggle: (articleId) =>
    request(`/favorites/${encodeURIComponent(articleId)}/toggle`, { method: 'POST' }),
}

/* ------------------------------ submissions ------------------------------ */

export const SUBMISSION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn',
}

export const submissions = {
  create: (payload) => request('/submissions', { method: 'POST', body: payload }),
  listMine: () => request('/submissions/mine'),
  listAll: ({ status = '' } = {}) =>
    request('/admin/submissions', { query: { status } }),
  review: ({ id, action, nodeId = '', topicSlug = '', reason = '' }) =>
    request(`/admin/submissions/${encodeURIComponent(id)}/review`, {
      method: 'POST',
      body: { action, nodeId, topicSlug, reason },
    }),
  reviewBatch: ({ ids, action, nodeId = '', topicSlug = '', reason = '' }) =>
    request('/admin/submissions/batch-review', {
      method: 'POST',
      body: { ids, action, nodeId, topicSlug, reason },
    }),
  withdraw: (id) =>
    request(`/submissions/${encodeURIComponent(id)}/withdraw`, { method: 'POST' }),
  STATUS: SUBMISSION_STATUS,
}

/* ------------------------------ subscriptions ---------------------------- */

export const subscriptions = {
  get: () => request('/subscriptions'),
  save: ({ leafIds = [], channel = 'email' }) =>
    request('/subscriptions', { method: 'PUT', body: { leafIds, channel } }),
}

/* --------------------------- editable site text -------------------------- */

export const siteTexts = {
  list: () => request('/content/texts'),
  save: (payload) => request('/admin/site-texts', { method: 'POST', body: payload }),
  recordEnter: (payload) =>
    request('/admin/edit-mode/enter', { method: 'POST', body: payload }),
  logs: ({ page = 1, pageSize = 20 } = {}) =>
    request('/admin/edit-logs', { query: { page, pageSize } }),
}

/* ------------------------- admin categories & resources ------------------- */

export const adminCategories = {
  list: () => request('/admin/categories'),
  create: (payload) => request('/admin/categories', { method: 'POST', body: payload }),
  update: (id, payload) =>
    request(`/admin/categories/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload }),
  remove: (id) =>
    request(`/admin/categories/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}

export const adminArticles = {
  batchDelete: (ids) =>
    request('/admin/articles/batch-delete', { method: 'POST', body: { ids } }),
  restore: (articleId) =>
    request(`/admin/articles/${encodeURIComponent(articleId)}/restore`, { method: 'POST' }),
  purgeExpired: () => request('/admin/articles/purge-expired', { method: 'POST' }),
  listDeleted: () => request('/admin/articles/deleted'),
}

export const httpApi = {
  getTaxonomy,
  getCategoryTree,
  getCategoryInfo,
  getArticles,
  getLatestArticles,
  getTopics,
  getTopicInfo,
  getTopicArticles,
  getUserProfile,
  getSearchFacets,
  searchArticles,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches,
  auth,
  profile,
  favorites,
  submissions,
  subscriptions,
  siteTexts,
  adminCategories,
  adminArticles,
}
