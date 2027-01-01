/**
 * 纯逻辑工具（无 DOM、无 React 依赖，可在 Node 测试中直接导入）。
 * 负责：偏好默认值与归一化、时长/分组摘要文案（中/英）、工具调用摘要、文件地址编码。
 */

export const PREFS_STORAGE_KEY = 'dsh.codex-output.prefs.v1'

/** 所有可调项的默认值。默认保持原版观感：只有切到 Codex 视图才应用 Codex 样式。 */
export const DEFAULT_PREFS = Object.freeze({
  version: 2,
  defaultMode: 'original',
  showSwitch: true,
  codex: {
    fontFamily: 'theme',
    fontSize: 15,
    lineHeight: 1.75,
    contentWidth: 780,
    showRail: false,
    railOffset: 8,
    showTurnMeta: true,
    defaultExpandGroups: false,
    reasoning: 'collapsed',
    summaryStyle: 'counts',
    streamMode: 'smooth',
    typewriterCps: 60,
    showCopy: true,
    userBubble: 'blue',
  },
  original: {
    fontSize: 100,
    contentWidth: 0,
    density: 'native',
    userBubble: 'native',
    dimProcess: false,
  },
})

const FONT_FAMILIES = ['theme', 'sans', 'serif', 'mono']
const REASONING_MODES = ['hidden', 'collapsed', 'expanded']
const SUMMARY_STYLES = ['counts', 'compact']
const STREAM_MODES = ['instant', 'smooth', 'typewriter']
const BUBBLE_STYLES = ['blue', 'neutral']
const ORIGINAL_DENSITIES = ['native', 'compact', 'relaxed']
const ORIGINAL_BUBBLES = ['native', 'blue']

/** UI 语言：仅区分中文与英文，其余语言回退英文。 */
export function normalizeLang(lang) {
  return typeof lang === 'string' && lang.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

function clampNumber(value, min, max, fallback, step = 0) {
  const n = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(n)) return fallback
  const clamped = Math.min(max, Math.max(min, n))
  if (step > 0) return Math.round(Math.round(clamped / step) * step * 1e6) / 1e6
  return clamped
}

function pickEnum(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback
}

function pickBool(value, fallback) {
  return typeof value === 'boolean' ? value : fallback
}

/** 把任意来源（localStorage / 导入）的偏好归一化为合法对象。 */
export function normalizePrefs(raw) {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  const codex = source.codex && typeof source.codex === 'object' ? source.codex : {}
  const original = source.original && typeof source.original === 'object' ? source.original : {}
  const d = DEFAULT_PREFS
  const originalWidth = clampNumber(original.contentWidth, 0, 1200, d.original.contentWidth, 0)
  return {
    version: 2,
    defaultMode: pickEnum(source.defaultMode, ['original', 'codex'], d.defaultMode),
    showSwitch: pickBool(source.showSwitch, d.showSwitch),
    codex: {
      fontFamily: pickEnum(codex.fontFamily, FONT_FAMILIES, d.codex.fontFamily),
      fontSize: clampNumber(codex.fontSize, 13, 19, d.codex.fontSize, 0.5),
      lineHeight: clampNumber(codex.lineHeight, 1.45, 2.05, d.codex.lineHeight, 0.05),
      contentWidth: clampNumber(codex.contentWidth, 600, 1040, d.codex.contentWidth, 10),
      showRail: pickBool(codex.showRail, d.codex.showRail),
      railOffset: clampNumber(codex.railOffset, 0, 240, d.codex.railOffset, 4),
      showTurnMeta: pickBool(codex.showTurnMeta, d.codex.showTurnMeta),
      defaultExpandGroups: pickBool(codex.defaultExpandGroups, d.codex.defaultExpandGroups),
      reasoning: pickEnum(codex.reasoning, REASONING_MODES, d.codex.reasoning),
      summaryStyle: pickEnum(codex.summaryStyle, SUMMARY_STYLES, d.codex.summaryStyle),
      streamMode: pickEnum(codex.streamMode, STREAM_MODES, d.codex.streamMode),
      typewriterCps: clampNumber(codex.typewriterCps, 15, 240, d.codex.typewriterCps, 5),
      showCopy: pickBool(codex.showCopy, d.codex.showCopy),
      userBubble: pickEnum(codex.userBubble, BUBBLE_STYLES, d.codex.userBubble),
    },
    original: {
      fontSize: clampNumber(original.fontSize, 85, 125, d.original.fontSize, 1),
      contentWidth: originalWidth < 560 ? 0 : clampNumber(originalWidth, 560, 1200, 780, 10),
      density: pickEnum(original.density, ORIGINAL_DENSITIES, d.original.density),
      userBubble: pickEnum(original.userBubble, ORIGINAL_BUBBLES, d.original.userBubble),
      dimProcess: pickBool(original.dimProcess, d.original.dimProcess),
    },
  }
}

