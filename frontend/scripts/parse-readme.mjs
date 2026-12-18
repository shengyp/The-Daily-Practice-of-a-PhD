#!/usr/bin/env node
/**
 * Parse doing_the_PhD/README.md into:
 *   src/data/taxonomy.json
 *   src/data/articles.json
 *   src/data/parse-report.json
 *
 * Run with: npm run generate:data
 * The script is deterministic and safe to run repeatedly.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIR = path.resolve(__dirname, '..');
const WORKSPACE_DIR = path.resolve(FRONTEND_DIR, '..');
const README_PATH = path.join(WORKSPACE_DIR, 'doing_the_PhD-master', 'README.md');
const DATA_DIR = path.join(FRONTEND_DIR, 'src', 'data');
const LOCAL_FILE_BASE = 'https://github.com/shengyp/doing_the_PhD/blob/master/';

/** 3-level category tree. `originals` are exact `## heading` names from README. */
const ROOTS = [
  {
    slug: 'research-methods',
    name: '科研方法与学术训练',
    icon: '🔬',
    description: '从选题、读文献到做实验、写论文、投稿审稿，搭建完整科研能力。',
    children: [
      {
        slug: 'topics-innovation',
        name: '选题与创新',
        originals: ['科学问题', '如何开个好头', '好的研究想法如何产生'],
      },
      {
        slug: 'literature-reading',
        name: '文献阅读',
        children: [
          { slug: 'how-to-read-papers', name: '如何读论文', originals: ['如何读论文'] },
          { slug: 'arxiv', name: 'ArXiv', originals: ['ArXiv'] },
          { slug: 'ai-paper-survey', name: 'AI论文调研', originals: ['AI论文调研'] },
          { slug: 'chinese-journals', name: '中文期刊', originals: ['中文期刊'] },
          { slug: 'journal-evaluation', name: '期刊评价', originals: ['期刊评价'] },
        ],
      },
      {
        slug: 'experiment-writing',
        name: '实验与论文写作',
        originals: ['如何做实验', '如何写论文'],
      },
      {
        slug: 'submission-review',
        name: '投稿与审稿',
        children: [
          { slug: 'how-to-submit', name: '如何投论文', originals: ['如何投论文'] },
          { slug: 'how-to-rebuttal', name: '如何做Rebuttal', originals: ['如何做Rebuttal'] },
          { slug: 'how-to-review', name: '如何审论文', originals: ['如何审论文'] },
          { slug: 'peer-review', name: '同行评审', originals: ['同行评审'] },
          { slug: 'review-status', name: '审稿状态', originals: ['审稿状态'] },
        ],
      },
      {
        slug: 'conferences-ecology',
        name: '会议与学术生态',
        originals: ['顶会存在的意义', '不可小觑的论文工厂', '如何做报告'],
      },
    ],
  },
  {
    slug: 'phd-journey',
    name: '读博历程与心态',
    icon: '🎓',
    description: '读博选择、过程挣扎、毕业节点与身心状态，陪你走过这段修行。',
    children: [
      {
        slug: 'phd-choice',
        name: '读博选择',
        originals: ['一个执着的决定', '博士学位的重要性', '科研的价值与难度'],
      },
      {
        slug: 'phd-process',
        name: '读博过程',
        children: [
          { slug: 'during-phd', name: '读博期间', originals: ['读博期间'] },
          { slug: 'delayed-graduation', name: '延期毕业问题', originals: ['延期毕业问题'] },
          { slug: 'self-rescue-guide', name: '自救指南', originals: ['自救指南'] },
          { slug: 'phd-creed', name: '铮铮信条', originals: ['铮铮信条'] },
        ],
      },
      {
        slug: 'graduation-degree',
        name: '毕业与学位',
        children: [
          { slug: 'doctoral-thesis', name: '博士学位论文', originals: ['博士学位论文'] },
          { slug: 'thesis-defense', name: '学位论文答辩', originals: ['学位论文答辩'] },
          { slug: 'thesis-acknowledgements', name: '学位论文致谢', originals: ['学位论文致谢'] },
          { slug: 'president-speeches', name: '校长演讲', originals: ['校长演讲'] },
          { slug: 'graduation-ceremony', name: '毕业典礼', originals: ['毕业典礼'] },
        ],
      },
      {
        slug: 'life-health',
        name: '生活与健康',
        originals: ['博士婚姻研究', '贤内助', '身体症状'],
      },
    ],
  },
  {
    slug: 'mentors-teams',
    name: '师生与团队',
    icon: '🧭',
    description: '如何选导师、与导师相处，以及青年教师、博士后与团队培养。',
    children: [
      {
        slug: 'supervisors',
        name: '导师',
        originals: ['博士生的导师', '导师招生神奇要求', '教授真性情'],
      },
      { slug: 'student-training', name: '学生培养', originals: ['如何培养学生'] },
      { slug: 'young-faculty', name: '青年教师', originals: ['青椒的苦恼', '青年教授'] },
      { slug: 'postdocs', name: '博士后', originals: ['被博士后割韭菜了没'] },
    ],
  },
  {
    slug: 'careers',
    name: '就业与职业发展',
    icon: '💼',
    description: '毕业去向、学界与业界选择、校招薪酬与人才计划。',
    children: [
      {
        slug: 'graduate-destinations',
        name: '毕业去向',
        originals: ['博士就业', '毕业生的去向', '校招薪酬'],
      },
      {
        slug: 'academia-industry',
        name: '学界与业界',
        originals: ['学术界和工业界', '大厂经历', '技术监管'],
      },
      { slug: 'talent-programs', name: '人才计划', originals: ['华为天才少年', '人才项目'] },
    ],
  },
  {
    slug: 'people-ecology',
    name: '人物与学界生态',
    icon: '👥',
    description: '榜样与警示、观点与见闻，看见真实而立体的学术圈。',
    children: [
      {
        slug: 'role-models',
        name: '榜样人物',
        children: [
          { slug: 'notable-people', name: '牛人牛事', originals: ['牛人牛事'] },
          { slug: 'research-stories', name: '科研故事', originals: ['科研故事'] },
          { slug: 'women-scientists', name: '女性科学家', originals: ['女性科学家'] },
          { slug: 'international-phds', name: '洋博士们', originals: ['洋博士们'] },
        ],
      },
      {
        slug: 'cautionary-cases',
        name: '警示事件',
        children: [
          { slug: 'fallen-stars', name: '英才陨落', originals: ['英才陨落'] },
          { slug: 'university-corruption', name: '高校中的大老虎', originals: ['高校中的大老虎'] },
          { slug: 'plagiarism', name: '涉嫌抄袭', originals: ['涉嫌抄袭'] },
          { slug: 'misconduct-donts', name: '这些事不干', originals: ['这些事不干'] },
          { slug: 'beast-professors', name: '叫兽', originals: ['叫兽'] },
        ],
      },
      {
        slug: 'views-stories',
        name: '观点与见闻',
        children: [
          { slug: 'soul-searching', name: '灵魂拷问', originals: ['灵魂拷问'] },
          { slug: 'science-no-borders', name: '谁说科学没有国界', originals: ['谁说科学没有国界'] },
          { slug: 'mao-quotes', name: '毛主席话语', originals: ['毛主席话语'] },
          { slug: 'xinhua-comes', name: '新华社来了', originals: ['新华社来了'] },
          { slug: 'solemn-statements', name: '严正声明', originals: ['严正声明'] },
          { slug: 'wandering-sea', name: '海里游荡', originals: ['海里游荡'] },
        ],
      },
    ],
  },
  {
    slug: 'education-admissions',
    name: '教育与招生',
    icon: '🏫',
    description: '硕博招生、教育生态与教学改革，理解我们身处的教育系统。',
    children: [
      {
        slug: 'admissions',
        name: '硕博招生',
        originals: ['准硕博学生如何准备面试', '我国博士研究生累积招生情况', '我国博士研究生培养结构'],
      },
      {
        slug: 'education-ecology',
        name: '教育生态',
        children: [
          { slug: 'gaokao-model', name: '高考模式', originals: ['高考模式'] },
          { slug: 'sino-us-education', name: '中美教育', originals: ['中美教育'] },
          { slug: 'cs-major', name: 'CS专业', originals: ['CS专业'] },
          { slug: 'elite-school-halo', name: '名校光环', originals: ['名校光环'] },
          { slug: 'university-rankings', name: '高校排行榜', originals: ['高校排行榜'] },
          { slug: 'postgraduate-fever', name: '考研热潮', originals: ['考研热潮'] },
          { slug: 'involution', name: '有多“内卷”', originals: ['有多“内卷”'] },
        ],
      },
      { slug: 'teaching-reform', name: '教学改革', originals: ['教学改革'] },
    ],
  },
  {
    slug: 'academic-policy',
    name: '学术制度与科研政策',
    icon: '📜',
    description: '评价考核、科技政策、基金项目与人才制度，读懂科研运行的规则。',
    children: [
      {
        slug: 'evaluation-assessment',
        name: '评价与考核',
        children: [
          { slug: 'academic-posts', name: '学术型岗位设置与评价体制', originals: ['学术型岗位设置与评价体制'] },
          { slug: 'applied-posts', name: '应用型岗位设置与评价体制', originals: ['应用型岗位设置与评价体制'] },
          { slug: 'sci-tech-achievements', name: '科技成果评价', originals: ['科技成果评价'] },
          { slug: 'only-papers', name: '谨慎破除“唯论文”现象', originals: ['谨慎破除“唯论文”现象'] },
          { slug: 'write-on-motherland', name: '把论文写在祖国大地上', originals: ['把论文写在祖国大地上'] },
        ],
      },
      {
        slug: 'sci-tech-policy',
        name: '科技政策与法规',
        children: [
          { slug: 'policy-comparison', name: '科技制度对比', originals: ['科技制度对比'] },
          { slug: 'national-sci-tech-policy', name: '国家科技部政策', originals: ['国家科技部政策'] },
          { slug: 'foreign-sci-tech-policy', name: '国外科技部政策', originals: ['国外科技部政策'] },
          { slug: 'teachers-law', name: '教师法', originals: ['教师法'] },
          { slug: 'teachers-welfare', name: '教师待遇', originals: ['教师待遇'] },
        ],
      },
      {
        slug: 'funds-projects',
        name: '基金与项目',
        children: [
          { slug: 'nsfc', name: '国家自然科学基金', originals: ['国家自然科学基金'] },
          { slug: 'national-key-rd', name: '国家重点研发计划', originals: ['国家重点研发计划'] },
          { slug: 'major-research-plans', name: '重大研究计划', originals: ['重大研究计划'] },
          { slug: 'project-application', name: '课题申报', originals: ['课题申报'] },
          { slug: 'research-funding', name: '科研经费管理', originals: ['科研经费管理'] },
        ],
      },
      {
        slug: 'talent-institutions',
        name: '人才与机构',
        originals: ['青年科技人才政策', '智能技术实验室'],
      },
    ],
  },
  {
    slug: 'local-policy',
    name: '地方政策与活动',
    icon: '🗺️',
    description: '重庆科技发展、农业政策与大型活动，关注地方科研实践。',
    children: [
      {
        slug: 'chongqing-science',
        name: '重庆科技发展',
        originals: ['重庆发展战略', '重庆市科技政策', '科学城建设'],
      },
      { slug: 'agriculture-policy', name: '农业政策', originals: ['农业发展政策'] },
      { slug: 'big-events', name: '大型活动', originals: ['成都大运会'] },
    ],
  },
];

