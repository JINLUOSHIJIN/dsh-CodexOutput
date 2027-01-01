import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DEFAULT_PREFS,
  PREFS_STORAGE_KEY,
  answerText,
  buildGroupLabel,
  categoryPhrase,
  clampRatio,
  classifyTool,
  contentText,
  dedupeRailMajors,
  extractToolDetail,
  fileExtLabel,
  formatClock,
  formatDuration,
  formatQuestionReply,
  formatRailPercent,
  formatTurnDuration,
  imageAttachments,
  isAbsolutePath,
  loadPrefs,
  looksLikeFilePath,
  markdownToPlain,
  normalizePrefs,
  pickRailCard,
  pickRailPreview,
  preparingPhrase,
  railMarkdownExcerpt,
  reasoningTexts,
  resolveWorkspacePath,
  runningPhrase,
  sameRailAnchors,
  savePrefs,
  sessionFileAddress,
  snapRailRatio,
  toolDurationMs,
  toolLabel,
  toolOutputText,
  toolStatus,
  turnDurationMs,
} from '../src/client/logic.js'

test('DEFAULT_PREFS 是不可变默认值对象', () => {
  assert.equal(Object.isFrozen(DEFAULT_PREFS), true)
  assert.equal(DEFAULT_PREFS.defaultMode, 'original')
  assert.equal(DEFAULT_PREFS.showSwitch, true)
  assert.equal(DEFAULT_PREFS.codex.fontSize, 15)
  assert.equal(DEFAULT_PREFS.codex.streamMode, 'smooth')
  assert.equal(DEFAULT_PREFS.codex.showRail, false)
  assert.equal(DEFAULT_PREFS.codex.railOffset, 8)
  assert.equal(DEFAULT_PREFS.original.fontSize, 100)
  assert.equal(DEFAULT_PREFS.original.contentWidth, 0)
})

test('normalizePrefs 对空值/坏值回退默认并夹取范围', () => {
  assert.deepEqual(normalizePrefs(null), normalizePrefs({}))
  assert.deepEqual(normalizePrefs('broken'), normalizePrefs({}))
  assert.deepEqual(normalizePrefs([]), normalizePrefs({}))

  const normalized = normalizePrefs({
    defaultMode: 'weird',
    showSwitch: 'yes',
    codex: {
      fontFamily: 'comic',
      fontSize: 99,
      lineHeight: 0.1,
      contentWidth: 99999,
      showRail: 1,
      railOffset: 9999,
      defaultExpandGroups: true,
      reasoning: 'nope',
      summaryStyle: 'compact',
      streamMode: 'typewriter',
      typewriterCps: 999,
      showCopy: false,
      userBubble: 'neutral',
    },
    original: {
      fontSize: 10,
      contentWidth: 300,
      density: 'huge',
      userBubble: 'blue',
      dimProcess: true,
    },
  })
  assert.equal(normalized.defaultMode, 'original')
  assert.equal(normalized.showSwitch, true)
  assert.equal(normalized.codex.fontFamily, 'theme')
  assert.equal(normalized.codex.fontSize, 19)
  assert.equal(normalized.codex.lineHeight, 1.45)
  assert.equal(normalized.codex.contentWidth, 1040)
  assert.equal(normalized.codex.showRail, false)
  assert.equal(normalized.codex.railOffset, 240)
  assert.equal(normalized.codex.defaultExpandGroups, true)
  assert.equal(normalized.codex.reasoning, 'collapsed')
  assert.equal(normalized.codex.summaryStyle, 'compact')
  assert.equal(normalized.codex.streamMode, 'typewriter')
  assert.equal(normalized.codex.typewriterCps, 240)
  assert.equal(normalized.codex.showCopy, false)
  assert.equal(normalized.codex.userBubble, 'neutral')
  assert.equal(normalized.original.fontSize, 85)
  assert.equal(normalized.original.contentWidth, 0)
  assert.equal(normalized.original.density, 'native')
  assert.equal(normalized.original.userBubble, 'blue')
  assert.equal(normalized.original.dimProcess, true)
})

