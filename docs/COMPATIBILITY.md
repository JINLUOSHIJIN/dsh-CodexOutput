# 兼容性验证记录

## 声明范围

```json
"engines": { "dsh": ">=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0", "node": ">=24" }
```

- 向下覆盖 `0.3.0-rc.1` 至所有 `0.3.x`（含预发布）；
- 向上覆盖 `0.4.0-rc.1`、`0.4.1-alpha.1` 及后续所有 `0.4.x`（含预发布与正式版）；
- 不覆盖 `0.4.0-alpha.*` / `0.4.0-beta.*`（早于 `0.4.0-rc.1`）与 `0.5.0+`。

宿主用 `semver.satisfies(runtimeVersion, engines.dsh, { includePrerelease: true })` 校验（见 `@deepseek-ai/dsh-app-boot` 的 `evaluatePluginCompatibility`）。
单元测试 `test/package.test.mjs` 对下列版本做了断言：`0.3.0-rc.1`、`0.3.0-rc.4`、`0.3.0-rc.5`、`0.3.0`、`0.3.1`、`0.3.7`、`0.4.0-rc.1`、`0.4.0-rc.2`、`0.4.0`、`0.4.1-alpha.1`、`0.4.1`、`0.4.2`、`0.4.9` 通过；`0.2.9`、`0.4.0-alpha.1`、`0.5.0-alpha.1`、`0.5.0`、`1.0.0` 拒绝。

## 逐版本实测矩阵

验证方式：每个版本使用独立的 `DSH_HOME` 与全新的 Web profile，通过该版本自带的 `dsh plugin --profile web add <本插件目录>` 安装；
启动该版本的 `dsh web`，用真实的 Edge（Chromium）无头浏览器完成端到端操作。
会话由本地 mock Anthropic Messages 流式服务驱动（不访问外网、不消耗真实额度），覆盖真实的思考 / 工具调用 / 回答流式输出。

下表为 0.1.x 系列完成的逐版本基础验证；0.2.0 的刻度轨交互复测见随后的小节。

| DSH 版本 | 安装照常通过 | 启动图含插件 | 原生 → Codex 切换 | Codex 视图渲染 | 步骤展开（工具/思考） | 切回原版 | 设置页 | 控制台错误 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `0.3.0-rc.1` | ✅ | ✅ | ✅ | ✅ 5 行 / 1 分组 / 1 回答 | ✅ 1 工具 + 2 思考 | ✅ | ✅ 21 项 / 4 卡片 | 无 |
| `0.3.0-rc.4` | ✅ | ✅ | ✅ | ✅ 完整长会话（12 行 / 3 分组 / 2 回答） | ✅ 28 工具 + 24 思考 | ✅ | ✅ | 无 |
| `0.3.0-rc.5` | ✅ | ✅ | ✅ | ✅ 5 行 / 1 分组 / 1 回答 | ✅ 1 工具 + 2 思考 | ✅ | ✅ 21 项 / 4 卡片 | 无 |
| `0.4.0-rc.1` | ✅ | ✅ | ✅ | ✅ 5 行 / 1 分组 / 1 回答 | ✅ 1 工具 + 2 思考 | ✅ | ✅ 21 项 / 4 卡片 | 无 |
| `0.4.0-rc.2` | ✅ | ✅ | ✅ | ✅ 5 行 / 1 分组 / 1 回答 | ✅ 1 工具 + 2 思考 | ✅ | ✅ 21 项 / 4 卡片 | 无 |
| `0.4.1-alpha.1` | ✅ | ✅ | ✅ | ✅ 5 行 / 1 分组 / 1 回答 | ✅ 1 工具 + 2 思考 | ✅ | ✅ 21 项 / 4 卡片 | 无 |

（`0.4.1-alpha.1` 宿主自身启动时 stderr 有 2 条与插件无关的 warning：`approval` / `permission` 缺少 `systemPrompt` 而 pending，不影响本插件。）

### `0.2.0` 刻度轨与预览卡片交互验证

0.2.0 在隔离 `DSH_HOME`（复用同一 profile 链接安装的本插件源码）中，用真实 Edge 无头浏览器在以下三个版本上重新完成端到端验证：`0.3.0-rc.4`、`0.4.0-rc.1`、`0.4.1-alpha.1`。测试会话分为真实会话副本（0.4.x 兼容性）与纯合成演示会话（全部为虚构文案，无真实数据）。

