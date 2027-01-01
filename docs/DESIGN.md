# dsh-codex-output 设计说明

## 1. 目标

为 DeepSeek Harness（DSH / DSHM）的会话区提供**可切换的输出样式**：

| 样式 | 说明 |
| --- | --- |
| **原版（Original）** | 保留 DSH / DSHM 原生「对话」视图：工具调用、思考、命令按过程行紧凑排列，并保留宿主自己的分组、折叠与「工作步骤展示」设置。可选的「原版样式调整」只做轻度外观微调（字号、宽度、行距、气泡、过程区对比度），默认全部关闭。 |
| **Codex 流式（Codex）** | 新增一个 `conversation.view` 视图：正文优先的文档排版，过程步骤折叠成「已运行 2 条命令」式摘要行，带「用时」行、左侧刻度轨、流式平滑输出与「回到底部」浮动按钮。 |

两套样式的全部选项都在 **设置 → Codex 输出** 中，修改即时生效并保存在本机 `localStorage`。

## 2. 架构

插件是**纯客户端展示插件**：

- 宿主端 `index.js` 只导出 `name` 与空的 `apply()`，不注册工具、不修改会话、不读写凭据。
- 浏览器端 `client.js`（由 `src/client/index.js` 经 esbuild 打包生成，`window.__ModuleLoader__.load` 包装）在 `apply(ctx)` 中注册三处扩展：

| 扩展点 | 注册内容 | 作用 |
| --- | --- | --- |
| `conversation.view`（id `codex`，order 1） | `CodexView` 组件 | 会话视图标签「Codex」，位于原生「对话」之后 |
| `conversation.session.header.utilities`（id `codex-output-switch`） | `HeaderSwitch` 组件 | 会话标题栏「原版 / Codex」分段切换按钮 |
| `settings.section`（id `codex-output`，order 55） | `OutputSettingsSection` 组件 | 设置页「Codex 输出」，包含全部可调项与实时预览 |

### 2.1 视图切换

- 宿主把每个 `conversation.view` 条目显示为会话标题栏里的一个标签，并把选中的视图 id 存在会话级 store（`dsh.conversation.<sessionId>`）中。
- 「Codex」视图直接注册为新的视图标签，切换由宿主自己的 `selectView` 完成（点击标签）。
- 标题栏的快捷切换按钮通过点击对应标签完成切换（当标签被折叠进「更多」菜单时，会打开菜单再点选「Codex」），不直接写宿主的内部 store，因此与宿主状态保持一致。
- 当用户把「新会话默认样式」设为 `codex` 时：对于**尚未保存过视图选择**的会话，在原生对话首次出现时自动切到 Codex；一旦会话里有了 `view` 字段（无论来自自动还是手动切换），就不再干预。
- 如果宿主环境中没有 `Codex` 标签（例如某个精简宿主隐藏了多视图），按钮会静默无效，不影响原生对话。

### 2.2 Codex 视图的数据来源

全部使用宿主公开的标准会话钩子（不访问 React 内部或私有 store）：

- `useChat(selector)` → `ChatSnapshot`：`order`、`nodes`（按 key 的订阅源 `nodes.source(key)`）、`timeline`（各 Turn 的起止时间）。
- `useConversation(selector)` → `ConversationSnapshot`：`views.grouped('chat')` 提供根条目顺序 `entries`（节点或过程分组）与 `groupSource(key)`（分组成员与摘要 `summary.counts`）。
- `useSession(selector)` → `SessionSnapshot`：`running`、`openState`、`openError`、`hasMore`、`loadingOlder`、`pendingSubmissions`。
- `useProjection('inbox')`：读取 `next-step` 里待领取的用户插话（steering）。

这些钩子都是 `@deepseek-ai/dsh-client-ui-chat` / `conversation` / `session` 向 `uiSession` 注册的会话级标准 props，
注册 `conversation.view` 条目即可通过组件 props 获得。节点与分组数据通过 `React.useSyncExternalStore` 按 key 订阅，
流式输出时只有变化的助手行会重渲染，不会整页刷新。

### 2.3 渲染映射

