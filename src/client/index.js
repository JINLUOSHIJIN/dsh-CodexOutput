/**
 * dsh-codex-output 浏览器端入口：
 * - 注入样式与偏好变量（原版样式调整仅在原生对话视图下由 CSS :has 作用域生效）
 * - 注册 conversation.view「Codex」视图（流式文档风格）
 * - 注册会话标题栏「原版 / Codex」快捷切换
 * - 注册 设置 → Codex 输出 页面
 */
import * as React from 'react'
import { createPrefsStore, bindStorageSync } from './store.js'
import { resolveWorkspacePath, sessionFileAddress } from './logic.js'
import { CSS_TEXT, STYLE_ID } from './styles.js'
import { createCodexView } from './view.js'
import { createHeaderSwitch } from './switch.js'
import { createSettingsSection } from './settings.js'
import { detectLang } from './strings.js'

export const name = 'dsh-codex-output'
export const inject = ['slots', 'locale']

const NS = 'codex-output'
const PLUGIN_VERSION = '0.1.0'

const LOCALE_DICTS = {
  zh: {
    'view.tab': 'Codex',
    'settings.nav': 'Codex 输出',
  },
  en: {
    'view.tab': 'Codex',
    'settings.nav': 'Codex Output',
  },
}

/** 把偏好写成 :root 上的 CSS 变量与 html[data-dsx-*] 属性。 */
export function applyPrefsToDocument(prefs, doc) {
  const target = doc ?? (typeof document !== 'undefined' ? document : undefined)
  const html = target && target.documentElement
  if (!html) return
  const s = html.style
  const c = prefs.codex
  const o = prefs.original
  s.setProperty('--dsx-codex-font-size', `${c.fontSize}px`)
  s.setProperty('--dsx-codex-line-height', String(c.lineHeight))
  s.setProperty('--dsx-codex-width', `${c.contentWidth}px`)

  const origPx = Math.round(14 * (o.fontSize / 100) * 10) / 10
  if (o.fontSize !== 100) {
    html.setAttribute('data-dsx-orig-font', 'on')
    s.setProperty('--dsx-orig-font-size', `${origPx}px`)
  } else {
    html.removeAttribute('data-dsx-orig-font')
    s.removeProperty('--dsx-orig-font-size')
  }
  if (o.contentWidth >= 560) {
    html.setAttribute('data-dsx-orig-width', 'on')
    s.setProperty('--dsx-orig-width', `${o.contentWidth}px`)
  } else {
    html.removeAttribute('data-dsx-orig-width')
    s.removeProperty('--dsx-orig-width')
  }
  html.setAttribute('data-dsx-orig-density', o.density)
  html.setAttribute('data-dsx-orig-bubble', o.userBubble)
  if (o.dimProcess) html.setAttribute('data-dsx-orig-dim', '1')
  else html.removeAttribute('data-dsx-orig-dim')
}

/** 清理 applyPrefsToDocument 写入的属性与变量（插件卸载时）。 */
export function clearPrefsFromDocument(doc) {
  const target = doc ?? (typeof document !== 'undefined' ? document : undefined)
  const html = target && target.documentElement
  if (!html) return
  const s = html.style
  for (const name of ['--dsx-codex-font-size', '--dsx-codex-line-height', '--dsx-codex-width', '--dsx-orig-font-size', '--dsx-orig-width']) {
    s.removeProperty(name)
  }
  for (const attr of ['data-dsx-orig-font', 'data-dsx-orig-width', 'data-dsx-orig-density', 'data-dsx-orig-bubble', 'data-dsx-orig-dim']) {
    html.removeAttribute(attr)
  }
}

function installStyle(doc) {
  const target = doc ?? document
  let el = target.getElementById(STYLE_ID)
  if (!el) {
    el = target.createElement('style')
    el.id = STYLE_ID
    el.setAttribute('data-plugin', 'dsh-codex-output')
    el.textContent = CSS_TEXT
    target.head.appendChild(el)
  }
  return el
}