test('normalizePrefs 把有效但过小的原版宽度视为跟随原生，并保留合法预设', () => {
  assert.equal(normalizePrefs({ original: { contentWidth: 520 } }).original.contentWidth, 0)
  assert.equal(normalizePrefs({ original: { contentWidth: 0 } }).original.contentWidth, 0)
  assert.equal(normalizePrefs({ original: { contentWidth: 560 } }).original.contentWidth, 560)
  assert.equal(normalizePrefs({ original: { contentWidth: 2000 } }).original.contentWidth, 1200)
  assert.equal(normalizePrefs({ codex: { fontSize: 15.5 } }).codex.fontSize, 15.5)
  assert.equal(normalizePrefs({ codex: { lineHeight: 1.8 } }).codex.lineHeight, 1.8)
  assert.equal(normalizePrefs({ defaultMode: 'codex' }).defaultMode, 'codex')
  // 刻度轨水平位置：0–240px，按 4px 取整，坏值回退默认 8px
  assert.equal(normalizePrefs({ codex: { railOffset: -20 } }).codex.railOffset, 0)
  assert.equal(normalizePrefs({ codex: { railOffset: 31 } }).codex.railOffset, 32)
  assert.equal(normalizePrefs({ codex: { railOffset: 'bad' } }).codex.railOffset, 8)
  assert.equal(normalizePrefs({ codex: { railOffset: 240 } }).codex.railOffset, 240)
})

test('loadPrefs / savePrefs 使用 localStorage 并容错', () => {
  const map = new Map()
  const storage = {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)) },
  }
  assert.deepEqual(loadPrefs(storage), normalizePrefs(null))
  const desired = normalizePrefs({ defaultMode: 'codex', codex: { fontSize: 17, showRail: false } })
  assert.equal(savePrefs(storage, desired), true)
  assert.equal(map.has(PREFS_STORAGE_KEY), true)
  assert.deepEqual(loadPrefs(storage), desired)
  map.set(PREFS_STORAGE_KEY, '{bad json')
  assert.deepEqual(loadPrefs(storage), normalizePrefs(null))
  assert.equal(loadPrefs(undefined).codex.fontSize, 15)
  assert.equal(savePrefs(null, desired), false)
  const throwing = { getItem() { throw new Error('denied') }, setItem() { throw new Error('denied') } }
  assert.deepEqual(loadPrefs(throwing), normalizePrefs(null))
  assert.equal(savePrefs(throwing, desired), false)
})

test('formatDuration / formatTurnDuration / formatClock', () => {
  assert.equal(formatDuration(undefined), '')
  assert.equal(formatDuration(-5), '')
  assert.equal(formatDuration(0), '1秒')
  assert.equal(formatDuration(900), '1秒')
  assert.equal(formatDuration(12_400), '12秒')
  assert.equal(formatDuration(59_600), '1分')
  assert.equal(formatDuration(60_000), '1分')
  assert.equal(formatDuration(94_000), '1分34秒')
  assert.equal(formatDuration(3_600_000), '1小时')
  assert.equal(formatDuration(7_500_000), '2小时5分')
  assert.equal(formatDuration(94_000, 'en'), '1m 34s')
  assert.equal(formatDuration(12_400, 'en-US'), '12s')
  assert.equal(formatDuration(7_500_000, 'en'), '2h 5m')
  assert.equal(formatTurnDuration(94_000), '用时 1分34秒')
  assert.equal(formatTurnDuration(-1), '')
  assert.equal(formatTurnDuration(94_000, 'en'), 'Took 1m 34s')
  const ts = new Date(2027, 0, 1, 9, 5, 0).getTime()
  assert.equal(formatClock(ts), '09:05')
  assert.equal(formatClock('bad'), '')
})

test('turnDurationMs 只在起止时间都已知时返回耗时', () => {
  assert.equal(turnDurationMs(null), null)
  assert.equal(turnDurationMs({ start: { time: 1000 }, end: undefined }), null)
  assert.equal(turnDurationMs({ start: undefined, end: { time: 2000 } }), null)
  assert.equal(turnDurationMs({ start: { time: 1000 }, end: { time: 2500 } }), 1500)
  assert.equal(turnDurationMs({ start: { time: 3000 }, end: { time: 1000 } }), 0)
})

