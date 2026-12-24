import articlesData from '../data/articles.json'
import { TOPICS } from '../data/topics'
import { getLeafIds, getNode, getNodePath, ROOTS, isLeaf, TAXONOMY } from './taxonomy'
import { ApiError, readSubmissions, readUsers, wait } from './mockStore'
import { getUser, resolveSubmitter } from './users'

const BASE_ARTICLES = articlesData

export function getSourceDomain(url) {
  try {
    const hostname = new URL(url).hostname.toLowerCase()
    return hostname.replace(/^www\./, '')
  } catch (error) {
    return ''
  }
}

/* ---------------------- Approved submissions overlay ---------------------- */

function buildSubmissionArticles() {
  const submissions = readSubmissions()
  const users = readUsers()
  return submissions
    .filter((submission) => submission.status === 'approved')
    .map((submission) => {
      const scope = submission.scope === 'topic' ? 'topic' : 'category'
      let nodeId = ''
      let topicSlug = ''
      if (scope === 'topic') {
        topicSlug = submission.finalTopicSlug || submission.expectedTopicSlug || ''
        if (!TOPICS.some((topic) => topic.slug === topicSlug)) return null
      } else {
        nodeId = submission.finalNodeId || submission.expectedNodeId || ''
        if (!getNode(nodeId)) return null
      }
      const dateSource = submission.reviewedAt || submission.createdAt || ''
      const submitter = resolveSubmitter(submission, users)
      return {
        id: `submitted-${submission.id}`,
        title: submission.title,
        url: submission.url,
        date: dateSource ? String(dateSource).slice(0, 10) : '',
        extras: [],
        originalCategory: scope === 'topic' ? '专题投稿' : '投稿收录',
        scope,
        topicSlug,
        nodeId,
        resourceType: normalizeResourceType(submission.resourceType),
        cover: typeof submission.cover === 'string' ? submission.cover : '',
        isSubmission: true,
        submissionId: submission.id,
        submitter: submitter.submitterName,
        ...submitter,
        createdAt: submission.createdAt || '',
        reviewedAt: submission.reviewedAt || '',
      }
    })
    .filter(Boolean)
    .sort((a, b) => String(b.reviewedAt || b.createdAt).localeCompare(String(a.reviewedAt || a.createdAt)))
}

export function getAllMergedArticles() {
  return [...buildSubmissionArticles(), ...BASE_ARTICLES]
}

/**
 * Counts contributed by approved submissions. They are added to the static
 * README counts so every surface (home cards, category headers, child chips,
 * search facets, taxonomy stats) stays consistent after a review.
 */
function getApprovedIncrements() {
  const increments = new Map()
  for (const submission of readSubmissions()) {
    if (submission.status !== 'approved') continue
    if (submission.scope === 'topic') continue
    const leafId = submission.finalNodeId || submission.expectedNodeId
    if (!leafId || !getNode(leafId)) continue
    for (const item of getNodePath(leafId)) {
      increments.set(item.id, (increments.get(item.id) || 0) + 1)
    }
  }
  return increments
}

function withIncrements(node, increments) {
  const children = (node.children || []).map((child) => withIncrements(child, increments))
  return {
    ...node,
    articleCount: (node.articleCount || 0) + (increments.get(node.id) || 0),
    children,
  }
}

function findInTree(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node
    const found = findInTree(node.children || [], id)
    if (found) return found
  }
  return null
}

/** Dynamic copy of the taxonomy; static counts + approved submission counts. */
export function getCountedTree() {
  const increments = getApprovedIncrements()
  return ROOTS.map((root) => withIncrements(root, increments))
}

export function normalizeResourceType(value) {
  return value === 'video' ? 'video' : 'article'
}

