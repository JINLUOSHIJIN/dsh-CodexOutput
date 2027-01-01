import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'
import semver from 'semver'
import { CSS_TEXT, STYLE_ID } from '../src/client/styles.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'))
const pkg = readJson('package.json')

test('package.json 基本字段与 dsh 声明', () => {
  assert.equal(pkg.name, 'dsh-codex-output')
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.main, './index.js')
  assert.equal(pkg.license, 'MIT')
  assert.equal(pkg.exports['.'], './index.js')
  assert.equal(pkg.exports['./client'], './client.js')
  assert.equal(pkg.exports['./cordis.patch.yml'], undefined)
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.dsh.client.immediately, true)
  for (const dep of [
    '@deepseek-ai/dsh-client-ui-slots',
    '@deepseek-ai/dsh-client-locale',
    '@deepseek-ai/dsh-client-ui-conversation',
    '@deepseek-ai/dsh-client-ui-chat',
  ]) {
    assert.equal(pkg.dsh.client.inject.includes(dep), true, `missing client inject ${dep}`)
  }
  for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'assets/icon-180.png', 'locale/zh.json', 'locale/en.json', 'README.md', 'README.zh.md', 'CHANGELOG.md', 'LICENSE', 'docs/DESIGN.md', 'docs/COMPATIBILITY.md']) {
    assert.equal(fs.existsSync(path.join(root, file)), true, `missing ${file}`)
  }
  for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'assets', 'locale/*.json', 'docs', 'LICENSE']) {
    assert.equal(pkg.files.some(entry => entry === file), true, `files[] missing ${file}`)
  }
})

test('engines.dsh 覆盖 0.3.0-rc.1 ~ 0.3.x 与 0.4.0-rc.1 ~ 0.4.x（含 0.4.1-alpha.1）', () => {
  const range = pkg.engines.dsh
  const satisfies = version => semver.satisfies(version, range, { includePrerelease: true })
  for (const version of ['0.3.0-rc.1', '0.3.0-rc.4', '0.3.0-rc.5', '0.3.0', '0.3.1', '0.3.7', '0.4.0-rc.1', '0.4.0-rc.2', '0.4.0', '0.4.1-alpha.1', '0.4.1', '0.4.2', '0.4.9']) {
    assert.equal(satisfies(version), true, `expected ${version} to be supported`)
  }
  for (const version of ['0.2.9', '0.4.0-alpha.1', '0.5.0-alpha.1', '0.5.0', '1.0.0']) {
    assert.equal(satisfies(version), false, `expected ${version} to be rejected`)
  }
})

test('cordis.patch.yml 只插入一行 bundle 条目且不包含本地路径', () => {
  const patch = fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8')
  assert.match(patch, /-\s*insert:/)
  assert.match(patch, /id:\s*codex-output/)
  assert.match(patch, /name:\s*dsh-codex-output/)
  assert.equal(/[A-Za-z]:[\\/]/.test(patch), false)
})

test('client.js 是合法的 __ModuleLoader__ 工厂并可导出 apply/inject', () => {
  const code = fs.readFileSync(path.join(root, 'client.js'), 'utf8')
  let registration
  const sandbox = {
    window: { __ModuleLoader__: { load(reg) { registration = reg } } },
    console,
    setTimeout,
    clearTimeout,
  }
  vm.createContext(sandbox)
  vm.runInContext(code, sandbox)
  assert.ok(registration, 'factory not registered')
  assert.equal(registration.id, pkg.name)
  const React = {
    createElement: () => null,
    Fragment: 'Fragment',
    memo: component => component,
    useCallback: fn => fn,
    useEffect() {},
    useLayoutEffect() {},
    useMemo: fn => fn(),
    useRef: value => ({ current: value }),
    useState: initial => [typeof initial === 'function' ? initial() : initial, () => {}],
    useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
    useId: () => 'dsx-id',
  }
  const primitives = { MarkdownDelegateProvider: ({ children }) => children ?? null, MarkdownText: () => null }
  const reactDom = { createPortal: node => node, flushSync: fn => fn() }
  const required = []
  const fakeRequire = (spec) => {
    required.push(spec)
    if (spec === 'react') return React
    if (spec === 'react-dom') return reactDom
    if (spec === '@deepseek-ai/dsh-client-ui-primitives') return primitives
    throw new Error(`unexpected external require: ${spec}`)
  }
  const exports = registration.factory(fakeRequire)
  assert.equal(exports.name, 'dsh-codex-output')
  assert.deepEqual([...exports.inject], ['slots', 'locale'])
  assert.equal(typeof exports.apply, 'function')
  assert.equal(typeof exports.applyPrefsToDocument, 'function')
  assert.equal(typeof exports.clearPrefsFromDocument, 'function')
  assert.deepEqual([...new Set(required)].sort(), ['@deepseek-ai/dsh-client-ui-primitives', 'react', 'react-dom'])
})