/** 读取 localStorage 中的偏好；存储不可用或内容损坏时回退默认值。 */
export function loadPrefs(storage) {
  try {
    if (!storage || typeof storage.getItem !== 'function') return normalizePrefs(null)
    const text = storage.getItem(PREFS_STORAGE_KEY)
    if (!text) return normalizePrefs(null)
    const raw = JSON.parse(text)
    // 0.1.2 及更早版本默认显示刻度线。0.1.3 统一迁移为悬停显示，避免旧浏览器偏好继续遮挡正文。
    if (raw && typeof raw === 'object' && raw.version < 2) {
      raw.version = 2
      raw.codex = { ...(raw.codex && typeof raw.codex === 'object' ? raw.codex : {}), showRail: false }
      try { storage.setItem(PREFS_STORAGE_KEY, JSON.stringify(raw)) } catch { /* 忽略迁移写入失败 */ }
    }
    return normalizePrefs(raw)
  } catch {
    return normalizePrefs(null)
  }
}

/** 写入 localStorage；失败时静默忽略（隐私模式等）。 */
export function savePrefs(storage, prefs) {
  try {
    if (!storage || typeof storage.setItem !== 'function') return false
    storage.setItem(PREFS_STORAGE_KEY, JSON.stringify(normalizePrefs(prefs)))
    return true
  } catch {
    return false
  }
}

// ---------------------------------------------------------------------------
// 时长与时间
// ---------------------------------------------------------------------------