test('类别短语与运行/准备文案（中英文）', () => {
  assert.equal(categoryPhrase('commands', 2), '已运行 2 条命令')
  assert.equal(categoryPhrase('read', 3), '已读取 3 个文件')
  assert.equal(categoryPhrase('unknown-kind', 4), '已调用 4 次工具')
  assert.equal(categoryPhrase('commands', 2, 'en'), 'Ran 2 commands')
  assert.equal(categoryPhrase('read', 3, 'en'), 'Read 3 files')
  assert.equal(runningPhrase('commands'), '正在运行命令')
  assert.equal(runningPhrase('unknown'), '正在调用工具')
  assert.equal(runningPhrase('edit', 'en'), 'Editing files')
  assert.equal(preparingPhrase('read'), '准备读取文件')
  assert.equal(preparingPhrase('read', 'en'), 'Preparing to read')
})

test('buildGroupLabel 已结束分组：计数式、精简式、多类别与空类别', () => {
  const closed = true
  assert.deepEqual(buildGroupLabel({ counts: [{ kind: 'commands', count: 2 }] }, closed), {
    label: '已运行 2 条命令', kind: 'commands', detail: '', live: false,
  })
  assert.equal(buildGroupLabel({ counts: [{ kind: 'read', count: 6 }, { kind: 'commands', count: 2 }] }, closed).label, '已读取 6 个文件，已运行 2 条命令')
  assert.equal(
    buildGroupLabel({ counts: [{ kind: 'edit', count: 2 }, { kind: 'read', count: 2 }, { kind: 'search', count: 1 }] }, closed).label,
    '已编辑 2 个文件，已读取 2 个文件 等',
  )
  assert.equal(buildGroupLabel({ counts: [] }, closed).label, '已完成分析')
  assert.equal(buildGroupLabel(null, closed).label, '已完成分析')
  assert.equal(buildGroupLabel({ counts: [{ kind: 'commands', count: 2 }] }, closed, { summaryStyle: 'compact' }).label, '已完成 2 步操作')
  assert.equal(
    buildGroupLabel({ counts: [{ kind: 'read', count: 3 }, { kind: 'commands', count: 2 }] }, closed, { summaryStyle: 'compact' }).label,
    '已完成 5 步操作',
  )
  assert.equal(buildGroupLabel({ counts: [{ kind: 'read', count: 6 }, { kind: 'commands', count: 2 }] }, closed, null, 'en').label, 'Read 6 files, Ran 2 commands')
})

test('buildGroupLabel 运行中分组：实时类别、详情与准备状态', () => {
  const open = false
  const running = buildGroupLabel({ counts: [{ kind: 'commands', count: 1 }], running: 'commands', runningDetail: 'pnpm test' }, open)
  assert.deepEqual(running, { label: '正在运行命令', kind: 'commands', detail: 'pnpm test', live: true })
  const preparing = buildGroupLabel({ running: 'edit', preparing: true }, open)
  assert.equal(preparing.label, '准备编辑文件')
  assert.equal(preparing.live, true)
  const thinking = buildGroupLabel({ counts: [] }, open)
  assert.deepEqual(thinking, { label: '正在思考…', kind: 'thinking', detail: '', live: true })
  assert.equal(buildGroupLabel({ running: 'tools' }, open, null, 'en').label, 'Calling a tool')
})

test('classifyTool / toolLabel 与原生分类一致', () => {
  assert.equal(classifyTool('read'), 'read')
  assert.equal(classifyTool('read_image'), 'readImage')
  assert.equal(classifyTool('grep'), 'search')
  assert.equal(classifyTool('subagent_inspect'), 'search')
  assert.equal(classifyTool('terminal_inspect'), 'search')
  assert.equal(classifyTool('write'), 'write')
  assert.equal(classifyTool('apply_patch'), 'edit')
  assert.equal(classifyTool('pwsh'), 'commands')
  assert.equal(classifyTool('terminal_send'), 'commands')
  assert.equal(classifyTool('write_stdin'), 'commands')
  assert.equal(classifyTool('run_code'), 'code')
  assert.equal(classifyTool('web_search'), 'webSearch')
  assert.equal(classifyTool('web_fetch'), 'webFetch')
  assert.equal(classifyTool('subagent_codex'), 'subagents')
  assert.equal(classifyTool('todo_write'), 'plan')
  assert.equal(classifyTool('ask_user_question'), 'questions')
  assert.equal(classifyTool('mcp.read'), 'tools')
  assert.equal(classifyTool('functions.read'), 'tools')
  assert.equal(classifyTool(undefined), 'tools')
  assert.equal(toolLabel('bash'), '运行命令')
  assert.equal(toolLabel('read'), '读取文件')
  assert.equal(toolLabel('bash', 'en'), 'Run command')
  assert.equal(toolLabel('weird_tool'), '调用工具')
})