function stripHtmlComments(text) {
  let out = '';
  let i = 0;
  while (i < text.length) {
    const start = text.indexOf('<!--', i);
    if (start === -1) {
      out += text.slice(i);
      break;
    }
    out += text.slice(i, start);
    const end = text.indexOf('-->', start + 4);
    const stop = end === -1 ? text.length : end + 3;
    // Preserve newlines so line numbers stay accurate.
    out += text.slice(start, stop).replace(/[^\n]/g, '');
    i = stop;
  }
  return out;
}

function cleanText(value) {
  return String(value ?? '')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUrl(rawUrl) {
  let url = cleanText(rawUrl);
  if (!url) return '';
  if (url.startsWith('hhttps://')) url = url.slice(1);
  if (url.startsWith('//')) url = `https:${url}`;
  if (/^https?:\/\//i.test(url)) return url.replace(/ /g, '%20');
  // Relative assets from the original repo (./report/..., ./tutorials/..., etc.)
  const relative = url.replace(/^\.?\//, '').replace(/^\.\.\//, '');
  try {
    return LOCAL_FILE_BASE + encodeURI(relative);
  } catch {
    return LOCAL_FILE_BASE + relative;
  }
}

/** Find balanced-bracket Markdown links, including nested labels and parens in URLs. */
function parseMarkdownLinks(text) {
  const links = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] !== '[') {
      i++;
      continue;
    }
    // Find matching ] with nested [ ] support.
    let depth = 1;
    let j = i + 1;
    while (j < text.length && depth > 0) {
      if (text[j] === '[') depth++;
      else if (text[j] === ']') depth--;
      j++;
    }
    if (depth !== 0 || text[j] !== '(') {
      i++;
      continue;
    }
    // Find matching ) with nested ( ) support in the URL.
    let pdepth = 1;
    let k = j + 1;
    while (k < text.length && pdepth > 0) {
      if (text[k] === '(') pdepth++;
      else if (text[k] === ')') pdepth--;
      k++;
    }
    if (pdepth !== 0) {
      i++;
      continue;
    }
    let label = text.slice(i + 1, j - 1).trim();
    // [[Report]] -> [Report] -> Report
    while (label.startsWith('[') && label.endsWith(']')) {
      label = label.slice(1, -1).trim();
    }
    const rawUrl = text.slice(j + 1, k - 1).trim();
    if (rawUrl) {
      links.push({ start: i, end: k, label: cleanText(label), rawUrl });
    }
    i = k;
  }
  return links;
}