/** 把毫秒格式化为紧凑时长：12秒 / 1分 / 1分34秒 / 2小时5分（英文：12s / 1m / 1m 34s / 2h 5m）。 */
export function formatDuration(ms, lang = 'zh') {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return ''
  const total = Math.max(1, Math.round(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (normalizeLang(lang) === 'en') {
    if (h > 0) return m > 0 ? `${h}h ${m}m` : `${h}h`
    if (m > 0) return s > 0 ? `${m}m ${s}s` : `${m}m`
    return `${s}s`
  }
  if (h > 0) return m > 0 ? `${h}小时${m}分` : `${h}小时`
  if (m > 0) return s > 0 ? `${m}分${s}秒` : `${m}分`
  return `${s}秒`
}

/** “用时 X”文案；无法计算时返回空串。 */
export function formatTurnDuration(ms, lang = 'zh') {
  const text = formatDuration(ms, lang)
  if (text === '') return ''
  return normalizeLang(lang) === 'en' ? `Took ${text}` : `用时 ${text}`
}

/** 本地时间 HH:mm，用于触发/上下文行。 */
export function formatClock(timestamp) {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return ''
  try {
    const date = new Date(timestamp)
    const hh = String(date.getHours()).padStart(2, '0')
    const mm = String(date.getMinutes()).padStart(2, '0')
    return `${hh}:${mm}`
  } catch {
    return ''
  }
}

/** 从 TurnLocation 计算耗时毫秒；缺少起点或终点时返回 null。 */
export function turnDurationMs(turn) {
  if (!turn || typeof turn !== 'object') return null
  const start = turn.start && typeof turn.start.time === 'number' ? turn.start.time : null
  const end = turn.end && typeof turn.end.time === 'number' ? turn.end.time : null
  if (start === null || end === null) return null
  return Math.max(0, end - start)
}

// ---------------------------------------------------------------------------
// 过程分组摘要
// ---------------------------------------------------------------------------

const PHRASES = {
  zh: {
    closed: {
      read: ['已读取', '个文件'], readImage: ['已读取', '张图片'], search: ['已搜索', '次代码'],
      write: ['已写入', '个文件'], edit: ['已编辑', '个文件'], commands: ['已运行', '条命令'],
      code: ['已运行', '段代码'], webSearch: ['已搜索', '次网页'], webFetch: ['已访问', '个网页'],
      subagents: ['已调用', '个子代理'], plan: ['已更新', '次计划'], questions: ['已提出', '个问题'],
      tools: ['已调用', '次工具'], context: ['已注入', '条上下文'],
    },
    running: {
      read: '正在读取文件', readImage: '正在读取图片', search: '正在搜索代码', write: '正在写入文件',
      edit: '正在编辑文件', commands: '正在运行命令', code: '正在运行代码', webSearch: '正在搜索网页',
      webFetch: '正在访问网页', subagents: '正在协调子代理', plan: '正在更新计划',
      questions: '等待你的操作', tools: '正在调用工具', context: '正在分析请求',
    },
    preparing: {
      read: '准备读取文件', readImage: '准备读取图片', search: '准备搜索代码', write: '准备写入文件',
      edit: '准备编辑文件', commands: '准备运行命令', code: '准备运行代码', webSearch: '准备搜索网页',
      webFetch: '准备访问网页', subagents: '准备协调子代理', plan: '准备更新计划',
      questions: '准备向你提问', tools: '准备调用工具', context: '准备分析请求',
    },
    thinking: '正在思考…',
    analyzed: '已完成分析',
    steps: (n) => `已完成 ${n} 步操作`,
    fallback: (n) => `已调用 ${n} 次工具`,
    sep: '，',
    etc: ' 等',
  },
  en: {
    closed: {
      read: ['Read', 'files'], readImage: ['Read', 'images'], search: ['Searched', 'times'],
      write: ['Wrote', 'files'], edit: ['Edited', 'files'], commands: ['Ran', 'commands'],
      code: ['Ran', 'code blocks'], webSearch: ['Searched web', 'times'], webFetch: ['Fetched', 'pages'],
      subagents: ['Ran', 'subagents'], plan: ['Updated plan', 'times'], questions: ['Asked', 'questions'],
      tools: ['Called', 'tools'], context: ['Injected', 'context items'],
    },
    running: {
      read: 'Reading files', readImage: 'Reading images', search: 'Searching code', write: 'Writing files',
      edit: 'Editing files', commands: 'Running command', code: 'Running code', webSearch: 'Searching the web',
      webFetch: 'Fetching page', subagents: 'Coordinating subagents', plan: 'Updating plan',
      questions: 'Waiting for your input', tools: 'Calling a tool', context: 'Analyzing request',
    },
    preparing: {
      read: 'Preparing to read', readImage: 'Preparing to read image', search: 'Preparing to search',
      write: 'Preparing to write', edit: 'Preparing to edit', commands: 'Preparing to run a command',
      code: 'Preparing to run code', webSearch: 'Preparing web search', webFetch: 'Preparing to fetch',
      subagents: 'Preparing subagents', plan: 'Preparing plan update', questions: 'Preparing a question',
      tools: 'Preparing a tool call', context: 'Preparing request analysis',
    },
    thinking: 'Thinking…',
    analyzed: 'Analysis complete',
    steps: (n) => `Completed ${n} steps`,
    fallback: (n) => `Called tools ${n} times`,
    sep: ', ',
    etc: '…',
  },
}

function phraseTable(lang) {
  return PHRASES[normalizeLang(lang)]
}

/** 单个类别的短语，例如「已运行 2 条命令」/「Ran 2 commands」。 */
export function categoryPhrase(kind, count, lang = 'zh') {
  const table = phraseTable(lang)
  const entry = table.closed[kind]
  if (!entry) return table.fallback(count)
  return `${entry[0]} ${count} ${entry[1]}`
}

/** 运行中的类别文案。 */
export function runningPhrase(kind, lang = 'zh') {
  const table = phraseTable(lang)
  return table.running[kind] ?? table.running.tools
}

/** 准备中的类别文案。 */
export function preparingPhrase(kind, lang = 'zh') {
  const table = phraseTable(lang)
  return table.preparing[kind] ?? table.preparing.tools
}

/**
 * 由分组摘要生成 Codex 风格行文案。
 * @param {{counts?: Array<{kind: string, count: number}>, running?: string, runningDetail?: string, preparing?: boolean}} summary
 * @param {boolean} closed
 * @param {{summaryStyle?: string}} [prefs]
 * @param {'zh'|'en'|string} [lang]
 * @returns {{label: string, kind: string, detail: string, live: boolean}}
 */
export function buildGroupLabel(summary, closed, prefs, lang = 'zh') {
  const s = summary && typeof summary === 'object' ? summary : {}
  const table = phraseTable(lang)
  const counts = Array.isArray(s.counts)
    ? s.counts.filter(c => c && typeof c.kind === 'string' && Number(c.count) > 0)
    : []
  const summaryStyle = prefs && prefs.summaryStyle === 'compact' ? 'compact' : 'counts'
  if (!closed) {
    if (s.running) {
      const label = s.preparing === true ? preparingPhrase(s.running, lang) : runningPhrase(s.running, lang)
      return { label, kind: s.running, detail: typeof s.runningDetail === 'string' ? s.runningDetail : '', live: true }
    }
    return { label: table.thinking, kind: 'thinking', detail: '', live: true }
  }
  const top = counts[0]
  if (!top) return { label: table.analyzed, kind: 'thinking', detail: '', live: false }
  if (summaryStyle === 'compact') {
    const total = counts.reduce((sum, item) => sum + Number(item.count || 0), 0)
    return { label: table.steps(total), kind: top.kind, detail: '', live: false }
  }
  let label = categoryPhrase(top.kind, top.count, lang)
  if (counts[1]) label += table.sep + categoryPhrase(counts[1].kind, counts[1].count, lang)
  if (counts.length > 2) label += table.etc
  return { label, kind: top.kind, detail: '', live: false }
}

// ---------------------------------------------------------------------------
// 工具调用摘要
// ---------------------------------------------------------------------------

/** 按工具名归类，与 DSH 原生的分组类别保持一致。 */
export function classifyTool(name) {
  const raw = typeof name === 'string' ? name : ''
  if (raw === 'read') return 'read'
  if (raw === 'read_image') return 'readImage'
  if (raw === 'grep' || raw === 'glob' || raw.endsWith('_inspect')) return 'search'
  if (raw === 'write') return 'write'
  if (raw === 'edit' || raw === 'apply_patch') return 'edit'
  if (['bash', 'pwsh', 'exec_command', 'write_stdin'].includes(raw) || raw.startsWith('terminal_')) return 'commands'
  if (raw === 'run_code' || raw === 'cua_run_code') return 'code'
  if (raw === 'web_search') return 'webSearch'
  if (raw === 'web_fetch') return 'webFetch'
  if (raw === 'subagent' || raw.startsWith('subagent_')) return 'subagents'
  if (['todo_write', 'create_goal', 'update_goal', 'get_goal'].includes(raw)) return 'plan'
  if (raw === 'ask_user_question' || raw === 'request_user_input') return 'questions'
  return 'tools'
}

const TOOL_LABELS = {
  zh: {
    read: '读取文件', readImage: '读取图片', search: '搜索代码', write: '写入文件', edit: '编辑文件',
    commands: '运行命令', code: '运行代码', webSearch: '搜索网页', webFetch: '访问网页',
    subagents: '协调子代理', plan: '更新计划', questions: '向你提问', tools: '调用工具',
  },
  en: {
    read: 'Read file', readImage: 'Read image', search: 'Search code', write: 'Write file', edit: 'Edit file',
    commands: 'Run command', code: 'Run code', webSearch: 'Web search', webFetch: 'Fetch page',
    subagents: 'Subagent', plan: 'Update plan', questions: 'Ask user', tools: 'Call tool',
  },
}

/** 工具行的动作名。 */
export function toolLabel(name, lang = 'zh') {
  const table = TOOL_LABELS[normalizeLang(lang)]
  return table[classifyTool(name)] ?? table.tools
}

const DETAIL_KEYS = [
  'description', 'title', 'objective', 'task', 'task_name', 'name', 'question',
  'command', 'cmd', 'query', 'queries', 'pattern', 'url', 'uri', 'file_path', 'path',
  'target', 'prompt', 'message',
]

function cleanDetail(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/\s+/g, ' ').trim()
}

function truncateText(text, max) {
  if (typeof text !== 'string') return ''
  if (text.length <= max) return text
  return `${text.slice(0, Math.max(1, max - 1))}…`
}

/**
 * 从工具调用参数中提取一行摘要。只读公开字段，不执行任何内容。
 * @param {any} root ToolCallBlock（准备中/运行中/已结算）
 * @param {number} [max=160]
 */
export function extractToolDetail(root, max = 160) {
  if (!root || typeof root !== 'object') return ''
  const args = root.args
  if (args && typeof args === 'object' && typeof args.text === 'function') {
    for (const key of DETAIL_KEYS) {
      try {
        const text = cleanDetail(args.text(key))
        if (text !== '') return truncateText(text, max)
      } catch { /* 参数仍在流入或格式不完整，跳过 */ }
    }
  }
  const raw = typeof root.argsRaw === 'string'
    ? root.argsRaw
    : (root.call && typeof root.call.argsRaw === 'string' ? root.call.argsRaw : '')
  if (raw) {
    try {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const key of DETAIL_KEYS) {
          const value = parsed[key]
          if (typeof value === 'string') {
            const text = cleanDetail(value)
            if (text !== '') return truncateText(text, max)
          }
          if (Array.isArray(value) && value.length > 0 && value.every(item => typeof item === 'string')) {
            const text = cleanDetail(value.join(', '))
            if (text !== '') return truncateText(text, max)
          }
        }
      }
    } catch { /* 不完整 JSON，保持空摘要 */ }
  }
  return ''
}