export function apply(ctx) {
  const doc = typeof document !== 'undefined' ? document : undefined
  const prefsStore = createPrefsStore()
  const getLang = () => detectLang(ctx.locale)

  // 样式表 + 偏好变量
  if (doc) {
    ctx.effect(() => {
      const styleEl = installStyle(doc)
      const sync = () => applyPrefsToDocument(prefsStore.getSnapshot(), doc)
      sync()
      const unsubscribe = prefsStore.subscribe(sync)
      const unbindStorage = bindStorageSync(prefsStore, window)
      return () => {
        unsubscribe()
        unbindStorage()
        clearPrefsFromDocument(doc)
        if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl)
      }
    }, 'dsh-codex-output: styles and preference variables')
  }

  // 本地化插槽标签
  let bound
  const translate = (key) => {
    try {
      if (ctx.locale && typeof ctx.locale.bind === 'function') {
        if (!bound) bound = ctx.locale.bind(NS)
        const value = bound(key)
        if (typeof value === 'string' && value !== '' && value !== key) return value
      }
    } catch { /* 忽略本地化读取失败，回退到内置文案 */ }
    return (getLang() === 'en' ? LOCALE_DICTS.en[key] : LOCALE_DICTS.zh[key]) ?? key
  }
  try {
    if (ctx.locale && typeof ctx.locale.register === 'function') {
      ctx.effect(() => ctx.locale.register(NS, LOCALE_DICTS), 'dsh-codex-output: locale dictionaries')
    }
  } catch { /* 本地化服务不可用时仍可显示内置文案 */ }

  const CodexView = createCodexView()
  const HeaderSwitch = createHeaderSwitch({ prefsStore, getLang })
  const OutputSettingsSection = createSettingsSection({ prefsStore, getLang, version: PLUGIN_VERSION })

  const viewInject = (sessionId) => ({
    prefs: prefsStore,
    getLang,
    loadImage: async (attachment) => {
      try {
        const ui = ctx.get?.('uiConversation') ?? ctx.uiConversation
        if (ui && typeof ui.imageUrl === 'function') return await ui.imageUrl(sessionId, attachment)
      } catch { /* 忽略单张图片加载失败 */ }
      return null
    },
    loadOlder: () => {
      try {
        const sessions = ctx.get?.('sessions') ?? ctx.sessions
        const binding = sessions && typeof sessions.binding === 'function' ? sessions.binding(sessionId) : undefined
        const session = binding && binding.session
        if (session && typeof session.loadOlder === 'function') return session.loadOlder()
      } catch { /* 忽略 */ }
      return undefined
    },
    openFile: (path, options) => {
      try {
        const sidebar = ctx.get?.('sidebarRight') ?? ctx.sidebarRight
        if (!sidebar || typeof sidebar.openResource !== 'function') return
        const sessions = ctx.get?.('sessions') ?? ctx.sessions
        const listSnap = sessions && sessions.list && typeof sessions.list.getSnapshot === 'function'
          ? sessions.list.getSnapshot() : undefined
        const cwd = listSnap && listSnap.byId && listSnap.byId[sessionId] ? listSnap.byId[sessionId].cwd : undefined
        const absolute = resolveWorkspacePath(cwd, path)
        const address = sessionFileAddress(sessionId, absolute)
        if (options && typeof options.line === 'number' && options.line > 0) {
          sidebar.openResource(address, { params: { line: options.line } })
        } else {
          sidebar.openResource(address)
        }
      } catch (error) {
        console.warn('[dsh-codex-output] openFile failed:', error)
      }
    },
    openExternalLink: (url) => {
      try {
        if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener,noreferrer')
      } catch { /* 忽略 */ }
    },
  })

  // 1) 会话视图标签：Codex（紧跟原生「对话」之后）
  ctx.slots.inject('conversation.view', () => ctx.slots.register({
    name: 'conversation.view',
    id: 'codex',
    order: 1,
    label: () => translate('view.tab'),
    locale: NS,
    inject: viewInject,
  }, CodexView))

  // 2) 会话标题栏快捷切换「原版 / Codex」
  ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
    name: 'conversation.session.header.utilities',
    id: 'codex-output-switch',
    order: 12,
  }, HeaderSwitch))

  // 3) 设置页
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'codex-output',
    order: 55,
    label: () => translate('settings.nav'),
    inject: () => ({ prefs: prefsStore, getLang, version: PLUGIN_VERSION }),
  }, OutputSettingsSection))
}
