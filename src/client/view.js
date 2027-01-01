/**
 * Codex 流式输出视图（注册在 conversation.view 的 codex 条目）。
 * 数据全部来自宿主公开的会话标准钩子：useChat / useConversation / useSession / useProjection。
 */
import * as React from 'react'
import { createPortal } from 'react-dom'
import { MarkdownDelegateProvider, MarkdownText } from '@deepseek-ai/dsh-client-ui-primitives'
import { Icon, activityIconName } from './icons.js'
import {
  answerText,
  buildGroupLabel,
  clampRatio,
  classifyTool,
  contentText,
  dedupeRailMajors,
  extractToolDetail,
  formatClock,
  formatDuration,
  formatQuestionReply,
  formatRailPercent,
  formatTurnDuration,
  imageAttachments,
  looksLikeFilePath,
  markdownToPlain,
  normalizeLang,
  pickRailCard,
  pickRailPreview,
  railMarkdownExcerpt,
  reasoningTexts,
  sameRailAnchors,
  snapRailRatio,
  toolDurationMs,
  toolLabel,
  toolOutputText,
  toolStatus,
  turnDurationMs,
} from './logic.js'
import { detectLang, makeT } from './strings.js'

const h = React.createElement
const {
  memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore,
} = React

const NOOP = () => {}
const EMPTY_ARRAY = Object.freeze([])