/** 工具状态：running / ok / error。 */
export function toolStatus(root) {
  if (!root || typeof root !== 'object') return 'running'
  if (root.phase === 'preparing' || root.phase === 'start') return 'running'
  if (root.kind === 'tool-result') return root.isError === true ? 'error' : 'ok'
  return 'running'
}

/** 提取工具输出纯文本（过长时截断）。 */
export function toolOutputText(root, max = 4000) {
  if (!root || typeof root !== 'object' || !Array.isArray(root.content)) return ''
  const parts = []
  for (const block of root.content) {
    if (block && block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
  }
  const text = parts.join('\n').trim()
  if (text.length <= max) return text
  return `${text.slice(0, Math.max(1, max - 1))}…`
}

/** 工具调用耗时（毫秒），未知时返回 null。 */
export function toolDurationMs(root) {
  if (!root || typeof root !== 'object') return null
  const start = typeof root.callTime === 'number' ? root.callTime : null
  const end = typeof root.time === 'number' ? root.time : null
  if (start === null || end === null) return null
  return Math.max(0, end - start)
}

// ---------------------------------------------------------------------------
// 会话内容辅助
// ---------------------------------------------------------------------------

/** 把 ContentBlock[]（用户消息等）里的文本块拼成纯文本。 */
export function contentText(content) {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  const parts = []
  for (const block of content) {
    if (block && block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
  }
  return parts.join('\n').trim()
}

/** 提取 Assistant 文本块（跳过推理、工具调用协议块）。 */
export function answerText(blocks) {
  if (!Array.isArray(blocks)) return ''
  const parts = []
  for (const block of blocks) {
    if (block && block.kind === 'text' && typeof block.text === 'string' && block.text.trim() !== '') {
      parts.push(block.text.trim())
    }
  }
  return parts.join('\n\n')
}

/** 提取 Assistant 的推理文本块。 */
export function reasoningTexts(blocks) {
  if (!Array.isArray(blocks)) return []
  const out = []
  for (const block of blocks) {
    if (block && block.kind === 'reasoning' && typeof block.text === 'string' && block.text.trim() !== '') {
      out.push(block.text.trim())
    }
  }
  return out
}

/**
 * 把 question-reply 节点的结构化数据整理成问答对。
 * @returns {{header: string, question: string, answer: string}[]}
 */
export function formatQuestionReply(data, lang = 'zh') {
  const en = normalizeLang(lang) === 'en'
  const questions = data && Array.isArray(data.questions) ? data.questions : []
  const answers = data && Array.isArray(data.answers) ? data.answers : []
  const byId = new Map()
  for (const answer of answers) {
    if (answer && typeof answer.id === 'string') byId.set(answer.id, answer)
  }
  if (questions.length === 0) {
    const text = data && typeof data.text === 'string' ? data.text.trim() : ''
    return text === '' ? [] : [{ header: '', question: '', answer: text }]
  }
  return questions.map((question) => {
    const q = question && typeof question === 'object' ? question : {}
    const answer = byId.get(q.id)
    const selected = answer && Array.isArray(answer.selected)
      ? answer.selected.filter(value => typeof value === 'string' && value !== '')
      : []
    const custom = answer && typeof answer.custom === 'string' && answer.custom.trim() !== '' ? [answer.custom.trim()] : []
    const values = [...selected, ...custom]
    return {
      header: typeof q.header === 'string' && q.header !== q.question ? q.header : '',
      question: typeof q.question === 'string' ? q.question : '',
      answer: values.length > 0 ? values.join(en ? ', ' : '、') : (en ? 'Skipped' : '已跳过'),
    }
  })
}

/** 提取 Assistant 的图片附件引用。 */
export function imageAttachments(blocks) {
  if (!Array.isArray(blocks)) return []
  const out = []
  for (const block of blocks) {
    if (block && block.kind === 'image' && block.attachment) out.push(block.attachment)
  }
  return out
}

/** 简单 Markdown 转纯文本（复制回答时使用；保留段落换行）。 */
export function markdownToPlain(markdown) {
  if (typeof markdown !== 'string') return ''
  let text = markdown
  text = text.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code) => code.replace(/\n$/, ''))
  text = text.replace(/`([^`\n]+)`/g, '$1')
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => (label && label !== url ? `${label} (${url})` : label || url))
  text = text.replace(/^#{1,6}\s+/gm, '')
  text = text.replace(/^\s{0,3}>\s?/gm, '')
  text = text.replace(/(\*\*|__)(.*?)\1/g, '$2')
  text = text.replace(/(?<![\w*])\*(?!\s)([^*\n]+)\*(?![\w*])/g, '$1')
  text = text.replace(/^\s*[-*+]\s+/gm, '• ')
  return text.trim()
}

/** 判断字符串是否像一个工作区相对/绝对文件路径（用于行内文件名链接）。 */
export function looksLikeFilePath(value) {
  if (typeof value !== 'string') return false
  const text = value.trim()
  if (text === '' || text.length > 240 || /\s/.test(text)) return false
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) return false
  const hasSeparator = /[\\/]/.test(text)
  const hasExtension = /\.[A-Za-z0-9]{1,12}$/.test(text)
  if (!hasSeparator && !hasExtension) return false
  if (/^[a-z][a-z0-9+.-]*:/i.test(text) && !/^[A-Za-z]:[\\/]/.test(text)) return false
  return true
}

// ---------------------------------------------------------------------------
// 文件地址（与 @deepseek-ai/dsh-util-workspace-path 的会话地址语法一致）
// ---------------------------------------------------------------------------

const FILE_ADDRESS_PREFIX = 'dsh-resource://file/'

function encodeSegment(segment) {
  return encodeURIComponent(segment).replace(/%3A/gi, ':')
}

function encodePath(path) {
  return path.split('/').map(encodeSegment).join('/')
}

/** 判断路径是否已是绝对路径（Windows 盘符 / UNC / POSIX 根）。 */
export function isAbsolutePath(path) {
  if (typeof path !== 'string' || path === '') return false
  return /^[A-Za-z]:[\\/]/.test(path) || /^[\\/]/.test(path)
}

/** 按会话工作目录解析相对路径。 */
export function resolveWorkspacePath(cwd, path) {
  if (isAbsolutePath(path)) return path
  if (typeof cwd !== 'string' || cwd === '') return path
  const windows = /^[A-Za-z]:[\\/]/.test(cwd) || cwd.includes('\\')
  const separator = windows ? '\\' : '/'
  const base = cwd.replace(/[/\\]+$/, '')
  const relative = String(path).replace(/^(?:\.?[/\\])+/, '')
  return `${base}${separator}${relative}`
}

/** 生成 `dsh-resource://file/session/<sessionId>/<path>` 地址，供右侧边栏打开文件。 */
export function sessionFileAddress(sessionId, path) {
  const normalized = String(path).replace(/\\/g, '/').replace(/^(?:\.\/)+/, '')
  return `${FILE_ADDRESS_PREFIX}session/${encodeSegment(String(sessionId))}/${encodePath(normalized)}`
}

