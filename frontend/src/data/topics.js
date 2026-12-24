/**
 * Independent topic definitions.
 *
 * Topics are a separate classification system from taxonomy columns. A resource
 * belongs to exactly one side: either a category leaf (scope: 'category') or a
 * topic (scope: 'topic'). Topics start empty and only contain resources that
 * were explicitly submitted to them.
 */
export const TOPICS = [
  {
    id: 'academic-guide',
    slug: 'academic-guide',
    name: '我的学业引路人',
    description: '记录求学路上给予我们指引的老师、师兄师姐与同行者。',
    icon: '🧭',
  },
  {
    id: 'arena-companion',
    slug: 'arena-companion',
    name: '赛场同行',
    description: '赛场并肩、共同成长的伙伴与他们身上的故事。',
    icon: '🏁',
  },
  {
    id: 'emotion-zone',
    slug: 'emotion-zone',
    name: '情感专区',
    description: '记录读博与科研生活中的情感体验与陪伴。',
    icon: '💌',
  },
  {
    id: 'pet-stories',
    slug: 'pet-stories',
    name: '宠物奇缘',
    description: '分享科研人与宠物相遇相伴的温暖故事。',
    icon: '🐾',
  },
]
