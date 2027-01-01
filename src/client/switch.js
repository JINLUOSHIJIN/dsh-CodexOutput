/**
 * 会话标题栏里的「原版 / Codex」快捷切换，以及默认样式（新会话）自动切换逻辑。
 * 切换动作通过点击宿主的视图标签（含折叠到「更多」菜单里的情形）完成，
 * 复用宿主自己的 conversation.view 选中状态与持久化。
 */
import * as React from 'react'
import { detectLang, makeT } from './strings.js'

const h = React.createElement

export const CHAT_PLUGIN = '@deepseek-ai/dsh-client-ui-chat'
export const OWN_PLUGIN = 'dsh-codex-output'

const CHAT_LABELS = new Set(['对话', 'Chat', 'チャット', '대화', 'Диалог', 'Sohbet', 'Chatte', 'Conversación', 'گفتگو'])

/** 当前渲染的是哪个会话视图：chat / codex / other / unknown。 */
export function detectActiveView() {
  if (typeof document === 'undefined') return 'unknown'
  const items = document.querySelectorAll('[data-slot="conversation.view"] > [data-slot-item]')
  for (const el of items) {
    const plugin = el.getAttribute('data-plugin') || ''
    const child = el.firstElementChild
    if (!child) continue
    let visible = true
    try { visible = child.getClientRects().length > 0 } catch { visible = true }
    if (!visible) continue
    if (plugin === CHAT_PLUGIN) return 'chat'
    if (plugin === OWN_PLUGIN) return 'codex'
    return 'other'
  }
  return 'unknown'
}

function findTabButtons() {
  return [...document.querySelectorAll('[data-conversation-tabs] button[role="tab"]')]
}

function clickMenuItemByText(pattern) {
  const row = document.querySelector('[data-conversation-tabs]')
  const more = row && row.parentElement ? row.parentElement.querySelector('button[aria-haspopup="menu"]') : null
  if (!more) return false
  more.click()
  window.setTimeout(() => {
    const items = [...document.querySelectorAll('[role="menu"] button, [role="menu"] [role="menuitem"], [role="menu"] [role="menuitemradio"], [role="menu"] [role="menuitemcheckbox"], [role="menuitem"]')]
    const item = items.find(el => pattern.test(el.textContent || '') || pattern.test(el.getAttribute('aria-label') || ''))
    if (item) item.click()
    else {
      try { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) } catch { /* ignore */ }
    }
  }, 60)
  return true
}

/**
 * 点击宿主视图标签切换到目标视图。
 * @param {'chat'|'codex'} target
 * @returns {boolean} 是否已发起切换
 */
export function selectConversationView(target) {
  if (typeof document === 'undefined') return false
  const tabs = findTabButtons()
  if (tabs.length === 0) return false
  const labelOf = (b) => (b.textContent || '').trim()
  if (target === 'chat') {
    const chat = tabs.find(b => CHAT_LABELS.has(labelOf(b))) || tabs.find(b => !/^codex$/i.test(labelOf(b)))
    if (!chat) return false
    if (chat.getAttribute('aria-selected') === 'true') return true
    chat.click()
    return true
  }
  if (target === 'codex') {
    const btn = tabs.find(b => /^codex$/i.test(labelOf(b)))
    if (btn) {
      if (btn.getAttribute('aria-selected') === 'true') return true
      btn.click()
      return true
    }
    return clickMenuItemByText(/^codex$/i)
  }
  return false
}

function savedViewOf(sessionId) {
  try {
    const raw = window.localStorage.getItem(`dsh.conversation.${sessionId}`)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed.view === 'string' && parsed.view !== '' ? parsed.view : null
  } catch {
    return null
  }
}

const autoDone = new Set()

function tryDefaultCodex(sessionId) {
  if (!sessionId || autoDone.has(sessionId)) return
  if (savedViewOf(sessionId) !== null) {
    autoDone.add(sessionId)
    return
  }
  if (detectActiveView() !== 'chat') return
  if (selectConversationView('codex')) autoDone.add(sessionId)
}

/** 测试/调试用：重置自动切换记忆。 */
export function resetAutoSwitchMemory() {
  autoDone.clear()
}

export function createHeaderSwitch({ prefsStore, getLang }) {
  return function HeaderSwitch(props) {
    const sessionId = props && props.sessionId
    const prefsSnap = React.useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot)
    const [active, setActive] = React.useState(() => detectActiveView())

    React.useEffect(() => {
      const tick = () => {
        const next = detectActiveView()
        setActive(prev => (prev === next ? prev : next))
        if (prefsSnap.defaultMode === 'codex' && next === 'chat') tryDefaultCodex(sessionId)
      }
      tick()
      const timer = window.setInterval(tick, 350)
      return () => window.clearInterval(timer)
    }, [sessionId, prefsSnap.defaultMode])

    if (!prefsSnap.showSwitch) return null
    const t = makeT(typeof getLang === 'function' ? getLang() : detectLang())
    const choose = (target) => {
      selectConversationView(target)
      setActive(target)
    }
    return h(
      'div',
      { className: 'dsx-switch', role: 'group', 'aria-label': t('switch.aria'), title: t('switch.title') },
      h(
        'button',
        {
          type: 'button',
          className: 'dsx-switch-btn',
          'aria-pressed': active === 'chat',
          title: t('switch.originalHint'),
          onClick: () => choose('chat'),
        },
        t('common.original'),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'dsx-switch-btn',
          'aria-pressed': active === 'codex',
          title: t('switch.codexHint'),
          onClick: () => choose('codex'),
        },
        t('common.codex'),
      ),
    )
  }
}