/** 文件名扩展名（Codex 风格文件名角标）。 */
export function fileExtLabel(value) {
  const match = /\.([A-Za-z0-9]{1,8})$/.exec(typeof value === 'string' ? value : '')
  return match ? match[1].toLowerCase() : ''
}

// ---------------------------------------------------------------------------
// 刻度轨交互辅助（纯逻辑，可在 Node 中测试）
// ---------------------------------------------------------------------------

/** 将悬停比例夹取到 [0, 1]。 */
export function clampRatio(ratio) {
  const value = typeof ratio === 'number' && Number.isFinite(ratio) ? ratio : 0
  return Math.min(1, Math.max(0, value))
}

/**
 * 磁吸：当指针比例靠近某个主刻度（如用户消息 / 新的一轮）时对齐到它。
 * @param {{ratio: number, major?: boolean}[]} anchors
 * @param {number} ratio
 * @param {number} [threshold=0.022]
 * @returns {{ratio: number, anchor: object | null}}
 */
export function snapRailRatio(anchors, ratio, threshold = 0.022) {
  const raw = clampRatio(ratio)
  if (!Array.isArray(anchors) || anchors.length === 0) return { ratio: raw, anchor: null }
  let best = null
  let bestDist = Infinity
  for (const anchor of anchors) {
    if (!anchor || anchor.major !== true || typeof anchor.ratio !== 'number' || !Number.isFinite(anchor.ratio)) continue
    const dist = Math.abs(clampRatio(anchor.ratio) - raw)
    if (dist < bestDist) {
      bestDist = dist
      best = anchor
    }
  }
  if (best !== null && bestDist <= threshold) return { ratio: clampRatio(best.ratio), anchor: best }
  return { ratio: raw, anchor: null }
}

