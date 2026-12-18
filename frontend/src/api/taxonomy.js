import taxonomyData from '../data/taxonomy.json'

/** Normalised, immutable copy of the generated taxonomy. */
export const TAXONOMY = taxonomyData
export const ROOTS = taxonomyData.roots

const nodeById = new Map()
const pathById = new Map()

function walk(node, parentPath) {
  nodeById.set(node.id, node)
  const currentPath = [
    ...parentPath,
    { id: node.id, slug: node.slug, name: node.name, level: node.level },
  ]
  pathById.set(node.id, currentPath)
  for (const child of node.children || []) walk(child, currentPath)
}

for (const root of ROOTS) walk(root, [])

export function getNode(id) {
  return nodeById.get(id) || null
}

export function getNodePath(id) {
  return pathById.get(id) || []
}

export function isLeaf(node) {
  return !!node && (!node.children || node.children.length === 0)
}

export function getLeafIds(node) {
  if (!node) return []
  if (isLeaf(node)) return [node.id]
  const result = []
  for (const child of node.children) result.push(...getLeafIds(child))
  return result
}

export function getLeafNodes() {
  return [...nodeById.values()].filter((node) => isLeaf(node))
}

export function getRootOptions() {
  return ROOTS.map((root) => ({
    id: root.id,
    slug: root.slug,
    name: root.name,
    icon: root.icon,
    articleCount: root.articleCount,
  }))
}

export function countLeafNodes(node) {
  return getLeafIds(node).length
}

/** Full taxonomy payload (tree + stats), matching GET /api/taxonomy. */
export function taxonomy() {
  return TAXONOMY
}