test('client.js 的 apply 注册三个扩展点且样式注入可清理', () => {
  const code = fs.readFileSync(path.join(root, 'client.js'), 'utf8')
  let registration
  const styles = new Map()
  const attrs = new Map()
  const styleProps = new Map()
  const documentStub = {
    documentElement: {
      lang: 'zh-CN',
      style: {
        setProperty: (k, v) => { styleProps.set(k, String(v)) },
        removeProperty: k => { styleProps.delete(k) },
      },
      setAttribute: (k, v) => { attrs.set(k, String(v)) },
      removeAttribute: k => { attrs.delete(k) },
      getAttribute: k => attrs.get(k) ?? null,
    },
    head: {
      appendChild(el) { styles.set(el.id, el) },
    },
    getElementById: id => styles.get(id) ?? null,
    createElement(tag) {
      const el = { tagName: tag, attrs: {}, id: '', textContent: '', parentNode: null, setAttribute(k, v) { this.attrs[k] = v } }
      return el
    },
  }
  const sandbox = {
    window: { __ModuleLoader__: { load(reg) { registration = reg } } },
    document: documentStub,
    navigator: { language: 'zh-CN' },
    console,
    setTimeout,
    clearTimeout,
    addEventListener() {},
    removeEventListener() {},
  }
  sandbox.window.document = documentStub
  vm.createContext(sandbox)
  vm.runInContext(code, sandbox)
  const React = {
    createElement: () => null, Fragment: 'Fragment', memo: c => c, useCallback: fn => fn,
    useEffect() {}, useLayoutEffect() {}, useMemo: fn => fn(), useRef: v => ({ current: v }),
    useState: v => [typeof v === 'function' ? v() : v, () => {}],
    useSyncExternalStore: (_s, g) => g(), useId: () => 'id',
  }
  const primitives = { MarkdownDelegateProvider: ({ children }) => children ?? null, MarkdownText: () => null }
  const reactDom = { createPortal: node => node }
  const exports = registration.factory(spec => (spec === 'react' ? React : spec === 'react-dom' ? reactDom : spec === '@deepseek-ai/dsh-client-ui-primitives' ? primitives : null))
  const registrations = []
  const effects = []
  const slots = {
    inject(name, callback) {
      const result = callback()
      registrations.push({ slot: name, result })
    },
    register(options, component) {
      return { options, component }
    },
  }
  const locale = {
    register(ns, dicts) { return () => {} },
    bind() { return key => key },
  }
  const ctx = {
    slots,
    locale,
    effect(fn) { effects.push(fn()) },
    get() { return undefined },
  }
  exports.apply(ctx)
  const bySlot = Object.fromEntries(registrations.map(item => [item.slot, item.result.options]))
  assert.equal(bySlot['conversation.view'].id, 'codex')
  assert.equal(bySlot['conversation.view'].order, 1)
  assert.equal(bySlot['conversation.session.header.utilities'].id, 'codex-output-switch')
  assert.equal(bySlot['settings.section'].id, 'codex-output')
  assert.equal(styles.has(STYLE_ID), true)
  assert.equal(styles.get(STYLE_ID).textContent, CSS_TEXT)
  assert.equal(attrs.get('data-dsx-orig-density'), 'native')
  assert.equal(attrs.get('data-dsx-orig-bubble'), 'native')
  assert.equal(attrs.has('data-dsx-orig-width'), false)
  assert.equal(attrs.has('data-dsx-orig-font'), false)
  assert.equal(styleProps.get('--dsx-codex-font-size'), '15px')
  assert.equal(styleProps.get('--dsx-codex-line-height'), '1.75')
  assert.equal(styleProps.get('--dsx-codex-width'), '780px')
  // 清理 effect 会移除样式和属性
  for (const dispose of effects) if (typeof dispose === 'function') dispose()
  assert.equal(attrs.has('data-dsx-orig-density'), false)
  assert.equal(styleProps.has('--dsx-codex-font-size'), false)
  assert.equal(styles.get(STYLE_ID).parentNode, null)
})

