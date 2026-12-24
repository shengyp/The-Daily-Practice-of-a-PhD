import { ApiError, readJson, requireUser, STORAGE_KEYS, userKey, wait, writeJson } from './mockStore'
import { findArticleById, normalizeResourceType } from './articles'
import { getNode, getNodePath } from './taxonomy'

function readFavorites(userId) {
  const list = readJson(userKey(STORAGE_KEYS.favoritesPrefix, userId), [])
  return Array.isArray(list) ? list.filter((item) => item && item.articleId) : []
}

function writeFavorites(userId, list) {
  writeJson(userKey(STORAGE_KEYS.favoritesPrefix, userId), list)
}

export async function list() {
  await wait(100)
  const user = requireUser()
  return readFavorites(user.id)
    .slice()
    .sort((a, b) => String(b.addedAt).localeCompare(String(a.addedAt)))
    .map((entry) => {
      const article = findArticleById(entry.articleId)
      if (!article) return null
      const scope = article.scope === 'topic' ? 'topic' : 'category'
      const nodes = scope === 'topic' ? [] : article.categoryNodes || getNodePath(article.nodeId)
      const path = nodes.map((item) => item.name)
      const topicSlug = scope === 'topic' ? article.topicSlug || '' : ''
      const topicName = scope === 'topic' ? article.topicName || '' : ''
      return {
        articleId: article.id,
        addedAt: entry.addedAt,
        title: article.title,
        url: article.url,
        date: article.date,
        originalCategory: article.originalCategory,
        scope,
        topicSlug,
        topicName,
        nodeId: scope === 'topic' ? '' : article.nodeId,
        nodeName: scope === 'topic' ? '' : getNode(article.nodeId)?.name || '',
        categoryPath: path,
        categoryNodes: nodes,
        categoryLabel:
          scope === 'topic'
            ? `专题 / ${topicName || topicSlug}`
            : path.join(' / '),
        isSubmission: !!article.isSubmission,
        resourceType: normalizeResourceType(article.resourceType),
        cover: typeof article.cover === 'string' ? article.cover : '',
        submitterId: article.submitterId || '',
        submitterName: article.submitterName || '',
        submitterAnonymous: !!article.submitterAnonymous,
        submitterClickable: !!article.submitterClickable,
      }
    })
    .filter(Boolean)
}

export async function ids() {
  await wait(60)
  const user = requireUser()
  return readFavorites(user.id).map((item) => item.articleId)
}

export async function toggle(articleId) {
  await wait(140)
  const user = requireUser()
  const article = findArticleById(articleId)
  if (!article) throw new ApiError('NOT_FOUND', '文章不存在', 404)
  const favorites = readFavorites(user.id)
  const index = favorites.findIndex((item) => item.articleId === articleId)
  let favorited
  if (index >= 0) {
    favorites.splice(index, 1)
    favorited = false
  } else {
    favorites.push({ articleId, addedAt: new Date().toISOString() })
    favorited = true
  }
  writeFavorites(user.id, favorites)
  return { favorited, articleId }
}
