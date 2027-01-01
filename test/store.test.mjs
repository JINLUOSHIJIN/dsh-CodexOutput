import test from 'node:test'
import assert from 'node:assert/strict'
import { createPrefsStore, bindStorageSync } from '../src/client/store.js'
import { PREFS_STORAGE_KEY } from '../src/client/logic.js'

function makeStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    map,
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)) },
    removeItem: key => { map.delete(key) },
  }
}

function makeWindow() {
  const listeners = new Map()
  return {
    addEventListener(type, fn) { listeners.set(type, [...(listeners.get(type) || []), fn]) },
    removeEventListener(type, fn) { listeners.set(type, (listeners.get(type) || []).filter(f => f !== fn)) },
    dispatch(type, event) { for (const fn of listeners.get(type) || []) fn(event) },
    listeners,
  }
}

test('createPrefsStore：默认值、订阅通知与持久化', () => {
  const storage = makeStorage()
  const store = createPrefsStore({ storage })
  assert.equal(store.getSnapshot().codex.fontSize, 15)
  let calls = 0
  const unsubscribe = store.subscribe(() => { calls += 1 })
  store.update({ codex: { fontSize: 17 } })
  assert.equal(store.getSnapshot().codex.fontSize, 17)
  assert.equal(store.getSnapshot().codex.showRail, false)
  assert.equal(calls, 1)
  const saved = JSON.parse(storage.map.get(PREFS_STORAGE_KEY))
  assert.equal(saved.codex.fontSize, 17)
  store.update({ defaultMode: 'codex', original: { density: 'compact' } })
  assert.equal(store.getSnapshot().defaultMode, 'codex')
  assert.equal(store.getSnapshot().original.density, 'compact')
  assert.equal(store.getSnapshot().original.fontSize, 100)
  assert.equal(calls, 2)
  store.reset()
  assert.equal(store.getSnapshot().codex.fontSize, 15)
  assert.equal(store.getSnapshot().defaultMode, 'original')
  assert.equal(calls, 3)
  unsubscribe()
  store.update({ showSwitch: false })
  assert.equal(calls, 3)
  assert.equal(store.getSnapshot().showSwitch, false)
})

test('createPrefsStore：损坏的存储回退默认值，坏更新被归一化', () => {
  const storage = makeStorage({ [PREFS_STORAGE_KEY]: '{oops' })
  const store = createPrefsStore({ storage })
  assert.equal(store.getSnapshot().codex.fontSize, 15)
  store.update({ codex: { fontSize: 999, streamMode: 'bogus' } })
  assert.equal(store.getSnapshot().codex.fontSize, 19)
  assert.equal(store.getSnapshot().codex.streamMode, 'smooth')
})

test('bindStorageSync：其它标签页更新偏好时重新加载', () => {
  const storage = makeStorage()
  const win = makeWindow()
  const store = createPrefsStore({ storage })
  const unbind = bindStorageSync(store, win)
  let calls = 0
  store.subscribe(() => { calls += 1 })
  storage.map.set(PREFS_STORAGE_KEY, JSON.stringify({ codex: { fontSize: 18 } }))
  win.dispatch('storage', { key: PREFS_STORAGE_KEY })
  assert.equal(store.getSnapshot().codex.fontSize, 18)
  assert.equal(calls, 1)
  // 其它 key 的 storage 事件不触发重载
  win.dispatch('storage', { key: 'unrelated-key' })
  assert.equal(calls, 1)
  unbind()
  win.dispatch('storage', { key: PREFS_STORAGE_KEY })
  assert.equal(calls, 1)
  assert.equal(bindStorageSync(store, undefined)(), undefined)
})
