/**
 * 偏好设置响应式存储：持久化到 localStorage，支持跨标签页同步。
 * 这个模块只被浏览器端使用；Node 测试可以传入假的 storage 与 window。
 */
import { loadPrefs, normalizePrefs, savePrefs } from './logic.js'

export function createPrefsStore(env = {}) {
  const win = env.window ?? (typeof window !== 'undefined' ? window : undefined)
  const storage = env.storage ?? (() => {
    try { return win?.localStorage } catch { return undefined }
  })()
  let state = loadPrefs(storage)
  const listeners = new Set()
  let revision = 0

  const emit = () => {
    revision += 1
    for (const listener of [...listeners]) {
      try { listener() } catch { /* 单个订阅者失败不影响其它订阅者 */ }
    }
  }

  const setState = (next) => {
    const normalized = normalizePrefs(next)
    state = normalized
    savePrefs(storage, normalized)
    emit()
  }

  return {
    getSnapshot: () => state,
    getRevision: () => revision,
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    /** 合并式更新：深合并顶层字段。 */
    update(patch) {
      const src = patch && typeof patch === 'object' ? patch : {}
      setState({
        ...state,
        ...src,
        codex: src.codex ? { ...state.codex, ...src.codex } : state.codex,
        original: src.original ? { ...state.original, ...src.original } : state.original,
      })
    },
    /** 恢复全部默认值。 */
    reset() {
      setState(null)
    },
    /** 从外部存储重新读取（跨标签页同步或调试用）。 */
    reload() {
      state = loadPrefs(storage)
      emit()
    },
  }
}

/** 在浏览器中监听 storage 事件，实现多标签页同步。 */
export function bindStorageSync(store, win) {
  if (!win || typeof win.addEventListener !== 'function') return () => {}
  const onStorage = (event) => {
    if (event && typeof event.key === 'string' && event.key !== 'dsh.codex-output.prefs.v1' && event.key !== null) return
    store.reload()
  }
  win.addEventListener('storage', onStorage)
  return () => win.removeEventListener('storage', onStorage)
}