function maskLinks(text, links) {
  const chars = [...text];
  for (const link of links) {
    for (let i = link.start; i < link.end && i < chars.length; i++) chars[i] = ' ';
  }
  return chars.join('');
}

function pad2(n) {
  return String(Number(n)).padStart(2, '0');
}

function parseDateFromText(text) {
  if (!text) return '';
  const match = text.match(/(?<!\d)((?:19|20)\d{2})(?:[.\-/年](\d{1,2}))?(?:[.\-/月](\d{1,2}))?(?!\d)/);
  if (!match) return '';
  const year = Number(match[1]);
  if (year < 1990 || year > 2035) return '';
  let month = match[2] ? Number(match[2]) : null;
  let day = match[3] ? Number(match[3]) : null;
  if (month !== null && (month < 1 || month > 12)) {
    month = null;
    day = null;
  }
  if (day !== null && (day < 1 || day > 31)) day = null;
  if (day !== null && month === null) day = null;
  if (day !== null) return `${year}-${pad2(month)}-${pad2(day)}`;
  if (month !== null) return `${year}-${pad2(month)}`;
  return String(year);
}

function extraType(label) {
  const l = label.toLowerCase().replace(/\s+/g, '');
  if (/report|报告/.test(l)) return 'Report';
  if (/ppt|slides/.test(l)) return 'PPT';
  if (/video|视频/.test(l)) return 'Video';
  if (/下载|download/.test(l)) return '下载';
  if (/paper/.test(l)) return 'Paper';
  if (/pdf/.test(l)) return 'PDF';
  return '相关';
}

