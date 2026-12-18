<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, default: '' },
  query: { type: String, default: '' },
})

const SEARCH_MAX_GAP = 2

/**
 * 找到 token 在 text 中命中的所有字符下标。
 * 与搜索接口保持一致：先按连续子串匹配，否则按顺序匹配并允许相邻命中字符之间跳过最多 2 个字。
 * 例如查询「自科」命中「自然科学基金」时，标记「自」「科」两个位置。
 */
function findMatchIndices(text, token, maxGap = SEARCH_MAX_GAP) {
  const haystack = text.toLowerCase()
  const needle = token.toLowerCase()
  if (!needle) return []
  if (needle.length === 1) {
    const indices = []
    let pos = 0
    while ((pos = haystack.indexOf(needle, pos)) !== -1) {
      indices.push(pos)
      pos += 1
    }
    return indices
  }

  const indices = []
  let from = 0
  while (from < haystack.length) {
    const first = haystack.indexOf(needle[0], from)
    if (first === -1) break
    const matched = [first]
    let cursor = first + 1
    let ok = true
    for (let i = 1; i < needle.length; i += 1) {
      const next = haystack.indexOf(needle[i], cursor)
      if (next === -1 || next - cursor > maxGap) {
        ok = false
        break
      }
      matched.push(next)
      cursor = next + 1
    }
    if (ok) indices.push(...matched)
    from = first + 1
  }
  return indices
}

const segments = computed(() => {
  const text = props.text || ''
  const tokens = (props.query || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!text || !tokens.length) return [{ text, match: false }]

  const matched = new Array(text.length).fill(false)
  for (const token of [...new Set(tokens)]) {
    for (const index of findMatchIndices(text, token)) {
      matched[index] = true
    }
  }

  const result = []
  let start = 0
  while (start < text.length) {
    const isMatch = matched[start]
    let end = start + 1
    while (end < text.length && matched[end] === isMatch) end += 1
    result.push({ text: text.slice(start, end), match: isMatch })
    start = end
  }
  return result
})
</script>

<template>
  <span>
    <template v-for="(segment, index) in segments" :key="index">
      <mark v-if="segment.match" class="hl">{{ segment.text }}</mark>
      <span v-else>{{ segment.text }}</span>
    </template>
  </span>
</template>

<style scoped>
.hl {
  padding: 0 1px;
  border-radius: 3px;
  background: #fef08a;
  color: inherit;
}
</style>