test('extractToolDetail 优先读取 PartialArguments 文本，再回退 argsRaw JSON', () => {
  const args = {
    text(key) {
      if (key === 'description') return '  Run   focused tests '
      if (key === 'command') return 'pnpm test'
      return undefined
    },
  }
  assert.equal(extractToolDetail({ args }), 'Run focused tests')
  assert.equal(extractToolDetail({ argsRaw: '{"file_path":"src/app.ts","path":"x"}' }), 'src/app.ts')
  assert.equal(extractToolDetail({ call: { argsRaw: '{"queries":["React hooks","external store"]}' } }), 'React hooks, external store')
  assert.equal(extractToolDetail({ call: { argsRaw: '{"description":"Title","command":"ls"}' } }), 'Title')
  assert.equal(extractToolDetail({ argsRaw: '{"command":42,"path":"src/app.ts"}' }), 'src/app.ts')
  assert.equal(extractToolDetail({ argsRaw: '{broken' }), '')
  assert.equal(extractToolDetail(null), '')
  assert.equal(extractToolDetail({ argsRaw: '{"command":"' + 'x'.repeat(300) + '"}' }, 40).length, 40)
})

test('toolStatus / toolOutputText / toolDurationMs', () => {
  assert.equal(toolStatus(null), 'running')
  assert.equal(toolStatus({ phase: 'preparing' }), 'running')
  assert.equal(toolStatus({ phase: 'start' }), 'running')
  assert.equal(toolStatus({ kind: 'tool-result', isError: false }), 'ok')
  assert.equal(toolStatus({ kind: 'tool-result', isError: true }), 'error')
  assert.equal(toolOutputText({ content: [{ type: 'text', text: 'a' }, { type: 'image' }, { type: 'text', text: 'b' }] }), 'a\nb')
  assert.equal(toolOutputText({}), '')
  const long = toolOutputText({ content: [{ type: 'text', text: 'y'.repeat(50) }] }, 20)
  assert.equal(long.length, 20)
  assert.equal(toolDurationMs({ callTime: 1000, time: 2500 }), 1500)
  assert.equal(toolDurationMs({ callTime: null, time: 2500 }), null)
})

test('会话内容辅助函数', () => {
  assert.equal(contentText([{ type: 'text', text: '你好' }, { type: 'image' }, { type: 'text', text: '世界' }]), '你好\n世界')
  assert.equal(contentText('plain'), 'plain')
  assert.equal(contentText(undefined), '')
  const blocks = [
    { kind: 'reasoning', text: '想一想' },
    { kind: 'text', text: ' 回答一 ' },
    { kind: 'tool-call', name: 'bash' },
    { kind: 'image', attachment: { id: 'img-1' } },
    { kind: 'text', text: '回答二' },
  ]
  assert.equal(answerText(blocks), '回答一\n\n回答二')
  assert.deepEqual(reasoningTexts(blocks), ['想一想'])
  assert.deepEqual(imageAttachments(blocks), [{ id: 'img-1' }])
  assert.equal(markdownToPlain('# 标题\n\n- **粗体** 和 `code` 与 [链接](https://example.com)\n\n```js\nconst a = 1\n```'), '标题\n• 粗体 和 code 与 链接 (https://example.com)\n\nconst a = 1')
  assert.equal(markdownToPlain(null), '')
})