function parseEntry(lines, lineNo) {
  const raw = cleanText(lines.join('\n'));
  let links = parseMarkdownLinks(raw);
  if (!links.length) {
    return { error: '未找到 Markdown 链接', raw };
  }

  const primary = links[0];
  const primaryUrl = normalizeUrl(primary.rawUrl);
  if (!primaryUrl) return { error: '主链接为空', raw };

  let title = primary.label;
  const prefixRaw = raw.slice(0, primary.start).replace(/^\s*\d+\.\s*/, '').trim();
  // Include event prefixes such as 【智源论坛Live】, but drop author names ("张三.").
  if (prefixRaw && !/[.。]\s*$/.test(prefixRaw) && prefixRaw.length <= 80) {
    const sep = /[】）)\]：:]$/.test(prefixRaw) ? '' : ' ';
    title = `${prefixRaw}${sep}${title}`;
  }
  title = cleanText(title);
  if (!title) title = '（无标题）';

  const extras = [];
  const seen = new Set();
  for (const link of links.slice(1)) {
    const url = normalizeUrl(link.rawUrl);
    if (!url || url === primaryUrl) continue;
    const label = cleanText(link.label) || '相关';
    const key = `${label}|${url}`;
    if (seen.has(key)) continue;
    seen.add(key);
    extras.push({ label, url, type: extraType(label) });
  }

  const masked = maskLinks(raw, links);
  let date = parseDateFromText(masked.slice(primary.end));
  if (!date) date = parseDateFromText(masked.slice(0, primary.start));

  return {
    title,
    url: primaryUrl,
    date,
    extras,
    rawLine: lineNo,
    rawUrl: primary.rawUrl,
  };
}