/**
 * 在刻度轨悬停位置挑选要预览的行：取目标内容纵坐标之前（含）最近的一行；
 * 若目标在所有行之前，则取最靠前的一行。
 * @param {{top: number}[]} rows
 * @param {number} targetY 内容坐标系中的纵坐标
 */
export function pickRailPreview(rows, targetY) {
  if (!Array.isArray(rows) || rows.length === 0) return null
  const y = typeof targetY === 'number' && Number.isFinite(targetY) ? targetY : 0
  let chosen = null
  let first = null
  for (const row of rows) {
    if (!row || typeof row.top !== 'number' || !Number.isFinite(row.top)) continue
    if (first === null || row.top < first.top) first = row
    if (row.top <= y && (chosen === null || row.top >= chosen.top)) chosen = row
  }
  return chosen ?? first
}

/** 刻度轨提示中的百分比文本。 */
export function formatRailPercent(ratio) {
  return `${Math.round(clampRatio(ratio) * 100)}%`
}

/**
 * 提取适合放进刻度轨预览卡片的 Markdown 摘录：
 * 去掉代码块、图片等大块内容，限制长度（尽量在换行处截断），保留标题、列表、强调等轻量结构。
 */
export function railMarkdownExcerpt(markdown, max = 1200) {
  let text = typeof markdown === 'string' ? markdown : ''
  if (!text) return ''
  const limit = typeof max === 'number' && Number.isFinite(max) && max > 80 ? Math.floor(max) : 1200
  if (text.length > limit * 2) text = text.slice(0, limit * 2)
  text = text
    .replace(/\r\n?/g, '\n')
    .replace(/```[\s\S]*?(?:```|$)/g, '\n')
    .replace(/~~~[\s\S]*?(?:~~~|$)/g, '\n')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  if (text.length > limit) {
    const cut = text.slice(0, limit)
    const breakAt = cut.lastIndexOf('\n')
    const clipped = breakAt > limit * 0.55 ? cut.slice(0, breakAt) : cut
    text = `${clipped.trimEnd()}…`
  }
  return text
}