test('formatQuestionReply 把问答批处理整理为可读文本', () => {
  const data = {
    outcome: 'answered',
    questions: [
      { id: 'github_sudo', header: '需要你本人确认', question: '是否继续？' },
      { id: 'q2', question: '选择语言' },
      { id: 'q3', question: '备注' },
    ],
    answers: [
      { id: 'github_sudo', selected: ['已完成确认，继续'] },
      { id: 'q2', selected: [] },
      { id: 'q3', selected: ['中文'], custom: '补充说明' },
    ],
    text: 'raw',
  }
  assert.deepEqual(formatQuestionReply(data), [
    { header: '需要你本人确认', question: '是否继续？', answer: '已完成确认，继续' },
    { header: '', question: '选择语言', answer: '已跳过' },
    { header: '', question: '备注', answer: '中文、补充说明' },
  ])
  assert.equal(formatQuestionReply(data, 'en')[1].answer, 'Skipped')
  assert.equal(formatQuestionReply(data, 'en')[2].answer, '中文, 补充说明')
  assert.deepEqual(formatQuestionReply({ questions: [], answers: [], text: ' 纯文本 ' }), [{ header: '', question: '', answer: '纯文本' }])
  assert.deepEqual(formatQuestionReply({ questions: [], answers: [], text: '' }), [])
  assert.deepEqual(formatQuestionReply(null), [])
  // header 与 question 相同时不重复显示
  assert.equal(formatQuestionReply({ questions: [{ id: 'a', header: '同名', question: '同名' }], answers: [{ id: 'a', selected: ['好'] }] })[0].header, '')
})

test('looksLikeFilePath / fileExtLabel', () => {
  for (const value of ['tools/release/preflight.mjs', 'package.json', 'src\\client\\view.js', 'C:/repo/a.ts', './README.md', 'docs/DESIGN.md']) {
    assert.equal(looksLikeFilePath(value), true, value)
  }
  for (const value of ['', 'hello world', 'foo', 'https://example.com/a.js', 'npm.cmd run build', 'a'.repeat(300) + '/x.ts', null, 42]) {
    assert.equal(looksLikeFilePath(value), false, String(value))
  }
  assert.equal(fileExtLabel('tools/release/preflight.mjs'), 'mjs')
  assert.equal(fileExtLabel('package.json'), 'json')
  assert.equal(fileExtLabel('noext'), '')
})

test('路径解析与文件地址编码', () => {
  assert.equal(isAbsolutePath('/usr/local/a.ts'), true)
  assert.equal(isAbsolutePath('C:\\repo\\a.ts'), true)
  assert.equal(isAbsolutePath('src/a.ts'), false)
  assert.equal(resolveWorkspacePath('/work/proj', 'src/a.ts'), '/work/proj/src/a.ts')
  assert.equal(resolveWorkspacePath('C:\\work\\proj', './src/a.ts'), 'C:\\work\\proj\\src/a.ts')
  assert.equal(resolveWorkspacePath('C:\\work\\proj', 'D:/other/a.ts'), 'D:/other/a.ts')
  assert.equal(resolveWorkspacePath(undefined, 'src/a.ts'), 'src/a.ts')
  assert.equal(
    sessionFileAddress('session-1', 'C:\\work\\proj\\src\\my file.ts'),
    'dsh-resource://file/session/session-1/C:/work/proj/src/my%20file.ts',
  )
  assert.equal(sessionFileAddress('s', 'a b/c#d?.ts'), 'dsh-resource://file/session/s/a%20b/c%23d%3F.ts')
})

test('loadPrefs 将旧版刻度线偏好迁移为默认隐藏', () => {
  const map = new Map([[PREFS_STORAGE_KEY, JSON.stringify({ version: 1, codex: { showRail: true } })]])
  const storage = {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
  }
  const prefs = loadPrefs(storage)
  assert.equal(prefs.codex.showRail, false)
  assert.equal(JSON.parse(map.get(PREFS_STORAGE_KEY)).version, 2)
})

test('刻度轨：clampRatio 与 formatRailPercent', () => {
  assert.equal(clampRatio(-0.4), 0)
  assert.equal(clampRatio(0.42), 0.42)
  assert.equal(clampRatio(1.9), 1)
  assert.equal(clampRatio(Number.NaN), 0)
  assert.equal(clampRatio(undefined), 0)
  assert.equal(formatRailPercent(0), '0%')
  assert.equal(formatRailPercent(0.424), '42%')
  assert.equal(formatRailPercent(0.425), '43%')
  assert.equal(formatRailPercent(1.2), '100%')
  assert.equal(formatRailPercent(-1), '0%')
})