test('样式覆盖视图、原版调整、切换与设置页面所需的关键类名', () => {
  for (const token of [
    '.dsx-view', '.dsx-frame', '.dsx-rail', '.dsx-rail-marker', '.dsx-rail-major', '.dsx-rail-hover-tick',
    '.dsx-rail-glow', '.dsx-rail-tip', '.dsx-rail-tip-head', '.dsx-rail-tip-title', '.dsx-rail-tip-pct', '.dsx-rail-tip-text',
    '.dsx-column', '.dsx-flow',
    '.dsx-user-bubble', '.dsx-turn-meta', '.dsx-step-head', '.dsx-step-body', '.dsx-reason-head',
    '.dsx-tool-head', '.dsx-tool-output', '.dsx-answer', '.dsx-md', '.dsx-running', '.dsx-note-head',
    '.dsx-error', '.dsx-tail-actions', '.dsx-older', '.dsx-to-bottom', '.dsx-switch-btn',
    '.dsx-set', '.dsx-card', '.dsx-seg-btn', '.dsx-toggle', '.dsx-range', '.dsx-preview',
    'data-dsx-orig-width="on"', 'data-dsx-orig-font="on"', 'data-dsx-orig-density="compact"',
    'data-dsx-orig-bubble="blue"', ':has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"])',
  ]) {
    assert.equal(CSS_TEXT.includes(token), true, `CSS missing ${token}`)
  }
  const jsFiles = fs.readdirSync(path.join(root, 'src', 'client')).filter(name => name.endsWith('.js'))
  const missing = new Set()
  for (const file of jsFiles) {
    const source = fs.readFileSync(path.join(root, 'src', 'client', file), 'utf8')
    for (const match of source.matchAll(/className:\s*'((?:dsx-[a-z0-9-]+)(?:\s+dsx-[a-z0-9-]+)*)'/g)) {
      for (const cls of match[1].split(/\s+/)) {
        if (!CSS_TEXT.includes(`.${cls}`)) missing.add(cls)
      }
    }
  }
  assert.deepEqual([...missing], [])
  assert.equal(/@import|https?:\/\//.test(CSS_TEXT), false, 'CSS 不应引用外部资源')
})

test('仓库发布文件不包含密钥、本机路径或会话数据', () => {
  const excludedDirs = new Set(['node_modules', '.git', 'release', '.tmp', '.tmp-e2e'])
  const textExt = /\.(js|mjs|json|md|yml|yaml|svg|txt|css)$/i
  const patterns = [
    { name: 'GitHub token', re: /gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{20,}/ },
    { name: 'private key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
    { name: 'AWS key', re: /AKIA[0-9A-Z]{16}/ },
    { name: 'DSH login token', re: /[?&]token=[A-Za-z0-9_-]{30,}/ },
    { name: 'local user path', re: /[A-Za-z]:\\\\Users\\\\[A-Za-z0-9_.-]+/i },
    { name: 'local project path', re: /[A-Za-z]:\\\\Projects-lenovo/i },
    { name: 'local loopback port', re: /127\.0\.0\.1:3081/ },
  ]
  const hits = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (excludedDirs.has(entry.name)) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { walk(full); continue }
      if (!textExt.test(entry.name)) continue
      const text = fs.readFileSync(full, 'utf8')
      for (const { name, re } of patterns) {
        if (re.test(text)) hits.push(`${path.relative(root, full)}: ${name}`)
      }
    }
  }
  walk(root)
  assert.deepEqual(hits, [])
})