| 版本 | 默认隐藏 / 常驻显示 | 悬停渐显 + 预览卡片 | 主刻度磁吸 | 点击 / 拖动 | 键盘 / Esc | 输入框避让 | 窄屏隐藏 | 控制台错误 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `0.3.0-rc.4` | ✅ 18px 热区 / 30px 列 | ✅ 340px 卡片（提问 + 摘要 + Markdown 摘录） | ✅ | ✅ 0.15 / 0.35 比例 | ✅ | ✅ 高度随 `--dsh-composer-height` 重算 | ✅ `≤900px` | 无 |
| `0.4.0-rc.1` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 无 |
| `0.4.1-alpha.1` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 无 |

合成会话额外验证（0.3.0-rc.4）：

- 预览卡片内容取所在轮次的用户提问作为标题、回答摘要作为副标题、回答 Markdown（去掉代码块/图片，截断到约 1200 字符）作为正文摘录；流式更新时即使指针不动，卡片正文也会随 `data-preview-md` 更新。
- 多个轮次挤在最后一屏时，相同比例的主刻度自动去重并保留最新轮次，悬停底部主刻度显示最新一轮的预览。
- 修改滚动容器的 `--dsh-composer-height` 从 130px 到 240px，刻度轨高度从 774px 自动缩短为 664px，恢复后回到 774px。
- 视口收窄到 860px 时刻度轨 `display: none`，内容列不再保留刻度轨列。
- 复核 `0.3.0-rc.1` 的 `@deepseek-ai/dsh-client-ui-react` 同样提供 `react-dom`，0.3/0.4 的会话根均发布 `--dsh-composer-height`（0.3.0-rc.1 的 `@property` 初始值 152px，可继承）。

### `0.2.1` 刻度轨靠侧边栏、水平位置与自适应验证

在隔离 `DSH_HOME` + 全新 Web profile（`0.3.0-rc.4`）中用合成演示会话完成真实 Edge 端到端验证：

- **贴近侧边栏且正文居中**：默认 `railOffset: 8` 时刻度轨左边缘距对话区左边缘 `8px`（`railLeftRel=8`），正文列宽 `780px` 且左右留白相等（各 `186.5px`），刻度轨距正文列 `158.5px`；悬停靠近侧边栏的刻度轨区域仍能弹出预览卡，卡片出现在刻度轨右侧。
- **水平位置设置**：将 `railOffset` 设为 `120px` 后，`--dsx-rail-x` 变为 `120px`、`railLeftRel=120`，正文列位置不变；隐藏模式与常驻显示模式的正文列位置完全一致（常驻刻度轨不再占据布局宽度）。
- **随视口/侧边栏自适应**：视口宽度改为 `1100px` 时正文列可用空间变窄，刻度轨可移动范围自动夹取为 `0`；`980px` 时宿主自动收起侧边栏、对话区变宽，刻度轨自动回到 `41px`（按新的正文列位置重算并保持 `8px` 间距），正文列保持居中；恢复 `1440px` 后刻度轨回到设定值 `120px`。
- **设置页**：设置 → Codex 输出 中出现「刻度轨水平位置」滑杆（`min=0`、`max=240`、`step=4`，默认值 `8px`），说明文案与实际行为一致；键盘将滑杆从 `8px` 调到 `40px` 后，`localStorage` 中 `codex.railOffset=40`，Codex 视图的 `--dsx-rail-x` 即时变为 `40px`，关闭设置后仍保持且无控制台错误。

### `0.1.x` 基础交互验证（`0.3.0-rc.4`）

- **标题栏快捷切换**：点击「Codex / 原版」按钮即可切换，会话视图选择会写入宿主自己的 `dsh.conversation.<sessionId>`（`view: "codex"` / `"chat"`），刷新后保持。
- **流式输出实时验证**：mock 服务以 ~85ms/块的速度流式返回，期间采样确认：
  - 起始阶段步骤行依次显示「正在思考…」→「准备运行命令」→「正在运行命令 · 详情」；
  - 回答阶段步骤行闭合为「已运行 1 条命令」，正文逐段增长，流式光标与「正在深度求索… 用时 N秒」正常；
  - 自动跟随保持在底部（距离 0）；结算后「正在深度求索…」消失、全文完整渲染。