function enrich(article) {
  const scope = article.scope === 'topic' ? 'topic' : 'category'
  if (scope === 'topic') {
    const topic = TOPICS.find((item) => item.slug === article.topicSlug)
    return {
      ...article,
      scope,
      topicSlug: article.topicSlug || '',
      topicName: topic?.name || '',
      isSubmission: !!article.isSubmission,
      rootId: '',
      nodeId: '',
      nodeName: '',
      categoryPath: [],
      categoryNodes: [],
      resourceType: normalizeResourceType(article.resourceType),
      cover: typeof article.cover === 'string' ? article.cover : '',
      source: getSourceDomain(article.url),
    }
  }
  const node = getNode(article.nodeId)
  const path = getNodePath(article.nodeId)
  return {
    ...article,
    scope: 'category',
    topicSlug: '',
    topicName: '',
    isSubmission: !!article.isSubmission,
    rootId: node?.rootId || path[0]?.id || '',
    nodeName: node?.name || '',
    categoryPath: path.map((item) => item.name),
    categoryNodes: path,
    resourceType: normalizeResourceType(article.resourceType),
    cover: typeof article.cover === 'string' ? article.cover : '',
    source: getSourceDomain(article.url),
  }
}

export function findArticleById(id) {
  const article = getAllMergedArticles().find((item) => item.id === id)
  return article ? enrich(article) : null
}

function parsePage(page, pageSize) {
  const size = Math.max(1, Math.min(100, Number(pageSize) || 20))
  return { size, requestedPage: Math.max(1, Number(page) || 1) }
}

function paginate(items, page, pageSize) {
  const { size, requestedPage } = parsePage(page, pageSize)
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / size))
  const current = Math.min(requestedPage, totalPages)
  return {
    items: items.slice((current - 1) * size, current * size),
    page: current,
    pageSize: size,
    total,
    totalPages,
  }
}

function sortByDate(items) {
  return [...items].sort((a, b) => {
    const da = a.date || ''
    const db = b.date || ''
    if (!da && !db) return 0
    if (!da) return 1
    if (!db) return -1
    return db.localeCompare(da)
  })
}

function filterBySubtree(items, node) {
  const allowed = new Set(getLeafIds(node))
  return items.filter((article) => article.scope !== 'topic' && allowed.has(article.nodeId))
}

function applySort(items, sort) {
  if (sort === 'latest') return sortByDate(items)
  return items
}

/* --------------------------------- API ---------------------------------- */

export async function taxonomy() {
  await wait(60)
  const roots = getCountedTree()
  const submitted = roots.reduce((sum, root) => sum + root.articleCount, 0) - TAXONOMY.stats.articles
  return {
    ...TAXONOMY,
    roots,
    stats: {
      ...TAXONOMY.stats,
      articles: TAXONOMY.stats.articles + submitted,
    },
  }
}

export async function categoryTree() {
  await wait(60)
  return getCountedTree()
}

export async function categoryInfo(slug) {
  await wait(60)
  const node = findInTree(getCountedTree(), slug)
  if (!node) return null
  return {
    node,
    path: getNodePath(slug),
    isLeaf: isLeaf(node),
    leafIds: getLeafIds(node),
  }
}

export async function getArticles({ nodeId, page = 1, pageSize = 20, sort = 'default' } = {}) {
  await wait(140)
  const node = getNode(nodeId)
  if (!node) throw new ApiError('NOT_FOUND', '栏目不存在', 404)
  const filtered = applySort(filterBySubtree(getAllMergedArticles(), node), sort)
  const result = paginate(filtered, page, pageSize)
  return { ...result, items: result.items.map(enrich) }
}

export async function getLatestArticles({ limit = 8 } = {}) {
  await wait(120)
  const all = getAllMergedArticles().map(enrich)
  return sortByDate(all).slice(0, Math.max(1, Number(limit) || 8))
}

/* ------------------------------- Topics --------------------------------- */

function getTopicDefinition(slug) {
  return TOPICS.find((topic) => topic.slug === slug) || null
}

function getTopicArticlesByCategory(topic) {
  return getAllMergedArticles().filter(
    (article) => article.scope === 'topic' && article.topicSlug === topic.slug,
  )
}

function toTopicSummary(topic) {
  const articleCount = getTopicArticlesByCategory(topic).length
  return {
    id: topic.id,
    slug: topic.slug,
    name: topic.name,
    description: topic.description,
    icon: topic.icon,
    articleCount,
    empty: articleCount === 0,
  }
}

export async function getTopics() {
  await wait(80)
  return TOPICS.map(toTopicSummary)
}

export async function getTopicInfo(slug) {
  await wait(60)
  const topic = getTopicDefinition(slug)
  if (!topic) return null
  return toTopicSummary(topic)
}