function readSections(cleanSource) {
  const lines = cleanSource.split(/\r?\n/);
  const headings = [];
  lines.forEach((line, index) => {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (m) headings.push({ name: cleanText(m[1]), index, line: index + 1 });
  });

  const sections = [];
  const anomalies = [];
  for (let h = 0; h < headings.length; h++) {
    const heading = headings[h];
    const end = h + 1 < headings.length ? headings[h + 1].index : lines.length;
    const records = [];
    let current = null;
    let pendingBlank = false;

    const flush = () => {
      if (current && current.lines.some((l) => l.trim())) records.push(current);
      current = null;
      pendingBlank = false;
    };

    for (let i = heading.index + 1; i < end; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) {
        pendingBlank = true;
        continue;
      }
      if (/^updated\s+in\b/i.test(trimmed)) {
        flush();
        continue;
      }
      const numbered = /^\s*\d+\.\s+/.test(line);
      const startsWithLink = /^\s*\[/.test(line);
      if (numbered) {
        flush();
        current = { lines: [line], line: i + 1 };
        pendingBlank = false;
        continue;
      }
      if (!current) {
        if (startsWithLink) {
          current = { lines: [line], line: i + 1 };
          pendingBlank = false;
        } else if (/^https?:\/\//i.test(trimmed) || /^hhttps:\/\//i.test(trimmed)) {
          // URL-only line: can only be a continuation, otherwise report it.
          anomalies.push({ type: 'stray_line', section: heading.name, line: i + 1, text: trimmed.slice(0, 160) });
        } else {
          anomalies.push({ type: 'stray_line', section: heading.name, line: i + 1, text: trimmed.slice(0, 160) });
        }
        continue;
      }
      if (pendingBlank && startsWithLink) {
        flush();
        current = { lines: [line], line: i + 1 };
        pendingBlank = false;
        continue;
      }
      // Continuation line (wrapped link / date / extra).
      current.lines.push(line);
      pendingBlank = false;
    }
    flush();
    sections.push({ name: heading.name, line: heading.line, records });
  }
  return { sections, anomalies, headings, lines };
}

function buildTree() {
  const allOriginals = new Map();
  const nodes = [];
  let thirdLevelCount = 0;

  function makeNode(def, level, parent, root) {
    if (nodes.some((n) => n.slug === def.slug)) {
      throw new Error(`分类 slug 重复: ${def.slug}`);
    }
    const node = {
      id: def.slug,
      slug: def.slug,
      name: def.name,
      level,
      icon: def.icon || '',
      description: def.description || '',
      rootId: root ? root.slug : '',
      parentId: parent ? parent.slug : null,
      originalCategories: def.originals ? [...def.originals] : [],
      children: [],
      directArticleCount: 0,
      articleCount: 0,
    };
    if (level === 3) {
      thirdLevelCount++;
      node.rootId = root.slug;
    }
    nodes.push(node);
    if (level < 3) {
      for (const childDef of def.children || []) {
        const child = makeNode(childDef, level + 1, node, level === 1 ? node : root);
        node.children.push(child);
      }
    }
    if (def.originals) {
      for (const original of def.originals) {
        if (allOriginals.has(original)) {
          throw new Error(`原分类被重复映射: ${original}`);
        }
        allOriginals.set(original, node);
      }
    }
    return node;
  }

  const roots = ROOTS.map((def) => makeNode(def, 1, null, null));
  return { roots, nodes, originalMap: allOriginals, thirdLevelCount };
}

function totalArticleCount(node) {
  return node.directArticleCount + node.children.reduce((sum, child) => sum + totalArticleCount(child), 0);
}

