/**
 * Homepage topic definitions.
 *
 * Topics are a read-only grouping layer on top of the original README
 * categories. An article keeps its original category and taxonomy node; it can
 * simply also appear in a topic when its originalCategory matches one of the
 * names below. Topics 1 and 2 are intentionally empty until their source
 * content is provided.
 */
export const TOPICS = [
  {
    id: 'top-conferences',
    slug: 'top-conferences',
    name: '顶会那些事儿',
    description: '论文投稿、审稿与顶会经验，内容整理中。',
    icon: '🏛️',
    originalCategories: [],
  },
  {
    id: 'recruitment',
    slug: 'recruitment',
    name: '硕博招贤榜',
    description: '硕士、博士招生与招贤信息，内容整理中。',
    icon: '📢',
    originalCategories: [],
  },
  {
    id: 'scholar-stories',
    slug: 'scholar-stories',
    name: '学术大咖故事汇',
    description: '科研人物的成长经历与治学故事。',
    icon: '🏆',
    originalCategories: ['科研故事'],
  },
  {
    id: 'research-gossip',
    slug: 'research-gossip',
    name: '科研吃瓜社',
    description: '学术圈里的那些人和事。',
    icon: '🍉',
    originalCategories: ['海里游荡', '叫兽'],
  },
]