| 聊天节点 / 分组 | Codex 视图中的呈现 |
| --- | --- |
| `group`（过程分组） | 步骤摘要行：`buildGroupLabel()` 把 `summary.counts` 转成「已运行 2 条命令」/「已读取 6 个文件，已运行 2 条命令 等」；运行中显示「正在运行命令 · 详情」并带呼吸动画。点击展开分组详情（思考块 + 工具行）。 |
| `assistant-step`（`response` 部分） | 宿主 `MarkdownText` 渲染（GFM / KaTeX / 代码高亮 / 增量解析），外层包裹流式平滑器与自定义文档排版；流式时最后一块带闪烁光标；被中止时追加「已停止」。 |
| `assistant-step`（推理块） | 分组内的「思考」折叠行：首行预览，点击展开全文，运行中自动跟随底部。可按偏好隐藏 / 折叠 / 展开。 |
| `tool-call` | 工具行：图标 + 中文动作名（读取文件 / 运行命令 / 编辑文件…）+ 参数摘要（description / command / file_path / pattern / url …）；运行中显示旋转指示器，失败显示「失败」；点击展开输出文本。 |
| `user` / `steering` | 右侧圆角气泡（默认浅蓝，可切中性），支持文本、图片附件、文件附件；插话带「插话」小标记。 |
| `turn-process` | 已结束轮次显示「用时 1分34秒 ⌄」；点击折叠/展开该轮的全部分组。运行中的轮次不显示，改由尾部运行状态行呈现。 |
| `turn-tail` | 关闭轮次时，在最终回答下方显示悬浮出现的「复制回答」按钮（复制纯文本）。 |
| `context` / `turn-trigger` | 折叠的轻提示行：上下文注入（含 producer 与时间）、自动化任务 / 后台任务 / 插件更新 / 子代理 / Webhook 等触发器。 |
| `turn-error` / `turn-max-tokens` / `model-retry` | 错误卡片 / 提示行 / 重试提示行。 |
| `compaction` / `manual-compaction` / `command` / `inherited-history` / `system-prompt` | 分隔线、命令提示行、系统提示词折叠块等轻量呈现。 |
| `question-reply` / 未知节点 | 安全兜底：文本气泡或「未识别的内容」。 |

### 2.4 流式输出

- `streamMode` 有三种：
  - `instant`：直接显示模型到达的文本（宿主 `MarkdownText` 自身带增量解析）。
  - `smooth`（默认）：用 `requestAnimationFrame` 让显示长度按比例追赶目标长度（约 20 帧内追平），避免大块 chunk 突兀出现；超过 6000 字符的落后或超过 20000 字符的文本直接跳到目标，避免长文本重复解析。
  - `typewriter`：按 `typewriterCps`（默认 60 字符/秒）匀速前进。
- 平滑只作用于**流式中的**助手文本；节点结算后总是渲染全文。
- 宿主 `MarkdownText` 只接收「当前应显示的前缀」，因此粗体、代码块、链接等在渐进显示中保持合法的增量解析。
- 光标通过 CSS `::after` 挂在最后一个块级元素末尾，不修改 Markdown 文本，不会破坏解析。

### 2.5 滚动跟随

外层滚动容器是宿主的 `[data-conversation-scroll]`（会话视图与输入框共用的滚动区）。`useCodexScroll`：