test('刻度轨：snapRailRatio 只在靠近主刻度时吸附', () => {
  const anchors = [
    { key: '0:user', ratio: 0.12, major: true, kind: 'user' },
    { key: '1:answer', ratio: 0.2, major: false, kind: 'answer' },
    { key: '2:user', ratio: 0.55, major: true, kind: 'user' },
  ]
  const near = snapRailRatio(anchors, 0.13)
  assert.equal(near.ratio, 0.12)
  assert.equal(near.anchor.key, '0:user')
  const far = snapRailRatio(anchors, 0.4)
  assert.equal(far.ratio, 0.4)
  assert.equal(far.anchor, null)
  // 非主刻度不参与吸附
  const nonMajor = snapRailRatio(anchors, 0.2)
  assert.equal(nonMajor.anchor, null)
  assert.equal(nonMajor.ratio, 0.2)
  // 阈值边界与自定义阈值
  assert.equal(snapRailRatio(anchors, 0.12 + 0.022).anchor.key, '0:user')
  assert.equal(snapRailRatio(anchors, 0.12 + 0.023).anchor, null)
  assert.equal(snapRailRatio(anchors, 0.54, 0.05).anchor.key, '2:user')
  // 空锚点与越界输入
  assert.deepEqual(snapRailRatio([], 0.3), { ratio: 0.3, anchor: null })
  assert.deepEqual(snapRailRatio(null, 2), { ratio: 1, anchor: null })
  const single = snapRailRatio([{ key: 'a', ratio: 1, major: true }], 0.995)
  assert.equal(single.ratio, 1)
})

test('刻度轨：pickRailPreview 取目标位置之前最近的行', () => {
  const rows = [
    { key: 'u1', kind: 'user', top: 10, title: '你的消息', text: '第一条' },
    { key: 'a1', kind: 'answer', top: 120, title: '回答', text: '回答一' },
    { key: 's1', kind: 'step', top: 480, title: '过程步骤', text: '已运行 2 条命令' },
    { key: 'u2', kind: 'user', top: 600, title: '你的消息', text: '第二条' },
  ]
  assert.equal(pickRailPreview(rows, 0).key, 'u1')
  assert.equal(pickRailPreview(rows, 10).key, 'u1')
  assert.equal(pickRailPreview(rows, 119).key, 'u1')
  assert.equal(pickRailPreview(rows, 120).key, 'a1')
  assert.equal(pickRailPreview(rows, 500).key, 's1')
  assert.equal(pickRailPreview(rows, 99999).key, 'u2')
  // 乱序输入时仍按 top 选择
  const shuffled = [rows[3], rows[1], rows[0], rows[2]]
  assert.equal(pickRailPreview(shuffled, 300).key, 'a1')
  assert.equal(pickRailPreview([], 10), null)
  assert.equal(pickRailPreview(null, 10), null)
  assert.equal(pickRailPreview([{ key: 'x', top: 5 }, { key: 'y', top: 50 }], Number.NaN).key, 'x')
})

test('刻度轨：sameRailAnchors 比较锚点集合', () => {
  const a = [{ key: '0:user', kind: 'user', major: true, turn: 1, top: 10, ratio: 0.1, title: 't', text: 'x', md: '' }]
  const b = [{ ...a[0] }]
  assert.equal(sameRailAnchors(a, a), true)
  assert.equal(sameRailAnchors(a, b), true)
  assert.equal(sameRailAnchors(a, [{ ...a[0], top: 11 }]), false)
  assert.equal(sameRailAnchors(a, [{ ...a[0], text: 'y' }]), false)
  assert.equal(sameRailAnchors(a, [{ ...a[0], md: '# h' }]), false)
  assert.equal(sameRailAnchors(a, [{ ...a[0], major: false }]), false)
  assert.equal(sameRailAnchors(a, []), false)
  assert.equal(sameRailAnchors(null, []), false)
  assert.equal(sameRailAnchors([], []), true)
})