export async function getTopicArticles({ slug, page = 1, pageSize = 20 } = {}) {
  await wait(140)
  const topic = getTopicDefinition(slug)
  if (!topic) throw new ApiError('NOT_FOUND', '专题不存在', 404)
  const items = sortByDate(getTopicArticlesByCategory(topic)).map(enrich)
  return paginate(items, page, pageSize)
}

export async function getSearchFacets() {
  await wait(80)
  const all = getAllMergedArticles()
  const yearCounts = new Map()
  const sourceCounts = new Map()
  for (const article of all) {
    const year = article.date ? article.date.slice(0, 4) : ''
    if (year) yearCounts.set(year, (yearCounts.get(year) || 0) + 1)
    const source = getSourceDomain(article.url)
    if (source) sourceCounts.set(source, (sourceCounts.get(source) || 0) + 1)
  }
  const years = [...yearCounts.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([value, count]) => ({ value, count }))
  const sources = [...sourceCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([value, count]) => ({ value, count }))
  return {
    years,
    sources,
    roots: getCountedTree().map((root) => ({ id: root.id, name: root.name, count: root.articleCount })),
  }
}

const SEARCH_MAX_GAP = 2

/**
 * Match a token against text with up to two skipped characters between
 * matched characters. Exact contiguous matches are preferred; for example,
 * "你的" matches "你是我的…" (two characters 是/我 between 你 and 的).
 */
function fuzzyMatch(haystack, token, maxGap = SEARCH_MAX_GAP) {
  const needle = String(token || '')
  if (!needle) return true
  if (haystack.includes(needle)) return true
  if (needle.length < 2) return false
  let from = 0
  while (from < haystack.length) {
    const first = haystack.indexOf(needle[0], from)
    if (first === -1) return false
    let cursor = first + 1
    let matched = true
    for (let i = 1; i < needle.length; i += 1) {
      const next = haystack.indexOf(needle[i], cursor)
      if (next === -1 || next - cursor > maxGap) {
        matched = false
        break
      }
      cursor = next + 1
    }
    if (matched) return true
    from = first + 1
  }
  return false
}

export async function getUserProfile(userId) {
  await wait(120)
  const user = await getUser(userId)
  const resources = getAllMergedArticles()
    .filter(
      (article) =>
        article.isSubmission &&
        !article.submitterAnonymous &&
        article.submitterId === user.id,
    )
    .sort((a, b) =>
      String(b.reviewedAt || b.createdAt || '').localeCompare(
        String(a.reviewedAt || a.createdAt || ''),
      ),
    )
    .map(enrich)
  return { user, resources }
}

export async function searchArticles({
  q = '',
  rootId = '',
  year = '',
  source = '',
  page = 1,
  pageSize = 20,
  sort = 'relevance',
} = {}) {
  await wait(180)
  const query = String(q || '').trim().toLowerCase()
  const tokens = query.split(/\s+/).filter(Boolean)
  const all = getAllMergedArticles()
  const filtered = all.filter((article) => {
    const scope = article.scope === 'topic' ? 'topic' : 'category'
    if (rootId) {
      if (scope === 'topic') return false
      const node = getNode(article.nodeId)
      if (!node || node.rootId !== rootId) return false
    }
    if (year && (!article.date || article.date.slice(0, 4) !== String(year))) return false
    if (source && getSourceDomain(article.url) !== String(source).toLowerCase()) return false
    if (tokens.length) {
      const locationName =
        scope === 'topic'
          ? TOPICS.find((topic) => topic.slug === article.topicSlug)?.name || ''
          : getNodePath(article.nodeId)
              .map((item) => item.name)
              .join(' ')
      const haystack = `${article.title} ${locationName} ${article.submitterName || ''}`.toLowerCase()
      if (!tokens.every((token) => fuzzyMatch(haystack, token))) return false
    }
    return true
  })
  const sorted = sort === 'latest' ? sortByDate(filtered) : filtered
  const result = paginate(sorted, page, pageSize)
  return {
    ...result,
    query: String(q || '').trim(),
    items: result.items.map(enrich),
  }
}

/* ----------------------- recent searches (local) ----------------------- */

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
    // ignore
  }
  return list
}

export function clearRecentSearches() {
  try {
    window.localStorage.removeItem(RECENT_KEY)
  } catch (error) {
    // ignore
  }
  return []
}