- 在滚动容器上监听 `scroll`（被动）、`ResizeObserver` 与对视图根的 `MutationObserver`（文本/结构变化，含流式更新）以及图片 `load` 捕获事件。
- 距离底部 ≤ 96px 视为「跟随中」；跟随时新内容到达会把 `scrollTop` 贴到 `scrollHeight`。
- 用户主动向上滚动后暂停跟随，并在右下角（视图列内 sticky）显示圆形「回到底部」按钮；点击平滑回到底部并恢复跟随。
- 左侧刻度轨（`dsx-rail`）：
  - **布局**：`.dsx-frame` 始终是单列居中布局（宽度 `min(100%, cw + 40px)`），刻度轨不再占用网格列；`.dsx-rail` 是 `.dsx-view` 的直接子元素，`position: sticky; top: 10px; width: 0; height: 0`，内层 `.dsx-rail-inner` 绝对定位在 `left: var(--dsx-rail-x)`、宽 20px 并填充 `--dsx-rail-h`。默认隐藏与常驻显示都不改变正文列位置；≤900px 时隐藏。
  - **水平位置**：偏好 `codex.railOffset`（0–240px，4px 步进，默认 8px，对应设置项「刻度轨水平位置」）表示刻度轨相对对话区/侧边栏左边缘的距离。`useCodexScroll` 每次测量计算 `railMaxX = max(0, columnLeft - viewLeft - 20 - 8)`，渲染时按 `railX = clamp(railOffset, 0, railMaxX)` 写入 `--dsx-rail-x`；`ResizeObserver` 同时观察滚动容器、内容流、frame 与正文列，因此拖动侧边栏、窗口缩放、侧边栏自动收起/展开或调整内容宽度时都会实时重算，空间不足时自动收回、空间恢复后回到设定位置。
  - **高度**：`useCodexScroll` 计算 `max(120, min(scrollport.clientHeight - --dsh-composer-height - 20, flowHeight + 24))`，避开宿主贴在底部的输入框座位；宿主更新滚动容器的 `style`（发布 `--dsh-composer-height`）时由 `MutationObserver` 触发重算。刻度轨因此不会在长会话末尾被内容区截断，也不会压住输入框。
  - **刻度**：底层用两层 `repeating-linear-gradient` 绘制紧凑标尺（12px 短刻度 + 48px 长刻度）；`data-rail-major` 的行（每轮用户提问）映射为轮次主刻度；最后一屏内多个无法滚动到顶部的轮次会映射到同一比例，`dedupeRailMajors()` 保留最新的轮次主刻度。深色进度标记按滚动进度移动，悬停时变淡让位给高亮刻度。
  - **数据与测量**：行组件写入 `data-rail-kind`、`data-preview-title`、`data-preview-text`，回答行额外写入 `data-preview-md`（经 `railMarkdownExcerpt()` 截断并移除代码块/图片）。`measureRailAnchors()` 用 `getBoundingClientRect()` 把行位置换算为内容坐标和 0–1 比例；`snapRailRatio()` 在主刻度附近磁吸；`pickRailPreview()` / `pickRailCard()` 推导预览行与卡片内容（提问标题、回答摘要、Markdown 摘录）。刻度默认隐藏时按需启用观察器，首次悬停/聚焦/常驻显示后才开始用 `ResizeObserver` + `MutationObserver` 跟踪流式文本与布局变化。
  - **交互**：悬停/聚焦渐显；点击平滑跳转、按住拖动连续滚动；键盘支持方向键、PageUp/PageDown、Home/End 与 Esc 关闭预览；预览卡片通过 `react-dom` 的 `createPortal` 挂到 `.dsx-view` 内部以继承主题变量，并按实测高度保持在视口内；提供 `role="slider"`、`aria-valuenow` 与 `aria-valuetext`。
  - **动效**：悬停/拖动刻度高亮与发光带、卡片弹入、步骤/思考/工具展开淡入、回到底部按钮弹入；全部在 `prefers-reduced-motion: reduce` 下停用。

### 2.6 原版样式调整：纯 CSS 作用域

原版视图不经过本插件的 React 树，因此原版调整全部是带条件的 CSS 变量与选择器，条件为：

```css
html[data-dsx-orig-*] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"])
```

只有当前挂在 `conversation.view` 里的确实是**原生 Chat 视图**时才命中（如果宿主或第三方插件在同一位置渲染别的视图，例如阅读视图，则不会误伤）。
调整项与实现方式：