test('刻度轨：railMarkdownExcerpt 去掉代码块/图片并截断', () => {
  const raw = '# 标题\n\n第一段 **重点**。\n\n```js\nconsole.log(1)\n```\n\n![图](a.png)\n\n- 条目一\n- 条目二'
  const excerpt = railMarkdownExcerpt(raw)
  assert.equal(excerpt.includes('console.log'), false)
  assert.equal(excerpt.includes('a.png'), false)
  assert.match(excerpt, /^# 标题/)
  assert.match(excerpt, /- 条目一/)
  const cut = railMarkdownExcerpt(`${'甲'.repeat(40)}\n${'乙'.repeat(200)}`, 100)
  assert.equal(cut.endsWith('…'), true)
  assert.equal(cut.length <= 101, true)
  assert.equal(railMarkdownExcerpt('', 100), '')
  assert.equal(railMarkdownExcerpt(null), '')
  assert.equal(railMarkdownExcerpt('```\nunclosed'), '')
})

test('刻度轨：pickRailCard 将悬停行归并到所在轮次的提问与回答', () => {
  const anchors = [
    { key: '0:user', kind: 'user', major: true, turn: 1, top: 10, title: '你的消息', text: '帮我做 A', md: '' },
    { key: '1:step', kind: 'step', major: false, turn: 1, top: 60, title: '过程步骤', text: '已运行 2 条命令', md: '' },
    { key: '2:answer', kind: 'answer', major: false, turn: 1, top: 120, title: '回答', text: 'A 已完成', md: '## 完成\n\n- 步骤一' },
    { key: '3:user', kind: 'user', major: true, turn: 2, top: 200, title: '你的消息', text: '继续 B', md: '' },
    { key: '4:answer', kind: 'answer', major: false, turn: 2, top: 260, title: '回答', text: 'B 进行中', md: 'B 正文' },
  ]
  const fromUser = pickRailCard(anchors, anchors[0])
  assert.equal(fromUser.prompt, '帮我做 A')
  assert.equal(fromUser.lead, 'A 已完成')
  assert.equal(fromUser.markdown, '## 完成\n\n- 步骤一')
  assert.equal(fromUser.answer.key, '2:answer')
  const fromStep = pickRailCard(anchors, anchors[1])
  assert.equal(fromStep.answer.key, '2:answer')
  const fromNextUser = pickRailCard(anchors, anchors[3])
  assert.equal(fromNextUser.prompt, '继续 B')
  assert.equal(fromNextUser.markdown, 'B 正文')
  const loose = pickRailCard(anchors, { key: 'x', kind: 'note', turn: 0, title: '提示', text: '上下文已压缩', md: '' })
  assert.equal(loose.prompt, '提示')
  assert.equal(loose.lead, '上下文已压缩')
  assert.equal(loose.markdown, '')
  assert.equal(pickRailCard(anchors, null), null)
  // 只有提问、尚无回答的轮次
  const onlyPrompt = pickRailCard([anchors[3]], anchors[3])
  assert.equal(onlyPrompt.prompt, '继续 B')
  assert.equal(onlyPrompt.lead, '继续 B')
  assert.equal(onlyPrompt.markdown, '')
})

test('刻度轨：dedupeRailMajors 在重叠比例上保留最新轮次主刻度', () => {
  const list = [
    { key: 'a', kind: 'user', major: true, isPrompt: true, turn: 1, ratio: 0, text: 'A' },
    { key: 'b', kind: 'user', major: true, isPrompt: true, turn: 2, ratio: 0.1, text: 'B' },
    { key: 'c', kind: 'user', major: true, isPrompt: true, turn: 3, ratio: 0.1, text: 'C' },
    { key: 'd', kind: 'user', major: false, isPrompt: false, turn: 3, ratio: 0.1, text: 'C2' },
    { key: 'e', kind: 'user', major: true, isPrompt: true, turn: 4, ratio: 0.5, text: 'D' },
  ]
  dedupeRailMajors(list)
  assert.deepEqual(list.filter(item => item.major).map(item => item.key), ['a', 'c', 'e'])
  assert.equal(list[1].isPrompt, true)
  assert.equal(list[1].turn, 2)
  assert.equal(list[2].major, true)
  // 仍能通过 isPrompt 找到被取消主刻度标记的轮次提问
  const card = pickRailCard(list, { key: 'x', kind: 'answer', turn: 2, top: 600, title: '回答', text: '答复', md: '' })
  assert.equal(card.prompt, 'B')
  assert.equal(card.lead, '答复')
})