/**
 * 多个轮次挤在最后一屏时，它们的可滚动目标都会落在 maxScroll（刻度比例 1），
 * 会让主刻度重叠。保留每个比例上最后一个（最新的）轮次作为主刻度，避免刻度堆叠、悬停时命中旧轮次。
 * @template {{major?: boolean, ratio: number}} T
 * @param {T[]} anchors
 * @returns {T[]}
 */
export function dedupeRailMajors(anchors) {
  if (!Array.isArray(anchors)) return anchors
  const seen = new Set()
  for (let i = anchors.length - 1; i >= 0; i -= 1) {
    const anchor = anchors[i]
    if (!anchor || anchor.major !== true) continue
    if (seen.has(anchor.ratio)) anchor.major = false
    else seen.add(anchor.ratio)
  }
  return anchors
}

/**
 * 根据悬停到的行推导 Codex 风格预览卡片的内容：
 * 标题取该轮用户提问，副标题与正文取该轮回答（优先当前行及其后的回答，否则取本轮最后一个回答）。
 * @returns {{turn: number, prompt: string, lead: string, markdown: string, row: object, answer: object | null} | null}
 */
export function pickRailCard(anchors, row) {
  if (!row || typeof row !== 'object') return null
  const list = Array.isArray(anchors) ? anchors : []
  const turn = typeof row.turn === 'number' && row.turn > 0 ? row.turn : 0
  if (turn === 0) {
    return { turn: 0, prompt: row.title || '', lead: row.text || '', markdown: row.md || '', row, answer: null }
  }
  const inTurn = list.filter(item => item && item.turn === turn)
  const promptRow = inTurn.find(item => item.isPrompt === true || (item.kind === 'user' && item.major === true)) || null
  const answers = inTurn.filter(item => item.kind === 'answer')
  let answer = null
  if (row.kind === 'answer') answer = row
  else answer = answers.find(item => item.top >= row.top) || answers[answers.length - 1] || null
  const prompt = promptRow ? (promptRow.text || promptRow.title || '') : (row.title || '')
  return {
    turn,
    prompt,
    lead: answer ? (answer.text || '') : (row.text || ''),
    markdown: answer ? (answer.md || '') : (row.md || ''),
    row,
    answer,
  }
}

/** 比较两组刻度轨锚点是否等价（避免滚动时无意义的 React 状态更新）。 */
export function sameRailAnchors(left, right) {
  if (left === right) return true
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false
  for (let i = 0; i < left.length; i += 1) {
    const a = left[i]
    const b = right[i]
    if (a === b) continue
    if (!a || !b) return false
    if (a.kind !== b.kind || a.major !== b.major || a.turn !== b.turn || a.top !== b.top || a.ratio !== b.ratio
      || a.title !== b.title || a.text !== b.text || a.md !== b.md || a.key !== b.key
      || (a.isPrompt === true) !== (b.isPrompt === true)) return false
  }
  return true
}