function useObservable(source) {
  const subscribe = useCallback((cb) => {
    if (!source || typeof source.subscribe !== 'function') return NOOP
    return source.subscribe(cb)
  }, [source])
  const getSnapshot = useCallback(() => {
    if (!source || typeof source.getSnapshot !== 'function') return undefined
    return source.getSnapshot()
  }, [source])
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

function useChatNode(nodesStore, key) {
  const source = useMemo(
    () => (nodesStore && typeof nodesStore.source === 'function' ? nodesStore.source(key) : undefined),
    [nodesStore, key],
  )
  return useObservable(source)
}

function useChatGroup(groupedView, key) {
  const source = useMemo(
    () => (groupedView && typeof groupedView.groupSource === 'function' ? groupedView.groupSource(key) : undefined),
    [groupedView, key],
  )
  return useObservable(source)
}

function truncate(text, max) {
  const value = typeof text === 'string' ? text : ''
  if (value.length <= max) return value
  return `${value.slice(0, Math.max(1, max - 1))}…`
}

function firstLine(text, max = 96) {
  const line = String(text || '').split(/\r?\n/).map(part => part.trim()).find(part => part !== '') || ''
  return truncate(line, max)
}

/** 把文本压成一行短预览（供刻度轨悬停提示使用）。 */
function previewSnippet(input, max = 92) {
  let text = typeof input === 'string' ? input : ''
  text = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`\n]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length > max) text = `${text.slice(0, max - 1)}…`
  return text
}

function makeMarkdownLabels(lang) {
  return normalizeLang(lang) === 'en'
    ? { code: { copyLabel: 'Copy', copiedLabel: 'Copied' }, footnotes: 'Footnotes' }
    : { code: { copyLabel: '复制', copiedLabel: '已复制' }, footnotes: '脚注' }
}

async function copyToClipboard(text) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch { /* 降级到 execCommand */ }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = typeof document.execCommand === 'function' ? document.execCommand('copy') : false
    area.remove()
    return ok !== false
  } catch {
    return false
  }
}

// ---------------------------------------------------------------------------
// 平滑/打字机流式文本
// ---------------------------------------------------------------------------

/**
 * 返回当前应显示的文本。仅在 streaming 时做渐进展示； settled 后总是全文。
 * @param {string} text 完整累计文本
 * @param {boolean} streaming 是否仍在流式输出
 * @param {'instant'|'smooth'|'typewriter'} mode 模式
 * @param {number} cps 打字机速度（字符/秒）
 */
export function useSmoothText(text, streaming, mode, cps) {
  const source = typeof text === 'string' ? text : ''
  const target = source.length
  const animated = streaming && mode !== 'instant' && target <= 20000
  const [length, setLength] = useState(target)
  const lengthRef = useRef(target)

  // 渲染期间同步基本状态：文本被替换变短时立即对齐
  if (!animated && lengthRef.current !== target) {
    lengthRef.current = target
    if (length !== target) setLength(target)
  } else if (animated && lengthRef.current > target) {
    lengthRef.current = target
    setLength(target)
  }

  useEffect(() => {
    if (!animated) return undefined
    const current = lengthRef.current
    if (current >= target) return undefined
    if (target - current > 6000) {
      lengthRef.current = target
      setLength(target)
      return undefined
    }
    let raf = 0
    let stopped = false
    let last = typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now()
    const tick = (now) => {
      if (stopped) return
      const dt = Math.max(1, Math.min(120, now - last))
      last = now
      const cur = lengthRef.current
      if (cur >= target) return
      let next
      if (mode === 'typewriter') {
        const speed = Math.max(5, Number(cps) || 60)
        next = Math.min(target, cur + Math.max(1, Math.round((speed * dt) / 1000)))
      } else {
        const remain = target - cur
        const factor = Math.min(0.42, dt / 75)
        next = Math.min(target, cur + Math.max(1, Math.ceil(remain * factor)))
      }
      lengthRef.current = next
      setLength(next)
      if (next < target) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      stopped = true
      if (raf) cancelAnimationFrame(raf)
    }
  }, [animated, target, mode, cps])

  if (!animated) return source
  const shown = Math.min(length, target)
  return source.slice(0, shown)
}

// ---------------------------------------------------------------------------
// 图片
// ---------------------------------------------------------------------------

function AttachmentImage({ attachment, loadImage, alt, title, t }) {
  const [src, setSrc] = useState(null)
  const [failed, setFailed] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const id = attachment && (attachment.id || attachment.path || attachment.name) || ''
  useEffect(() => {
    let alive = true
    setFailed(false)
    if (!attachment || typeof loadImage !== 'function') {
      setFailed(true)
      return () => { alive = false }
    }
    Promise.resolve()
      .then(() => loadImage(attachment))
      .then((url) => { if (alive) { if (url) setSrc(url); else setFailed(true) } })
      .catch(() => { if (alive) setFailed(true) })
    return () => { alive = false }
  }, [id, loadImage])
  if (failed) return h('span', { className: 'dsx-attach-ph', title: title || '' }, h(Icon, { name: 'image', size: 13 }), t('view.imageFailed'))
  if (!src) return h('span', { className: 'dsx-attach-ph' }, h(Icon, { name: 'image', size: 13 }), t('view.imageLoading'))
  const label = alt || t('view.imageAlt')
  return h(
    React.Fragment,
    null,
    h(
      'button',
      {
        type: 'button',
        className: 'dsx-image-button',
        title: title || t('view.imageOpen'),
        'aria-label': t('view.imageOpen'),
        'aria-expanded': expanded,
        onClick: () => setExpanded(true),
      },
      h('img', { className: 'dsx-attach-img', src, alt: label, loading: 'lazy' }),
    ),
    expanded
      ? h(
        'div',
        { className: 'dsx-image-lightbox', role: 'dialog', 'aria-modal': 'true', 'aria-label': label, onClick: () => setExpanded(false) },
        h('button', { type: 'button', className: 'dsx-image-close', 'aria-label': t('view.imageClose'), onClick: event => { event.stopPropagation(); setExpanded(false) } }, '×'),
        h('img', { className: 'dsx-image-large', src, alt: label, onClick: event => event.stopPropagation() }),
      )
      : null,
  )
}

// ---------------------------------------------------------------------------
// 正文 Markdown（宿主 MarkdownText：支持 GFM / KaTeX / 代码高亮 / 增量解析）
// ---------------------------------------------------------------------------

const StreamingMarkdown = memo(function StreamingMarkdown({ text, streaming, mode, cps, labels, fileMentions }) {
  const shown = useSmoothText(text, streaming, mode, cps)
  return h(
    'div',
    { className: 'dsx-md' },
    h(MarkdownText, { text: shown, streaming: streaming === true, labels, fileMentions }),
  )
})

// ---------------------------------------------------------------------------
// 步骤内成员：思考、工具
// ---------------------------------------------------------------------------

const ReasoningMember = memo(function ReasoningMember({ text, streaming, lang, t }) {
  const [open, setOpen] = useState(false)
  const bodyRef = useRef(null)
  useEffect(() => {
    if (open && streaming && bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [open, streaming, text])
  const preview = firstLine(text, 110)
  return h(
    'div',
    { className: 'dsx-reason' },
    h(
      'button',
      {
        type: 'button',
        className: 'dsx-reason-head',
        'aria-expanded': open,
        title: open ? t('view.reasoningCollapse') : t('view.reasoningExpand'),
        onClick: () => setOpen(value => !value),
      },
      h(Icon, { name: 'think', size: 13 }),
      h('span', { className: 'dsx-reason-title' }, t('view.reasoning')),
      !open && preview ? h('span', { className: 'dsx-reason-preview' }, preview) : null,
    ),
    open
      ? h('div', { className: 'dsx-reason-body', ref: bodyRef }, text)
      : null,
  )
})

const ToolRow = memo(function ToolRow({ root, lang, t }) {
  const [open, setOpen] = useState(false)
  if (!root || typeof root !== 'object') return null
  const name = root.name || (root.call && root.call.name) || 'tool'
  const kind = classifyTool(name)
  const label = toolLabel(name, lang)
  const detail = extractToolDetail(root)
  const status = toolStatus(root)
  const output = toolOutputText(root)
  const duration = toolDurationMs(root)
  const expandable = output !== '' || status === 'error'
  return h(
    'div',
    { className: 'dsx-tool' },
    h(
      'button',
      {
        type: 'button',
        className: 'dsx-tool-head',
        'aria-expanded': expandable ? open : undefined,
        disabled: !expandable,
        onClick: expandable ? () => setOpen(value => !value) : undefined,
        title: detail || name,
      },
      h('span', { className: 'dsx-tool-icon' }, h(Icon, { name: activityIconName(kind), size: 13 })),
      h('span', { className: 'dsx-tool-name' }, label),
      detail ? h('span', { className: 'dsx-tool-detail' }, detail) : null,
      status === 'running'
        ? h('span', { className: 'dsx-tool-status', 'data-status': 'running' }, h('span', { className: 'dsx-spinner' }))
        : status === 'error'
          ? h('span', { className: 'dsx-tool-status', 'data-status': 'error' }, h(Icon, { name: 'warning', size: 12 }), t('view.toolFailed'))
          : null,
    ),
    open
      ? h('pre', { className: 'dsx-tool-output' }, output || (duration !== null ? `${t('view.toolRunning')} · ${formatDuration(duration, lang)}` : t('view.toolNoOutput')))
      : null,
  )
})

// ---------------------------------------------------------------------------
// 过程分组（步骤摘要行）
// ---------------------------------------------------------------------------

const GroupRow = memo(function GroupRow({
  groupKey, groupedView, nodesStore, lang, t, prefs, collapsedTurns, fileMentions, openFile, loadImage, copyText,
}) {
  const group = useChatGroup(groupedView, groupKey)
  const [open, setOpen] = useState(prefs.defaultExpandGroups === true)
  const bodyId = useId()
  if (!group || !group.data) return null
  const data = group.data
  if (collapsedTurns && collapsedTurns.has(data.turn)) return null
  const info = buildGroupLabel(data.summary, data.closed === true, prefs, lang)
  const live = data.closed !== true
  const members = Array.isArray(group.members) ? group.members : EMPTY_ARRAY
  return h(
    'div',
    {
      className: 'dsx-row dsx-step',
      'data-open': open ? 'true' : 'false',
      'data-live': live ? 'true' : 'false',
      'data-group-key': groupKey,
      'data-rail-kind': 'step',
      'data-preview-title': t('rail.step'),
      'data-preview-text': previewSnippet(info.detail ? `${info.label} · ${info.detail}` : info.label),
    },
    h(
      'button',
      {
        type: 'button',
        className: 'dsx-step-head',
        'aria-expanded': open,
        'aria-controls': bodyId,
        title: open ? t('view.stepCollapse') : t('view.stepExpand'),
        onClick: () => setOpen(value => !value),
      },
      h('span', { className: 'dsx-step-icon' }, h(Icon, { name: activityIconName(info.kind), size: 15 })),
      h('span', { className: 'dsx-step-label' }, info.label),
      info.detail ? h('span', { className: 'dsx-step-detail' }, truncate(info.detail, 72)) : null,
      h('span', { className: 'dsx-step-chev' }, h(Icon, { name: 'chevronRight', size: 13 })),
    ),
    open
      ? h(
        'div',
        { className: 'dsx-step-body', id: bodyId },
        members.map(member => h(GroupMember, {
          key: `${member.key}:${member.groupPart || ''}`,
          member, nodesStore, lang, t, prefs, fileMentions, openFile, loadImage, copyText,
        })),
      )
      : null,
  )
})

const GroupMember = memo(function GroupMember({ member, nodesStore, lang, t, prefs, fileMentions, openFile, loadImage, copyText }) {
  const node = useChatNode(nodesStore, member.key)
  if (!node || node.visibility === 'hidden') return null
  if (node.kind === 'assistant-step') {
    const texts = reasoningTexts(node.data && node.data.blocks)
    const streaming = node.data && node.data.status === 'running'
    if (prefs.reasoning === 'hidden') return null
    if (texts.length === 0) return null
    return h(React.Fragment, null, texts.map((text, index) => h(ReasoningMember, {
      key: index, text, streaming: streaming && index === texts.length - 1, lang, t,
    })))
  }
  if (node.kind === 'tool-call') {
    return h(ToolRow, { root: node.data && node.data.root, lang, t })
  }
  if (node.kind === 'context') {
    return h(ContextNote, { node, t })
  }
  if (node.kind === 'command') {
    return h(CommandNote, { node, t })
  }
  return h(GenericMember, { node, t })
})

const GenericMember = memo(function GenericMember({ node, t }) {
  const label = node.kind === 'unknown' ? t('view.unknown', { kind: node.data && node.data.type || 'unknown' }) : t('view.unknown', { kind: node.kind })
  return h('div', { className: 'dsx-note-static' }, h(Icon, { name: 'layers', size: 13 }), h('span', null, label))
})

// ---------------------------------------------------------------------------
// 轻提示行：上下文、触发通知、命令等
// ---------------------------------------------------------------------------

const ContextNote = memo(function ContextNote({ node, t }) {
  const [open, setOpen] = useState(false)
  const data = node.data || {}
  const text = contentText(data.content)
  const producer = data.producer && typeof data.producer.label === 'string' ? data.producer.label : ''
  const label = t('view.contextInjected') + (producer ? ` · ${producer}` : '')
  const clock = formatClock(node.data && node.data.time)
  if (!text) {
    return h('div', { className: 'dsx-note' }, h('div', { className: 'dsx-note-static' }, h(Icon, { name: 'context', size: 13 }), h('span', null, label), clock ? h('span', { className: 'dsx-note-time' }, clock) : null))
  }
  return h(
    'div',
    { className: 'dsx-note' },
    h(
      'button',
      { type: 'button', className: 'dsx-note-head', 'aria-expanded': open, title: t('view.contextExpand'), onClick: () => setOpen(v => !v) },
      h(Icon, { name: 'context', size: 13 }),
      h('span', { className: 'dsx-note-label' }, label),
      clock ? h('span', { className: 'dsx-note-time' }, clock) : null,
    ),
    open ? h('div', { className: 'dsx-note-body' }, truncate(text, 4000)) : null,
  )
})

function triggerLabel(source, t) {
  const src = source && typeof source === 'object' ? source : {}
  switch (src.kind) {
    case 'schedule': return t('view.triggerSchedule')
    case 'tool-jobs': return t('view.triggerJobs')
    case 'cordis-host-runner': return t('view.triggerPlugin')
    case 'subagent-settled': return t('view.triggerSubagent')
    case 'team-message': return t('view.triggerTeam')
    case 'agent-message': return t('view.triggerSubagent')
    case 'webhook': return t('view.triggerWebhook')
    case 'goal': return t('view.triggerDefault')
    case 'retry': return t('view.triggerDefault')
    default: return t('view.triggerDefault')
  }
}

const TriggerNote = memo(function TriggerNote({ node, t }) {
  const [open, setOpen] = useState(false)
  const data = node.data || {}
  const text = contentText(data.content)
  const label = triggerLabel(data.source, t)
  const clock = formatClock(data.time)
  const compact = data.source && data.source.kind === 'retry' && text === ''
  if (compact || !text) {
    return h('div', { className: 'dsx-note' }, h('div', { className: 'dsx-note-static' }, h(Icon, { name: 'clock', size: 13 }), h('span', null, label), clock ? h('span', { className: 'dsx-note-time' }, clock) : null))
  }
  return h(
    'div',
    { className: 'dsx-note' },
    h(
      'button',
      { type: 'button', className: 'dsx-note-head', 'aria-expanded': open, onClick: () => setOpen(v => !v) },
      h(Icon, { name: 'clock', size: 13 }),
      h('span', { className: 'dsx-note-label' }, label),
      clock ? h('span', { className: 'dsx-note-time' }, clock) : null,
    ),
    open ? h('div', { className: 'dsx-note-body' }, truncate(text, 4000)) : null,
  )
})

const CommandNote = memo(function CommandNote({ node, t }) {
  const data = node.data || {}
  const command = data.command || data
  const name = command.name ? `/${command.name}` : t('view.command')
  const args = typeof command.args === 'string' ? command.args.trim() : ''
  const outcome = command.outcome
  const failed = outcome && outcome.kind === 'error'
  const text = outcome && typeof outcome.text === 'string' ? outcome.text.trim() : ''
  const [open, setOpen] = useState(false)
  const title = `${name}${args ? ` ${args}` : ''}`
  return h(
    'div',
    { className: 'dsx-note' },
    h(
      'button',
      { type: 'button', className: 'dsx-note-head', 'aria-expanded': text ? open : undefined, disabled: !text, onClick: text ? () => setOpen(v => !v) : undefined },
      h(Icon, { name: failed ? 'warning' : 'terminal', size: 13 }),
      h('span', { className: 'dsx-note-label' }, truncate(title, 140)),
      h('span', { className: 'dsx-note-time' }, failed ? t('view.commandFailed') : outcome ? '' : t('view.commandRunning')),
    ),
    open && text ? h('div', { className: 'dsx-note-body' }, truncate(text, 4000)) : null,
  )
})

const CompactionDivider = memo(function CompactionDivider({ node, t }) {
  const data = node.data || {}
  const count = typeof data.shadowedItemCount === 'number' ? data.shadowedItemCount : null
  const label = count !== null ? `${t('view.compaction')} · ${t('view.compactionCount', { n: count })}` : t('view.compaction')
  return h('div', { className: 'dsx-divider', role: 'separator' }, label)
})

const SystemPromptNote = memo(function SystemPromptNote({ node, t }) {
  const [open, setOpen] = useState(false)
  const text = node.data && typeof node.data.text === 'string' ? node.data.text : ''
  return h(
    'div',
    { className: 'dsx-note' },
    h(
      'button',
      { type: 'button', className: 'dsx-note-head', 'aria-expanded': open, onClick: () => setOpen(v => !v) },
      h(Icon, { name: 'layers', size: 13 }),
      h('span', { className: 'dsx-note-label' }, t('view.systemPrompt')),
    ),
    open && text ? h('div', { className: 'dsx-note-body' }, truncate(text, 6000)) : null,
  )
})

// ---------------------------------------------------------------------------
// 行组件：用户、助手回答、用时、尾部
// ---------------------------------------------------------------------------

const UserRow = memo(function UserRow({ node, t, loadImage, steering, pending }) {
  const data = node || {}
  const content = Array.isArray(data.content) ? data.content : []
  const text = contentText(content)
  const images = content.filter(block => block && block.type === 'image' && block.attachment)
  const files = content.filter(block => block && block.type === 'file' && block.attachment)
  if (text === '' && images.length === 0 && files.length === 0) return null
  return h(
    'div',
    {
      className: 'dsx-row dsx-row-user',
      'data-rail-kind': 'user',
      'data-rail-major': steering || pending ? undefined : 'true',
      'data-preview-title': steering ? t('view.steering') : t('rail.user'),
      'data-preview-text': previewSnippet(text || t('rail.user')),
    },
    steering ? h('div', { className: 'dsx-user-meta' }, h('span', { className: 'dsx-steer-dot' }), t('view.steering')) : null,
    h(
      'div',
      { className: 'dsx-user-bubble', 'data-pending': pending ? 'true' : undefined },
      text ? h('div', null, text) : null,
      images.length > 0
        ? h('div', { className: 'dsx-bubble-images' }, images.map((block, index) => h(AttachmentImage, {
          key: (block.attachment && block.attachment.id) || index,
          attachment: block.attachment, loadImage, t,
        })))
        : null,
      files.length > 0
        ? h('div', { className: 'dsx-attachments' }, files.map((block, index) => h('span', { key: index, className: 'dsx-file-chip' }, h(Icon, { name: 'file', size: 12 }), (block.attachment && (block.attachment.name || block.attachment.fileName)) || t('view.fileChip'))))
        : null,
    ),
  )
})

const AssistantRow = memo(function AssistantRow({ node, groupPart, lang, t, prefs, labels, fileMentions, loadImage }) {
  const data = node.data || {}
  const blocks = Array.isArray(data.blocks) ? data.blocks : EMPTY_ARRAY
  const streaming = data.status === 'running'
  const interrupted = data.status === 'interrupted'
  if (groupPart === 'reasoning') {
    const texts = reasoningTexts(blocks)
    if (prefs.reasoning === 'hidden' || texts.length === 0) return null
    return h('div', { className: 'dsx-row dsx-answer' }, texts.map((text, index) => h(ReasoningMember, {
      key: index, text, streaming: streaming && index === texts.length - 1, lang, t,
    })))
  }
  const texts = []
  for (const block of blocks) {
    if (block && block.kind === 'text' && typeof block.text === 'string' && block.text.trim() !== '') texts.push(block.text)
  }
  const images = imageAttachments(blocks)
  if (texts.length === 0 && images.length === 0) return null
  const markdown = texts.length > 0 ? railMarkdownExcerpt(texts.join('\n\n')) : ''
  return h(
    'div',
    {
      className: 'dsx-row dsx-answer',
      'data-rail-kind': 'answer',
      'data-preview-title': t('rail.answer'),
      'data-preview-text': previewSnippet(texts.join(' ') || t('rail.answer')),
      'data-preview-md': markdown || undefined,
      'data-streaming': streaming && texts.length > 0 ? 'true' : undefined,
      'data-interrupted': interrupted ? 'true' : undefined,
      'data-interrupted-label': interrupted ? t('view.interrupted') : undefined,
    },
    texts.map((text, index) => h(StreamingMarkdown, {
      key: index,
      text,
      streaming: streaming && index === texts.length - 1,
      mode: prefs.streamMode,
      cps: prefs.typewriterCps,
      labels,
      fileMentions,
    })),
    images.length > 0
      ? h('div', { className: 'dsx-answer-images' }, images.map((attachment, index) => h(AttachmentImage, {
        key: (attachment && attachment.id) || index, attachment, loadImage, t,
      })))
      : null,
  )
})

const TurnProcessRow = memo(function TurnProcessRow({ node, lang, t, collapsed, onToggle, show }) {
  if (show === false) return null
  const location = node && node.location
  const turn = location && (location.kind === 'turn' || location.kind === 'step') ? location.turn : undefined
  if (!turn || turn.status !== 'closed') return null
  let label = ''
  const ms = turnDurationMs(turn)
  if (ms !== null) label = formatTurnDuration(ms, lang)
  else {
    const reason = turn.end && turn.end.data && turn.end.data.reason && turn.end.data.reason.kind
    if (reason === 'aborted' || reason === 'interrupted') label = t('view.interrupted')
    else if (reason === 'error') label = t('view.errorDefault')
    else return null
  }
  const toolCalls = node.data && typeof node.data.toolCallCount === 'number' ? node.data.toolCallCount : 0
  const title = toolCalls > 0 ? `${label}${t('view.turnSuffix', { n: toolCalls })}` : label
  return h(
    'div',
    {
      className: 'dsx-row dsx-turn-meta-row',
      'data-rail-kind': 'meta',
      'data-preview-title': t('rail.turn'),
      'data-preview-text': previewSnippet(title),
    },
    h(
      'button',
      {
        type: 'button',
        className: 'dsx-turn-meta',
        'data-collapsed': collapsed ? 'true' : 'false',
        'aria-expanded': !collapsed,
        title: `${title} · ${collapsed ? t('view.turnMetaExpand') : t('view.turnMetaCollapse')}`,
        onClick: () => onToggle(turn.turn),
      },
      h('span', null, label),
      h(Icon, { name: 'chevronDown', size: 13 }),
    ),
  )
})

const TurnTailRow = memo(function TurnTailRow({ node, lang, t, showCopy }) {
  const [copied, setCopied] = useState(false)
  const data = node.data || {}
  const closing = data.closing
  const raw = closing && Array.isArray(closing.blocks) ? answerText(closing.blocks) : ''
  const plain = raw ? markdownToPlain(raw) : ''
  if (!showCopy || plain === '') return null
  const onCopy = () => {
    copyToClipboard(plain).then((ok) => {
      if (!ok) return
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    })
  }
  return h(
    'div',
    { className: 'dsx-row dsx-tail' },
    h(
      'div',
      { className: 'dsx-tail-actions' },
      h(
        'button',
        { type: 'button', className: 'dsx-icon-btn', title: t('view.copyAnswer'), 'aria-label': t('view.copyAnswer'), onClick: onCopy },
        h(Icon, { name: copied ? 'check' : 'copy', size: 13 }),
        h('span', null, copied ? t('view.copied') : t('view.copy')),
      ),
    ),
  )
})

const ErrorCard = memo(function ErrorCard({ node, t }) {
  const data = node.data || {}
  const code = typeof data.code === 'string' ? data.code : ''
  let title = t('view.errorDefault')
  if (code === 'INTERRUPTED') title = t('view.errorInterrupted')
  else if (code === 'ACCOUNT_SIGNED_OUT') title = t('view.errorSignedOut')
  let body = typeof data.message === 'string' && data.message.trim() !== '' ? data.message.trim() : ''
  if (body === '' && code === 'INTERRUPTED') body = t('view.errorInterruptedDetail')
  return h(
    'div',
    {
      className: 'dsx-row dsx-error',
      role: 'alert',
      'data-rail-kind': 'note',
      'data-preview-title': t('rail.note'),
      'data-preview-text': previewSnippet(body ? `${title} · ${body}` : title),
    },
    h('div', { className: 'dsx-error-title' }, h(Icon, { name: 'warning', size: 15 }), h('span', null, title)),
    body ? h('div', { className: 'dsx-error-body' }, body) : null,
  )
})

const QuestionReplyRow = memo(function QuestionReplyRow({ node, lang, t }) {
  const items = formatQuestionReply(node.data, lang)
  if (items.length === 0) return null
  const summary = items.map(item => (item.question ? `${item.question} ${item.answer}` : item.answer)).join(' · ')
  return h(
    'div',
    {
      className: 'dsx-row dsx-row-user',
      'data-rail-kind': 'user',
      'data-preview-title': t('view.questionReply'),
      'data-preview-text': previewSnippet(summary),
    },
    h(
      'div',
      { className: 'dsx-question-reply' },
      h('div', { className: 'dsx-question-tag' }, t('view.questionReply')),
      h(
        'div',
        { className: 'dsx-user-bubble' },
        items.map((item, index) => h(
          'div',
          { key: index, className: 'dsx-qa' },
          item.question || item.header
            ? h('div', { className: 'dsx-qa-q' },
              item.header ? h('span', { className: 'dsx-qa-h' }, item.header) : null,
              item.question || null)
            : null,
          h('div', { className: 'dsx-qa-a' }, item.answer),
        )),
      ),
    ),
  )
})

const RetryNote = memo(function RetryNote({ node, t }) {
  const data = node.data || {}
  const attempts = Array.isArray(data.attempts) ? data.attempts.length : 0
  const label = attempts > 0 ? `${t('view.retry')} · ${t('view.retryAttempt', { n: attempts })}` : t('view.retry')
  return h('div', { className: 'dsx-note' }, h('div', { className: 'dsx-note-static' }, h(Icon, { name: 'sparkle', size: 13 }), h('span', null, label)))
})

// ---------------------------------------------------------------------------
// 行分发
// ---------------------------------------------------------------------------

const NodeRow = memo(function NodeRow({
  nodeKey, groupPart, nodesStore, lang, t, prefs, labels, collapsedTurns, onToggleTurn, fileMentions, loadImage,
}) {
  const node = useChatNode(nodesStore, nodeKey)
  if (!node || node.visibility === 'hidden') return null
  switch (node.kind) {
    case 'user':
      return h(UserRow, { node: node.data, t, loadImage })
    case 'steering':
      return h(UserRow, { node: node.data, t, loadImage, steering: true })
    case 'assistant-step':
      return h(AssistantRow, { node, groupPart, lang, t, prefs, labels, fileMentions, loadImage })
    case 'turn-process':
      return h(TurnProcessRow, {
        node, lang, t,
        show: prefs.showTurnMeta !== false,
        collapsed: collapsedTurns.has(node.data && node.data.turn),
        onToggle: onToggleTurn,
      })
    case 'turn-tail':
      return h(TurnTailRow, { node, lang, t, showCopy: prefs.showCopy === true })
    case 'turn-trigger':
      return h(TriggerNote, { node, t })
    case 'context':
      return h(ContextNote, { node, t })
    case 'turn-error':
      return h(ErrorCard, { node, t })
    case 'turn-max-tokens':
      return h('div', { className: 'dsx-note' }, h('div', { className: 'dsx-note-static' }, h(Icon, { name: 'warning', size: 13 }), h('span', null, t('view.maxTokens'))))
    case 'model-retry':
      return h(RetryNote, { node, t })
    case 'compaction':
      return h(CompactionDivider, { node, t })
    case 'manual-compaction':
      return h(CommandNote, { node: { data: node.data && node.data.command }, t })
    case 'command':
      return h(CommandNote, { node, t })
    case 'inherited-history':
      return h('div', { className: 'dsx-divider', role: 'separator' }, t('view.inherited'))
    case 'system-prompt':
      return h(SystemPromptNote, { node, t })
    case 'question-reply':
      return h(QuestionReplyRow, { node, lang, t })
    default: {
      const data = node.data || {}
      const text = contentText(data.content) || (typeof data.text === 'string' ? data.text : '')
      if (text) return h('div', { className: 'dsx-note' }, h('div', { className: 'dsx-note-body' }, truncate(text, 2000)))
      return h(GenericMember, { node, t })
    }
  }
})

// ---------------------------------------------------------------------------
// 滚动跟随（挂在外层 conversation 滚动容器上）
// ---------------------------------------------------------------------------

// 刻度轨命中区宽度与最小正文间距（与 styles.js 的 .dsx-rail-inner / 计算逻辑保持一致）
const RAIL_HIT_WIDTH = 20
const RAIL_MIN_GAP = 8

function useCodexScroll(viewRef, sessionId) {
  const [state, setState] = useState({ following: true, progress: 0, scrollportH: 0, railH: 0, maxScroll: 0, railMaxX: 0 })
  const followRef = useRef(true)
  const scrollportRef = useRef(null)

  useEffect(() => {
    const root = viewRef.current
    const scrollport = root && typeof root.closest === 'function' ? root.closest('[data-conversation-scroll]') : null
    if (!root || !scrollport) return undefined
    scrollportRef.current = scrollport
    followRef.current = true
    let disposed = false
    let raf = 0

    const measure = () => {
      if (disposed) return
      const max = Math.max(1, scrollport.scrollHeight - scrollport.clientHeight)
      const dist = scrollport.scrollHeight - scrollport.scrollTop - scrollport.clientHeight
      const following = dist <= 96
      followRef.current = following
      const progress = Math.round(Math.min(1, Math.max(0, scrollport.scrollTop / max)) * 400) / 400
      const hgt = scrollport.clientHeight
      // 刻度轨高度不超过内容流高度，避免内容很短时刻度轨把视图撑高导致“贴底”把正文顶出视口；
      // 同时避开宿主贴在底部的输入框座位（--dsh-composer-height），避免底部刻度和最后一个轮次主刻度被输入框遮挡。
      // 上下各留 10px 内边距，配合 CSS 的 sticky top: 10px 让刻度轨在整个滚动过程中保持稳定。
      const flowEl = root.querySelector('.dsx-flow')
      const contentH = flowEl ? flowEl.offsetHeight + 24 : 0
      const style = typeof getComputedStyle === 'function' ? getComputedStyle(scrollport) : null
      const composerH = style ? Math.max(0, parseFloat(style.getPropertyValue('--dsh-composer-height')) || 0) : 0
      const availableH = Math.max(120, hgt - composerH - 20)
      const railH = Math.max(120, Math.min(availableH, contentH))
      const maxScroll = Math.max(0, Math.round(scrollport.scrollHeight - scrollport.clientHeight))
      // 刻度轨贴近侧边栏，可配置的水平位置不能越过正文列左侧（至少保留 8px 间距），随侧边栏/窗口/内容宽度变化重算
      const frameEl = root.querySelector('.dsx-frame')
      const columnEl = root.querySelector('.dsx-column')
      const viewRect = root.getBoundingClientRect()
      const colRect = columnEl ? columnEl.getBoundingClientRect() : null
      const railMaxX = colRect ? Math.max(0, Math.round(colRect.left - viewRect.left - RAIL_HIT_WIDTH - RAIL_MIN_GAP)) : 0
      setState(prev => (prev.following === following && prev.progress === progress && prev.scrollportH === hgt
        && prev.railH === railH && prev.maxScroll === maxScroll && prev.railMaxX === railMaxX
        ? prev : { following, progress, scrollportH: hgt, railH, maxScroll, railMaxX }))
    }
    const schedule = () => {
      if (raf || disposed) return
      raf = requestAnimationFrame(() => { raf = 0; measure() })
    }
    const stick = () => {
      if (!disposed && followRef.current) scrollport.scrollTop = scrollport.scrollHeight
    }
    const onScroll = () => { measure() }
    scrollport.addEventListener('scroll', onScroll, { passive: true })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { stick(); schedule() }) : null
    if (ro) {
      ro.observe(scrollport)
      const flowEl = root.querySelector('.dsx-flow')
      if (flowEl) ro.observe(flowEl)
      const frameEl = root.querySelector('.dsx-frame')
      if (frameEl) ro.observe(frameEl)
      const columnEl = root.querySelector('.dsx-column')
      if (columnEl) ro.observe(columnEl)
    }
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(() => { stick(); schedule() }) : null
    if (mo) {
      mo.observe(root, { childList: true, subtree: true, characterData: true })
      // 宿主在滚动容器 style 上发布 --dsh-composer-height：输入框长高/收起时重新计算刻度轨可用高度
      mo.observe(scrollport, { attributes: true, attributeFilter: ['style'] })
    }
    const onLoad = () => { stick(); schedule() }
    root.addEventListener('load', onLoad, true)

    // 初次进入与切换会话：直接贴底
    requestAnimationFrame(() => { stick(); schedule() })

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      scrollport.removeEventListener('scroll', onScroll)
      root.removeEventListener('load', onLoad, true)
      if (ro) ro.disconnect()
      if (mo) mo.disconnect()
    }
  }, [viewRef, sessionId])

  /** 滚动到内容坐标 top；smooth=true 时平滑滚动。 */
  const scrollToTop = useCallback((top, smooth) => {
    const sp = scrollportRef.current
    if (!sp) return
    const max = Math.max(0, sp.scrollHeight - sp.clientHeight)
    const target = Math.min(max, Math.max(0, Math.round(typeof top === 'number' && Number.isFinite(top) ? top : 0)))
    try {
      sp.scrollTo({ top: target, behavior: smooth ? 'smooth' : 'auto' })
    } catch {
      sp.scrollTop = target
    }
  }, [])

  /** 按 0..1 的比例滚动。 */
  const scrollToRatio = useCallback((ratio, smooth) => {
    const sp = scrollportRef.current
    if (!sp) return
    const max = Math.max(0, sp.scrollHeight - sp.clientHeight)
    scrollToTop(clampRatio(ratio) * max, smooth)
  }, [scrollToTop])

  const scrollToBottom = useCallback((smooth) => {
    const sp = scrollportRef.current
    if (!sp) return
    followRef.current = true
    try {
      sp.scrollTo({ top: sp.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })
    } catch {
      sp.scrollTop = sp.scrollHeight
    }
    setState(prev => (prev.following ? prev : { ...prev, following: true }))
  }, [])

  return {
    following: state.following,
    progress: state.progress,
    scrollportH: state.scrollportH,
    railH: state.railH,
    maxScroll: state.maxScroll,
    railMaxX: state.railMaxX,
    scrollToTop,
    scrollToRatio,
    scrollToBottom,
  }
}

// ---------------------------------------------------------------------------
// 运行中状态（每秒刷新用时）
// ---------------------------------------------------------------------------

function useNowTicking(active) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return undefined
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [active])
  return now
}

const RunningStatus = memo(function RunningStatus({ startTime, lang, t }) {
  const now = useNowTicking(true)
  const elapsed = typeof startTime === 'number' ? formatDuration(Math.max(0, now - startTime), lang) : ''
  return h(
    'div',
    {
      className: 'dsx-row dsx-running',
      role: 'status',
      'aria-live': 'polite',
      'data-rail-kind': 'running',
      'data-preview-title': t('rail.running'),
      'data-preview-text': `${t('view.running')}…${elapsed ? ` ${t('view.elapsed', { time: elapsed })}` : ''}`,
    },
    h('span', { className: 'dsx-spinner' }),
    h('span', { className: 'dsx-running-label' }, `${t('view.running')}…`),
    elapsed ? h('span', { className: 'dsx-running-time' }, t('view.elapsed', { time: elapsed })) : null,
  )
})

const PendingBubble = memo(function PendingBubble({ text, images, t, steering }) {
  if (!text && (!images || images.length === 0)) return null
  return h(
    'div',
    {
      className: 'dsx-row dsx-row-user',
      'data-rail-kind': 'user',
      'data-preview-title': steering ? t('view.steering') : t('rail.user'),
      'data-preview-text': previewSnippet(text || t('rail.user')),
    },
    steering ? h('div', { className: 'dsx-user-meta' }, h('span', { className: 'dsx-steer-dot' }), t('view.steering')) : null,
    h(
      'div',
      { className: 'dsx-user-bubble', 'data-pending': 'true' },
      text ? h('div', null, text) : null,
      images && images.length > 0
        ? h('div', { className: 'dsx-bubble-images' }, images.map((img, index) => h('img', { key: index, src: img.previewUrl, alt: img.name || t('view.imageAlt') })))
        : null,
    ),
  )
})

// ---------------------------------------------------------------------------
// 左侧刻度轨：悬停预览 + 磁吸主刻度 + 点击/拖动跳转 + 键盘滚动
// ---------------------------------------------------------------------------

function railAnchorTitle(row, label) {
  if (!row) return label('rail.jump')
  const base = row.title || label('rail.jump')
  return row.turn > 0 ? `${label('rail.turnN', { n: row.turn })} · ${base}` : base
}

const RAIL_PREVIEW_DELEGATE = Object.freeze({
  openFile() {},
  openExternalLink() {},
})
const RAIL_TIP_WIDTH = 340

function measureRailAnchors(root, scrollport) {
  const flow = root.querySelector('.dsx-flow')
  if (!flow) return EMPTY_ARRAY
  const spRect = scrollport.getBoundingClientRect()
  const max = Math.max(1, scrollport.scrollHeight - scrollport.clientHeight)
  const st = scrollport.scrollTop
  const list = []
  let turn = 0
  let index = 0
  for (const el of flow.children) {
    const kind = typeof el.getAttribute === 'function' ? el.getAttribute('data-rail-kind') : null
    if (!kind) continue
    const major = el.getAttribute('data-rail-major') === 'true'
    const isPrompt = kind === 'user' && major
    if (isPrompt) turn += 1
    const rect = el.getBoundingClientRect()
    const top = Math.max(0, Math.round(rect.top - spRect.top + st))
    const targetTop = Math.max(0, Math.min(max, top - 14))
    list.push({
      key: `${index}:${kind}`,
      kind,
      major,
      isPrompt,
      turn,
      top,
      ratio: Math.round(clampRatio(targetTop / max) * 1000) / 1000,
      title: el.getAttribute('data-preview-title') || '',
      text: el.getAttribute('data-preview-text') || '',
      md: el.getAttribute('data-preview-md') || '',
    })
    index += 1
  }
  return dedupeRailMajors(list)
}

const Rail = memo(function Rail({ viewRef, sessionId, showRail, progress, railH, maxScroll, t, labels, scrollToTop, scrollToRatio }) {
  const railRef = useRef(null)
  const tipRef = useRef(null)
  const anchorsRef = useRef(EMPTY_ARRAY)
  const [anchors, setAnchors] = useState(EMPTY_ARRAY)
  const [hover, setHover] = useState(null)
  const [dragging, setDragging] = useState(false)
  const [tipH, setTipH] = useState(0)
  const dragRef = useRef(null)
  const keyRatioRef = useRef(null)
  const engagedRef = useRef(showRail === true)
  const [engaged, setEngaged] = useState(showRail === true)
  const maxScrollRef = useRef(maxScroll)
  maxScrollRef.current = maxScroll
  const progressRef = useRef(progress)
  progressRef.current = progress

  useEffect(() => {
    if (showRail === true && !engagedRef.current) {
      engagedRef.current = true
      setEngaged(true)
    }
  }, [showRail])

  /** 立即重新测量主/次刻度位置（内容变化或首次悬停时调用）。 */
  const refreshAnchors = useCallback(() => {
    const root = viewRef.current
    const scrollport = root && typeof root.closest === 'function' ? root.closest('[data-conversation-scroll]') : null
    if (!root || !scrollport) return
    const list = measureRailAnchors(root, scrollport)
    if (!sameRailAnchors(anchorsRef.current, list)) {
      anchorsRef.current = list
      setAnchors(list)
    }
  }, [viewRef])

  // 刻度默认隐藏时按需启用观察器：首次悬停/聚焦/常驻显示后才开始跟踪内容变化
  useEffect(() => {
    if (!engaged) return undefined
    const root = viewRef.current
    const scrollport = root && typeof root.closest === 'function' ? root.closest('[data-conversation-scroll]') : null
    if (!root || !scrollport) return undefined
    let disposed = false
    let timer = 0
    const schedule = () => {
      if (timer || disposed) return
      timer = window.setTimeout(() => { timer = 0; if (!disposed) refreshAnchors() }, 60)
    }
    refreshAnchors()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    const flow = root.querySelector('.dsx-flow')
    if (ro && flow) ro.observe(flow)
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(schedule) : null
    if (mo) {
      mo.observe(root, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ['data-preview-text', 'data-preview-title', 'data-preview-md', 'data-rail-kind', 'data-rail-major'],
      })
    }
    return () => {
      disposed = true
      if (timer) window.clearTimeout(timer)
      if (ro) ro.disconnect()
      if (mo) mo.disconnect()
    }
  }, [engaged, viewRef, sessionId, railH, refreshAnchors])

  /** 根据指针纵坐标计算悬停比例、吸附结果与跳转目标（预览卡片内容在渲染时根据 anchors 实时推导）。 */
  const hoverAt = useCallback((clientY) => {
    const rail = railRef.current
    if (!rail) return null
    const rect = rail.getBoundingClientRect()
    if (rect.height <= 0) return null
    const y = Math.min(rect.height, Math.max(0, clientY - rect.top))
    const raw = y / rect.height
    const snapped = snapRailRatio(anchorsRef.current, raw, 0.022)
    const ratio = snapped.ratio
    const max = Math.max(0, maxScrollRef.current || 0)
    const targetTop = snapped.anchor
      ? Math.max(0, Math.min(max, snapped.anchor.top - 14))
      : Math.round(ratio * max)
    return {
      ratio,
      y: Math.round(ratio * rect.height),
      targetTop,
      anchorKey: snapped.anchor ? snapped.anchor.key : null,
      snapped: snapped.anchor !== null,
      clientY: Math.round(clientY),
      railRight: rect.right,
    }
  }, [])

  const applyHover = useCallback((next) => {
    setHover(prev => {
      if (next === null) return prev === null ? prev : null
      if (prev && prev.ratio === next.ratio && prev.targetTop === next.targetTop && prev.y === next.y
        && prev.clientY === next.clientY && prev.anchorKey === next.anchorKey && prev.railRight === next.railRight) return prev
      return next
    })
  }, [])

  const showRatio = useCallback((ratio, clientY) => {
    const rail = railRef.current
    if (!rail) return
    const rect = rail.getBoundingClientRect()
    if (rect.height <= 0) return
    const next = hoverAt(clientY ?? (rect.top + clampRatio(ratio) * rect.height))
    if (next) applyHover(next)
  }, [hoverAt, applyHover])

  const onPointerDown = useCallback((event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    dragRef.current = { startY: event.clientY, moved: false, pointerId: event.pointerId }
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* 某些环境不支持指针捕获 */ }
    event.preventDefault()
    setDragging(true)
    const next = hoverAt(event.clientY)
    if (next) applyHover(next)
  }, [hoverAt, applyHover])

  const onPointerMove = useCallback((event) => {
    const next = hoverAt(event.clientY)
    if (!next) return
    const drag = dragRef.current
    if (drag) {
      if (!drag.moved && Math.abs(event.clientY - drag.startY) > 4) drag.moved = true
      if (drag.moved) scrollToTop(next.targetTop, false)
    }
    applyHover(next)
  }, [hoverAt, applyHover, scrollToTop])

  const onPointerUp = useCallback((event) => {
    const drag = dragRef.current
    dragRef.current = null
    setDragging(false)
    try { event.currentTarget.releasePointerCapture(event.pointerId) } catch { /* 忽略 */ }
    if (!drag) return
    const next = hoverAt(event.clientY)
    if (next) {
      applyHover(next)
      if (!drag.moved) scrollToTop(next.targetTop, true)
    }
  }, [hoverAt, applyHover, scrollToTop])

  const onPointerCancel = useCallback(() => {
    dragRef.current = null
    setDragging(false)
  }, [])

  const onPointerLeave = useCallback(() => {
    if (dragRef.current) return
    applyHover(null)
  }, [applyHover])

  const jumpToRatio = useCallback((ratio, smooth) => {
    const r = clampRatio(ratio)
    scrollToRatio(r, smooth)
    showRatio(r)
  }, [scrollToRatio, showRatio])

  const onPointerEnter = useCallback((event) => {
    if (!engagedRef.current) {
      engagedRef.current = true
      setEngaged(true)
      refreshAnchors()
    }
    const next = hoverAt(event.clientY)
    if (next) applyHover(next)
  }, [refreshAnchors, hoverAt, applyHover])

  const onFocus = useCallback((event) => {
    keyRatioRef.current = progressRef.current
    // 鼠标按下也会触发 focus：此时由指针事件决定预览位置，不能被当前进度覆盖
    if (dragRef.current) return
    if (!engagedRef.current) {
      engagedRef.current = true
      setEngaged(true)
      refreshAnchors()
    }
    showRatio(progressRef.current)
  }, [refreshAnchors, showRatio])

  const onBlur = useCallback(() => {
    keyRatioRef.current = null
    if (!dragRef.current) applyHover(null)
  }, [applyHover])

  const onKeyDown = useCallback((event) => {
    const key = event.key
    if (key === 'Escape') {
      keyRatioRef.current = progressRef.current
      applyHover(null)
      return
    }
    const base = keyRatioRef.current ?? progressRef.current
    let next = null
    if (key === 'ArrowUp' || key === 'ArrowLeft') next = base - 0.05
    else if (key === 'ArrowDown' || key === 'ArrowRight') next = base + 0.05
    else if (key === 'PageUp') next = base - 0.2
    else if (key === 'PageDown') next = base + 0.2
    else if (key === 'Home') next = 0
    else if (key === 'End') next = 1
    if (next === null) return
    event.preventDefault()
    const clamped = clampRatio(next)
    keyRatioRef.current = clamped
    jumpToRatio(clamped, true)
  }, [jumpToRatio, applyHover])

  const majors = useMemo(() => anchors.filter(anchor => anchor.major), [anchors])
  const valuePct = formatRailPercent(progress)
  const currentAnchor = pickRailPreview(anchors, clampRatio(progress) * Math.max(0, maxScroll) + 28)
  const valueText = currentAnchor ? `${valuePct} · ${railAnchorTitle(currentAnchor, t)}` : valuePct

  // 预览卡片内容根据当前 anchors 实时推导：流式输出时即使指针不动，卡片里的文本也会跟着更新。
  const hoverRow = hover
    ? ((hover.anchorKey && anchors.find(anchor => anchor.key === hover.anchorKey))
      || pickRailPreview(anchors, hover.ratio * Math.max(0, maxScroll) + 28))
    : null
  const card = hover ? pickRailCard(anchors, hoverRow) : null
  const cardTitle = card ? (card.prompt || t('rail.jump')) : t('rail.jump')
  const cardLead = card ? (card.lead || '') : ''
  const cardMarkdown = card ? (card.markdown || '') : ''
  const cardPct = hover ? formatRailPercent(hover.ratio) : ''
  const showLead = cardLead !== '' && cardLead !== cardTitle

  useLayoutEffect(() => {
    if (!hover) return
    const el = tipRef.current
    const measured = el ? Math.ceil(el.getBoundingClientRect().height) : 0
    if (measured > 0 && measured !== tipH) setTipH(measured)
  })

  // 挂到 .dsx-view 内部，继承同一套主题变量（--dsx-*），避免宿主令牌只作用在应用容器内时丢失主题
  const portalHost = viewRef.current || (typeof document !== 'undefined' ? document.body : null)
  const tip = hover && portalHost ? createPortal(
    h(
      'div',
      {
        ref: tipRef,
        className: 'dsx-rail-tip',
        role: 'tooltip',
        style: { left: `${tipLeftOf(hover)}px`, top: `${tipTopOf(hover, tipH)}px` },
      },
      h(
        'div',
        { className: 'dsx-rail-tip-head' },
        h('span', { className: 'dsx-rail-tip-title' }, cardTitle),
        h(
          'span',
          { className: 'dsx-rail-tip-tools' },
          h('span', { className: 'dsx-rail-tip-pct' }, cardPct),
          h('span', { className: 'dsx-rail-tip-mark' }, h(Icon, { name: 'bookmark', size: 14 })),
        ),
      ),
      cardMarkdown
        ? h(
          React.Fragment,
          null,
          showLead ? h('div', { className: 'dsx-rail-tip-lead' }, cardLead) : null,
          h(
            'div',
            { className: 'dsx-rail-tip-doc' },
            h(
              'div',
              { className: 'dsx-rail-tip-doc-inner dsx-md' },
              h(
                MarkdownDelegateProvider,
                { delegate: RAIL_PREVIEW_DELEGATE },
                h(MarkdownText, { text: cardMarkdown, labels }),
              ),
            ),
          ),
        )
        : (showLead ? h('div', { className: 'dsx-rail-tip-text' }, cardLead) : null),
    ),
    portalHost,
  ) : null

  return h(
    React.Fragment,
    null,
    h(
      'div',
      {
        className: 'dsx-rail',
        'data-hover': hover ? 'true' : undefined,
        'data-dragging': dragging ? 'true' : undefined,
      },
      h(
        'div',
        {
          className: 'dsx-rail-inner',
          ref: railRef,
          role: 'slider',
          tabIndex: 0,
          'aria-label': t('rail.aria'),
          'aria-orientation': 'vertical',
          'aria-valuemin': 0,
          'aria-valuemax': 100,
          'aria-valuenow': Math.round(clampRatio(progress) * 100),
          'aria-valuetext': valueText,
          onPointerEnter,
          onPointerDown,
          onPointerMove,
          onPointerUp,
          onPointerCancel,
          onLostPointerCapture: onPointerCancel,
          onPointerLeave,
          onFocus,
          onBlur,
          onKeyDown,
        },
        hover ? h('div', { className: 'dsx-rail-glow', style: { top: `${hover.y}px` } }) : null,
        majors.map(anchor => h('div', {
          key: `major:${anchor.key}`,
          className: 'dsx-rail-major',
          'data-active': hover && hover.anchorKey === anchor.key ? 'true' : undefined,
          style: { top: `${(clampRatio(anchor.ratio) * 100).toFixed(2)}%` },
        })),
        hover ? h('div', { className: 'dsx-rail-hover-tick', style: { top: `${hover.y}px` } }) : null,
        h('div', { className: 'dsx-rail-marker' }),
      ),
    ),
    tip,
  )
})

function tipLeftOf(hover) {
  const width = typeof window !== 'undefined' ? window.innerWidth : 1280
  return Math.max(8, Math.min(Math.max(8, width - RAIL_TIP_WIDTH - 12), (hover.railRight || 0) + 12))
}

function tipTopOf(hover, tipHeight) {
  const height = typeof window !== 'undefined' ? window.innerHeight : 800
  const cardH = tipHeight > 0 ? tipHeight : 128
  const centered = (hover.clientY || 0) - cardH / 2
  return Math.round(Math.max(8, Math.min(Math.max(8, height - cardH - 10), centered)))
}

// ---------------------------------------------------------------------------
// Codex 视图根组件
// ---------------------------------------------------------------------------

const EMPTY_CHAT = {
  order: [],
  nodes: null,
  locations: null,
  navigation: null,
  timeline: { turnOrder: [], turns: new Map() },
  legacy: null,
}
const EMPTY_CONVERSATION = { views: { grouped: () => undefined }, inheritedHistoryFolded: false }
function useFallbackSelector(snapshot) {
  return (selector) => selector(snapshot)
}

export function createCodexView() {
  return function CodexView(props) {
    const {
      sessionId, useSession, useConversation, useChat, useProjection,
      prefs: prefsStore, loadImage, loadOlder, getLang,
    } = props
    // 如果宿主缺少某个钩子（异常组合），用固定的兜底函数保证组件不崩溃
    const useChatHook = typeof useChat === 'function' ? useChat : useFallbackSelector(EMPTY_CHAT)
    const useConversationHook = typeof useConversation === 'function' ? useConversation : useFallbackSelector(EMPTY_CONVERSATION)
    const useProjectionHook = typeof useProjection === 'function' ? useProjection : () => undefined
    const useSessionHook = typeof useSession === 'function' ? useSession : useFallbackSelector({})
    const prefsSnap = useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot)
    const codexPrefs = prefsSnap.codex
    const lang = normalizeLang(typeof getLang === 'function' ? getLang() : detectLang())
    const t = useMemo(() => makeT(lang), [lang])
    const labels = useMemo(() => makeMarkdownLabels(lang), [lang])

    const order = useChatHook(s => s.order)
    const nodesStore = useChatHook(s => s.nodes)
    const timeline = useChatHook(s => s.timeline)
    const groupedView = useConversationHook(s => s.views.grouped('chat'))
    const groupedEntries = useConversationHook(s => s.views.grouped('chat')?.entries)
    const inheritedFolded = useConversationHook(s => s.inheritedHistoryFolded === true)
    const running = useSessionHook(s => s.running)
    const openState = useSessionHook(s => s.openState)
    const openError = useSessionHook(s => s.openError)
    const hasMore = useSessionHook(s => s.hasMore)
    const historyWasPartial = useSessionHook(s => s.historyWasPartial)
    const loadingOlder = useSessionHook(s => s.loadingOlder)
    const pendingSubmissions = useSessionHook(s => s.pendingSubmissions)
    const inbox = useProjectionHook('inbox')
    const [collapsedTurns, setCollapsedTurns] = useState(() => new Set())
    const viewRef = useRef(null)
    const scroll = useCodexScroll(viewRef, sessionId)

    const entries = useMemo(() => {
      if (Array.isArray(groupedEntries)) return groupedEntries
      return (Array.isArray(order) ? order : []).map(key => ({ kind: 'node', key }))
    }, [groupedEntries, order])

    const onToggleTurn = useCallback((turn) => {
      setCollapsedTurns((prev) => {
        const next = new Set(prev)
        if (next.has(turn)) next.delete(turn)
        else next.add(turn)
        return next
      })
    }, [])

    const openFile = useCallback((path, options) => {
      if (typeof props.openFile === 'function') props.openFile(path, options)
    }, [props.openFile])

    const fileMentions = useMemo(() => ({
      resolve(value) {
        if (!looksLikeFilePath(value)) return undefined
        return { open: () => openFile(value), label: value, title: value }
      },
    }), [openFile])

    const delegate = useMemo(() => ({
      openFile: (path, options) => openFile(path, options),
      openExternalLink: (url) => { if (typeof props.openExternalLink === 'function') props.openExternalLink(url) },
    }), [openFile, props.openExternalLink])

    // 去掉同一提交已在本地回显里出现的 steering，避免重复气泡
    const pendingInputs = useMemo(() => {
      const list = []
      const submissions = Array.isArray(pendingSubmissions) ? pendingSubmissions : []
      const seen = new Set()
      for (const item of submissions) {
        if (!item || item.placement === 'queued') continue
        if (item.requestId) seen.add(item.requestId)
        const images = Array.isArray(item.attachments)
          ? item.attachments.filter(a => a && a.type === 'image' && a.value && a.value.previewUrl).map(a => a.value)
          : []
        list.push({ key: `sub:${item.requestId || list.length}`, text: typeof item.text === 'string' ? item.text.trim() : '', images, steering: item.placement === 'steering' })
      }
      const steering = inbox && Array.isArray(inbox['next-step']) ? inbox['next-step'] : []
      for (const item of steering) {
        const source = item && item.source
        if (!source || source.kind !== 'user') continue
        const rpcId = typeof source.rpcId === 'string' ? source.rpcId : ''
        if (rpcId && seen.has(rpcId)) continue
        const text = contentText(item.content)
        if (!text) continue
        list.push({ key: `steer:${item.id || list.length}`, text, images: [], steering: true })
      }
      return list
    }, [pendingSubmissions, inbox])

    const runningStartTime = useMemo(() => {
      if (!running || !timeline || !timeline.turns || typeof timeline.turns.values !== 'function') return undefined
      let start
      for (const turn of timeline.turns.values()) {
        if (turn && turn.status === 'open' && turn.start && typeof turn.start.time === 'number') {
          if (start === undefined || turn.turn > start.turn) start = { turn: turn.turn, time: turn.start.time }
        }
      }
      return start ? start.time : undefined
    }, [running, timeline])

    const rows = []
    for (const entry of entries) {
      if (!entry) continue
      if (entry.kind === 'group') {
        rows.push(h(GroupRow, {
          key: `g:${entry.key}`,
          groupKey: entry.key,
          groupedView,
          nodesStore,
          lang,
          t,
          prefs: codexPrefs,
          collapsedTurns,
          fileMentions,
          openFile,
          loadImage,
          copyText: copyToClipboard,
        }))
      } else if (entry.kind === 'node') {
        rows.push(h(NodeRow, {
          key: `n:${entry.key}:${entry.groupPart || ''}`,
          nodeKey: entry.key,
          groupPart: entry.groupPart,
          nodesStore,
          lang,
          t,
          prefs: codexPrefs,
          labels,
          collapsedTurns,
          onToggleTurn,
          fileMentions,
          loadImage,
        }))
      }
    }

    const showOlder = !inheritedFolded && (hasMore === true || historyWasPartial === true) && openState !== 'loading'
    const loading = openState === 'loading'
    const hasPending = pendingInputs.length > 0
    const empty = !loading && rows.length === 0 && !hasPending && !running && pendingInputs.length === 0

    const style = {}
    if (scroll.scrollportH > 0) style['--dsx-scrollport-h'] = `${scroll.scrollportH}px`
    if (scroll.railH > 0) style['--dsx-rail-h'] = `${scroll.railH}px`
    style['--dsx-rail-progress'] = String(Math.min(1, Math.max(0, scroll.progress || 0)))
    // 刻度轨优先贴近侧边栏；用户可调 railOffset 向右移动，但不能越过正文列（railMaxX 随视口/侧边栏自动重算）
    const railX = Math.max(0, Math.min(scroll.railMaxX, codexPrefs.railOffset))
    style['--dsx-rail-x'] = `${railX}px`

    return h(
      'div',
      {
        className: 'dsx-view',
        ref: viewRef,
        'data-dsx-view': 'codex',
        'data-rail': codexPrefs.showRail ? 'on' : 'off',
        'data-font': codexPrefs.fontFamily,
        'data-bubble': codexPrefs.userBubble,
        style,
      },
      h(Rail, {
        viewRef,
        sessionId,
        showRail: codexPrefs.showRail,
        progress: scroll.progress,
        railH: scroll.railH,
        maxScroll: scroll.maxScroll,
        t,
        labels,
        scrollToTop: scroll.scrollToTop,
        scrollToRatio: scroll.scrollToRatio,
      }),
      h(
        'div',
        { className: 'dsx-frame' },
        h(
          'div',
          { className: 'dsx-column' },
          showOlder
            ? h(
              'div',
              { className: 'dsx-older' },
              h(
                'button',
                { type: 'button', disabled: loadingOlder === true, onClick: () => { if (typeof loadOlder === 'function') loadOlder() } },
                loadingOlder ? t('view.loadingOlder') : t('view.loadOlder'),
              ),
            )
            : null,
          loading ? h('div', { className: 'dsx-placeholder' }, t('view.loadingHistory')) : null,
          openState === 'error' && openError
            ? h(ErrorCard, { node: { data: { message: t('view.loadError', { message: openError.message || openError.code || 'error' }) } }, t })
            : null,
          h(
            MarkdownDelegateProvider,
            delegate,
            h('div', { className: 'dsx-flow' },
              rows,
              pendingInputs.map(item => h(PendingBubble, { key: item.key, text: item.text, images: item.images, t, steering: item.steering })),
              running ? h(RunningStatus, { key: 'running', startTime: runningStartTime, lang, t }) : null,
            ),
          ),
          empty ? h('div', { className: 'dsx-placeholder' }, t('view.empty')) : null,
          !scroll.following && rows.length > 0
            ? h(
              'div',
              { className: 'dsx-to-bottom-wrap' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsx-to-bottom',
                  'aria-label': t('view.toBottom'),
                  title: t('view.toBottom'),
                  onClick: () => scroll.scrollToBottom(true),
                },
                h(Icon, { name: 'arrowDown', size: 16 }),
              ),
            )
            : null,
        ),
      ),
    )
  }
}