function main() {
  if (!fs.existsSync(README_PATH)) {
    console.error(`找不到 README: ${README_PATH}`);
    process.exit(1);
  }
  const source = fs.readFileSync(README_PATH, 'utf8');
  const clean = stripHtmlComments(source);
  const { sections, anomalies, headings, lines } = readSections(clean);
  const treeInfo = buildTree();
  const { roots, nodes, originalMap } = treeInfo;

  const headerNames = [...new Set(headings.map((h) => h.name))];
  const duplicateHeadings = [...new Set(headings.map((h) => h.name).filter((n, i, arr) => arr.indexOf(n) !== i))];
  const missingInMapping = headerNames.filter((name) => !originalMap.has(name));
  const missingInReadme = [...originalMap.keys()].filter((name) => !headerNames.includes(name));

  // Records before the first H2 (intro + TOC + a few stray links).
  const firstHeadingIndex = headings.length ? headings[0].index : lines.length;
  const strayPrefixLinks = [];
  for (let i = 0; i < firstHeadingIndex; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#') || line.startsWith('Table of Contents') || line === '=================') continue;
    if (/^[*\-]\s+\[/.test(line) || /^\d+\.\s+\[/.test(line) || /^\[/.test(line)) {
      const links = parseMarkdownLinks(line);
      if (links.length && !links[0].rawUrl.startsWith('#')) {
        strayPrefixLinks.push({
          line: i + 1,
          title: links[0].label,
          url: normalizeUrl(links[0].rawUrl),
        });
      }
    }
  }

  const articles = [];
  const parseErrors = [];
  const sectionStats = [];
  const originalCounts = new Map();
  const articleErrors = [];
  let recordsTotal = 0;
  let missingDates = 0;
  let relativeLinks = 0;

  for (const section of sections) {
    const node = originalMap.get(section.name);
    let count = 0;
    for (const record of section.records) {
      recordsTotal++;
      const parsed = parseEntry(record.lines, record.line);
      if (parsed.error) {
        parseErrors.push({ section: section.name, line: record.line, error: parsed.error, text: parsed.raw.slice(0, 200) });
        continue;
      }
      if (!node) {
        parseErrors.push({ section: section.name, line: record.line, error: '原分类未映射到分类树', text: parsed.title });
        continue;
      }
      if (!parsed.date) missingDates++;
      if (!/^https?:\/\//i.test(parsed.rawUrl)) relativeLinks++;
      if (/^hhttps:|^\.{0,2}\//.test(parsed.rawUrl)) {
        articleErrors.push({ type: 'url_normalized', section: section.name, line: record.line, rawUrl: parsed.rawUrl, url: parsed.url });
      }
      const id = `art-${String(articles.length + 1).padStart(4, '0')}`;
      articles.push({
        id,
        title: parsed.title,
        url: parsed.url,
        date: parsed.date,
        extras: parsed.extras,
        originalCategory: section.name,
        nodeId: node.id,
      });
      node.directArticleCount++;
      count++;
    }
    originalCounts.set(section.name, (originalCounts.get(section.name) || 0) + count);
    sectionStats.push({ originalCategory: section.name, nodeId: node ? node.id : null, count, records: section.records.length });
  }

  // Aggregate counts bottom-up.
  function aggregate(node) {
    for (const child of node.children) aggregate(child);
    node.articleCount = totalArticleCount(node);
    return node.articleCount;
  }
  for (const root of roots) aggregate(root);

  const duplicateLinks = [];
  const seenLinks = new Map();
  for (const article of articles) {
    if (seenLinks.has(article.url)) {
      duplicateLinks.push({ url: article.url, firstId: seenLinks.get(article.url), duplicateId: article.id, title: article.title });
    } else {
      seenLinks.set(article.url, article.id);
    }
  }

  const smallNodes = nodes.filter((n) => n.level === 2);
  const leafNodes = nodes.filter((n) => n.children.length === 0);
  const emptyNodes = leafNodes.filter((n) => n.articleCount === 0).map((n) => ({ id: n.id, name: n.name }));

  const report = {
    source: 'doing_the_PhD-master/README.md',
    sourceUrl: 'https://github.com/shengyp/doing_the_PhD',
    updatedAt: '2024-01-03',
    totals: {
      roots: roots.length,
      smallCategories: smallNodes.length,
      thirdLevelCategories: treeInfo.thirdLevelCount,
      totalNodes: nodes.length,
      leafNodes: leafNodes.length,
      readmeHeadings: headings.length,
      uniqueOriginalCategories: headerNames.length,
      mappedOriginalCategories: originalMap.size,
      recordsFound: recordsTotal,
      articles: articles.length,
      unparsedRecords: parseErrors.length,
      missingDates,
      relativeLinksNormalized: relativeLinks,
      duplicateLinks: duplicateLinks.length,
      emptyCategories: emptyNodes.length,
      strayIntroLinks: strayPrefixLinks.length,
    },
    treeCheck: {
      readmeUniqueHeadings: headerNames.length,
      mappingKeys: originalMap.size,
      missingInMapping,
      missingInReadme,
      duplicateHeadings,
      allMapped: missingInMapping.length === 0 && missingInReadme.length === 0,
    },
    nodeCounts: nodes.map((n) => ({
      id: n.id,
      name: n.name,
      level: n.level,
      rootId: n.rootId,
      directArticleCount: n.directArticleCount,
      articleCount: n.articleCount,
      isLeaf: n.children.length === 0,
    })),
    originalCategoryCounts: sectionStats,
    anomalies: {
      strayLines: anomalies,
      parseErrors,
      urlNormalizations: articleErrors,
      duplicateHeadings,
      duplicateLinks,
      strayPrefixLinks,
      missingDates,
      emptyNodes,
    },
  };

  // Fail loudly if the required taxonomy mapping does not line up.
  if (missingInMapping.length || missingInReadme.length) {
    console.error('分类映射自检失败：');
    if (missingInMapping.length) console.error('  README 中存在但未映射:', missingInMapping);
    if (missingInReadme.length) console.error('  映射中存在但 README 未找到:', missingInReadme);
    process.exitCode = 1;
  }
  if (!articles.length) {
    console.error('未解析出任何文章');
    process.exit(1);
  }

  const taxonomy = {
    version: 1,
    source: 'doing_the_PhD/README.md',
    sourceUrl: 'https://github.com/shengyp/doing_the_PhD',
    updatedAt: '2024-01-03',
    stats: report.totals,
    roots,
  };

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, 'taxonomy.json'), JSON.stringify(taxonomy, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'articles.json'), JSON.stringify(articles, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'parse-report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log('✅ README 解析完成');
  console.log(`   源文件: ${README_PATH}`);
  console.log(`   原始标题: ${headings.length} 个，去重后 ${headerNames.length} 个原分类（映射 ${originalMap.size} 个）`);
  console.log(`   分类树: ${roots.length} 个大类 / ${smallNodes.length} 个小类 / ${treeInfo.thirdLevelCount} 个第三级 / 共 ${nodes.length} 节点`);
  console.log(`   记录: ${recordsTotal} 条，收录文章 ${articles.length} 篇，解析失败 ${parseErrors.length} 条`);
  console.log(`   缺失日期 ${missingDates} 条，相对路径转 GitHub 链接 ${relativeLinks} 条，重复链接 ${duplicateLinks.length} 组`);
  console.log(`   游离开头链接 ${strayPrefixLinks.length} 条（未纳入分类）；空分类: ${emptyNodes.map((n) => n.name).join('、') || '无'}`);
  console.log('   各原分类计数:');
  for (const s of sectionStats) console.log(`     - ${s.originalCategory}: ${s.count}`);
  console.log('   各大类计数:');
  for (const root of roots) console.log(`     - ${root.name}: ${root.articleCount}`);
  console.log('   映射自检: ' + (report.treeCheck.allMapped ? '通过（README 96 个原分类全部映射）' : '失败'));
  if (parseErrors.length) {
    console.log('   ⚠️ 未解析记录:');
    for (const e of parseErrors.slice(0, 20)) console.log(`     L${e.line} [${e.section}] ${e.error}: ${e.text}`);
  }
  console.log(`   输出: ${path.join(DATA_DIR, 'taxonomy.json')}`);
  console.log(`   输出: ${path.join(DATA_DIR, 'articles.json')}`);
  console.log(`   报告: ${path.join(DATA_DIR, 'parse-report.json')}`);
}

main();