| 选项 | 实现 |
| --- | --- |
| 字号缩放（85%–125%） | 在 `[data-conversation-content]` 上重设 `--dsh-content-font-size`、`--dsh-content-font-delta`、`--dsh-content-font-size-secondary`、`--dsh-content-font-delta-secondary`。 |
| 内容宽度（跟随原生 / 560–1200px） | 重设 `--dsh-chat-content-width` 与 `--dsh-composer-card-max-width`，让正文列与输入框同轴变化。 |
| 行距密度（原生 / 紧凑 / 宽松） | 只对原生 flow 的顶层行 `[data-slot="conversation.chat.flow"] > :is([data-chat-flow-kind], [data-chat-group-key])` 设置 `margin-top`，并按 response / turn-process / user 行区分。 |
| 用户气泡（原生 / Codex 浅蓝） | 重设 `[data-message-bubble]` 的背景与圆角。 |
| 弱化过程区对比度 | 降低 `[data-step-process]`、`[data-chat-flow-kind="tool-call"]`、`[data-chat-group-part="reasoning"]` 的不透明度。 |

所有选项默认都是原生/关闭，`html` 上不会出现对应属性，不会对原版产生任何改变。

### 2.7 偏好存储

- `localStorage` key：`dsh.codex-output.prefs.v1`，JSON 结构 `{ version, defaultMode, showSwitch, codex: {...}, original: {...} }`。
- `normalizePrefs()` 对读入与写入都做白名单枚举校验和数值夹取；损坏的 JSON 自动回退默认值。
- `storage` 事件用于多标签页同步。
- 偏好是**设备级**的（与主题、字号等本地显示设置类似）；每会话的当前视图由宿主自己的会话 store 记住。

### 2.8 样式隔离与主题

- 所有自有 UI 都带 `.dsx-` 前缀类名，不使用宿主 CSS Module 的哈希类名；仅有的宿主类匹配是 `[class*="_markdown"]`（`MarkdownText` 内部根节点），并通过更高特异性的 `.dsx-md` 后代选择器覆盖排版。
- 颜色优先使用 Web DSH 实际提供的 `--dsw-alias-*`、`--dsw-radius-*` 和字体令牌，并兼容 `dafy-whale-theme` 常见的 `--dafy-whale-*` / `--whale-*` 文本、背景、边框、强调色和等宽字体变量，最后提供十六进制回退值。因此切换主题时不会遗留上一套主题的颜色。
- 所有交互控件提供可见焦点环，代码块使用细滚动条与双空格制表位，系统开启「减少动态效果」时会停用流式装饰动画。
- 图片附件保持原始比例，点击后使用独立遮罩预览，支持关闭按钮和窄屏尺寸限制，避免主题或宿主图片规则造成裁切。
- 样式由客户端运行时创建的 `<style id="dsh-codex-output-style" data-plugin="dsh-codex-output">` 注入，插件卸载时随 effect disposer 移除。

## 3. 兼容性策略（DSH 0.3.0-rc.1 ~ 0.3.x / 0.4.0-rc.1 ~ 0.4.x）

- `engines.dsh: ">=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0"`（宿主以 `includePrerelease: true` 校验）。
- 客户端只使用 0.3 / 0.4 共有的公开面：
  - `window.__ModuleLoader__.load({ id, factory(require) })`
  - 可 require 的共享模块：`react`、`react-dom`（`createPortal`，0.3 / 0.4 的 `ui-react` 均提供）、`@deepseek-ai/dsh-client-ui-primitives`（`MarkdownText`、`MarkdownDelegateProvider`）
  - 插槽：`conversation.view`、`conversation.session.header.utilities`、`settings.section`
  - 会话标准钩子：`useSession`、`useConversation`、`useChat`、`useProjection`
  - 可选服务（缺失时静默降级）：`uiConversation.imageUrl`、`sidebarRight.openResource`、`sessions.binding().session.loadOlder()`、`locale`。
- 刻度轨读取宿主在滚动容器上发布的可继承 CSS 变量 `--dsh-composer-height` 来避开输入框；变量缺失时回退为 0，不影响其它功能。
- 所有可选调用都包在 `try/catch` 或存在性判断中；组件内对缺失的钩子提供稳定兜底，避免在某个版本组合下白屏。
- 未使用任何宿主私有 store、DOM 事件委托或对特定版本的 CSS Module 哈希名依赖。

验证记录见 [COMPATIBILITY.md](./COMPATIBILITY.md)。