- **展开分组**：步骤正文渲染 28 个工具行与 24 个思考行；工具输出与思考全文可展开；「用时」行可整轮折叠 / 恢复分组。
- **滚到顶部**：出现圆形「回到底部」按钮，点击后平滑回到底部并隐藏。
- **设置页交互**：新会话默认样式、默认展开、步骤摘要文案、字号滑杆、原版行距密度、原版用户气泡均即时写入 `localStorage` 并立即更新 `:root` 变量与 `html[data-dsx-*]` 属性；「恢复默认」可一键还原。
- **默认 Codex**：`defaultMode: "codex"` 时，没有已保存视图选择的会话打开后自动切到 Codex（并写入会话视图选择）；再次打开不会重复干预。
- **原版样式调整**：设置原版字号 115% / 宽度 880 / 紧凑 / 浅蓝气泡 / 弱化过程区后，原生对话视图的 `--dsh-chat-content-width` 生效为 `880px`、列最大宽度 `880px`、气泡圆角 `18px` 且背景变化、内容列行距收紧；默认设置下不写入任何属性。
- **作用域不泄漏**：原版调整全部开启且当前会话处于 Codex 视图时，`[data-conversation-content]` 的 `--dsh-content-font-size` 仍为 `14px`、`--dsh-chat-content-width` 仍为原生 `742.4px`，Codex 正文按自身 15px / 780px 渲染，未受原版调整影响。
- **单元测试**：`npm test` 全部通过（0.1.x 阶段 26 项；0.2.0 起 34 项，新增刻度轨吸附/预览/卡片/Markdown 摘录/主刻度去重等纯逻辑测试与刻度轨样式类名检查）。

### 版本间接口核对

对 `0.3.0-rc.1`、`0.3.0-rc.4`、`0.4.0-rc.1`、`0.4.1-alpha.1` 的以下客户端包源码核对，所用接口一致：

- `@deepseek-ai/dsh-client-ui-slots`：`ctx.slots.inject / register`
- `@deepseek-ai/dsh-client-ui-conversation`：`conversation.view`（list/session）、`conversation.session.header.utilities`、`views.grouped('chat')`
- `@deepseek-ai/dsh-client-ui-chat`：`useChat` 标准钩子（`order` / `nodes.source` / `timeline`）、`ProcessGroupData.summary.counts`
- `@deepseek-ai/dsh-client-ui-primitives`：`MarkdownText`（`text` / `streaming` / `labels` / `fileMentions`）、`MarkdownDelegateProvider`
- `@deepseek-ai/dsh-client-ui-react`：共享提供 `react`、`react-dom`（`createPortal`）、`react/jsx-runtime`
- `@deepseek-ai/dsh-client-ui-conversation`：滚动容器 `[data-conversation-scroll]` 与发布在其 `style` 上的 `--dsh-composer-height` / `--dsh-conversation-viewport-height`
- `@deepseek-ai/dsh-client-ui-settings`：`settings.section`
- 渲染器：列表项锚点仍带 `data-plugin` 与 `data-slot-item`；`conversation.view` 的选中标签仍渲染在 `[data-conversation-tabs]` 内
- `@deepseek-ai/dsh-client-modules`：`window.__ModuleLoader__.load({ id, factory(require) })` 及 `dsh.client` 清单字段（`platform: "web"`、`immediately: true`、`inject`）

### 未单独实测的版本

- `0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0` 及后续 `0.3.x` 补丁版本：处于声明范围内，未逐一安装实测；接口与 `0.3.0-rc.1` / `0.3.0-rc.4` / `0.3.0-rc.5` 相同。
- `0.4.0` 正式版、`0.4.1` 及后续 `0.4.x` 正式版：处于声明范围内，未逐一安装实测；接口与 `0.4.0-rc.1` / `0.4.0-rc.2` / `0.4.1-alpha.1` 相同。
- DSHM（平板端）真机未实测；本插件只依赖网页端公开插槽与标准钩子，DSHM 使用同一套 Web 客户端体系。如遇问题请附 DSH 版本、DSHM 版本与报错信息反馈。
