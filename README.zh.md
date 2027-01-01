# dsh-codex-output（Codex 流式输出）

为 **DeepSeek Harness（DSH / DSHM）** 提供可切换的会话输出样式：保留 DSH / DSHM 原版的过程时间线，或切换到 Codex 风格的「正文优先、过程折叠」流式文档视图。两套样式均可分别自定义。

> English README: [README.md](./README.md)

![Codex 流式样式](./docs/screenshots/codex-view.png)

<p align="center"><sub>Codex 流式样式（合成演示会话）：用时行、过程步骤摘要、正文优先的文档排版、文件链接、表格与代码块、左侧紧凑刻度轨（常驻显示模式）。</sub></p>

## 功能特性

### 两种输出样式

| 样式 | 说明 |
| --- | --- |
| **原版（Original）** | 宿主原生「对话」视图：工具调用、思考、命令按过程行紧凑排列，保留原生过程分组、折叠与「工作步骤展示」设置。另有可选的轻度外观调整（字号缩放、内容宽度、行距密度、用户气泡、过程区对比度），**默认全部关闭，不改动原版任何观感**。 |
| **Codex 流式（Codex）** | 新增的会话视图标签「Codex」：回答以文档方式排版；过程步骤折叠成「已运行 2 条命令」「已读取 6 个文件」等带计数的摘要行；每轮显示「用时 1分34秒」；左侧带紧凑刻度轨（悬停预览卡片、磁吸、点击/拖动跳转与键盘导航）；底部悬浮「回到底部」按钮。 |

### 快捷切换

- 会话标题栏右侧出现 **原版 / Codex** 分段切换按钮（可在设置中隐藏）。
- 会话视图标签栏新增 **Codex** 标签（位于原生「对话」之后）。
- 可在设置中把「新会话默认样式」设为 Codex：仅对**尚未保存过视图选择**的会话生效，每个会话仍会记住自己的选择。

### Codex 样式可调项

| 选项 | 范围 / 取值 | 默认 |
| --- | --- | --- |
| 正文字体 | 跟随主题 / 无衬线 / 衬线 / 等宽 | 跟随主题 |
| 正文字号 | 13 – 19 px | 15 px |
| 行高 | 1.45 – 2.05 | 1.75 |
| 内容最大宽度 | 600 – 1040 px | 780 px |
| 用户消息气泡 | 浅蓝 / 中性 | 浅蓝 |
| 左侧刻度轨 | 常驻显示：开 / 关（关闭时悬停正文左侧边缘临时显形） | 关（默认隐藏） |
| 「用时」与过程折叠行 | 开 / 关 | 开 |
| 过程步骤默认展开 | 开 / 关 | 关（点击摘要行展开） |
| 思考内容 | 隐藏 / 折叠 / 默认展开 | 折叠 |
| 步骤摘要文案 | 计数式（已运行 2 条命令）/ 精简式（已完成 N 步操作） | 计数式 |
| 流式输出方式 | 即时 / 平滑追赶 / 打字机 | 平滑追赶 |
| 打字机速度 | 15 – 240 字/秒 | 60 字/秒 |
| 显示「复制回答」按钮 | 开 / 关 | 开 |

![刻度轨悬停预览](./docs/screenshots/rail-hover.png)

<p align="center"><sub>默认隐藏的刻度轨：悬停正文左侧边缘时显现，并弹出 Codex 风格预览卡片（合成演示会话）。</sub></p>

### 原版样式可调项（仅作用于原生对话视图）

| 选项 | 范围 / 取值 | 默认 |
| --- | --- | --- |
| 字号缩放 | 85% – 125% | 100% |
| 内容宽度 | 跟随原生 / 560 – 1200 px | 跟随原生 |
| 行距密度 | 原生 / 紧凑 / 宽松 | 原生 |
| 用户气泡 | 原生 / Codex 浅蓝 | 原生 |
| 弱化过程区对比度 | 开 / 关 | 关 |

### 交互细节

- **步骤摘要行**：点击展开该组的思考与工具行；运行中的分组显示「正在运行命令 · 参数摘要」并带呼吸动画。
- **工具行**：显示中文动作名与参数摘要（description / command / file_path / pattern / url …），运行中显示旋转指示器，失败显示「失败」，点击可展开输出文本。
- **思考行**：首行预览，点击展开全文，流式期间自动跟随底部。
- **用时行**：点击可折叠或展开该轮的全部分组，只留下回答正文。
- **复制回答**：最终回答下方悬浮显示（悬停或聚焦时出现），复制为纯文本。
- **链接与文件**：正文里的行内代码若像文件路径会渲染为可点击的文件链接，点击后在右侧边栏打开对应文件（如宿主支持）；HTTP(S) 链接在新标签页打开。
- **回到底部**：向上滚动后暂停自动跟随并出现圆形按钮（带弹入与悬停下沉反馈），点击平滑回到底部。
- **左侧刻度轨**：默认隐藏，悬停正文左侧边缘或按 Tab 聚焦时渐显；12px 短刻度 + 48px 长刻度的紧凑标尺，主刻度对应每轮用户提问。靠近主刻度会磁吸并高亮，弹出 Codex 风格预览卡片（提问标题、回答摘要与 Markdown 正文摘录，流式输出时实时更新）。点击平滑跳转，按住拖动连续滚动；聚焦后支持方向键、PageUp/PageDown、Home/End，Esc 关闭预览。刻度轨会自动避开底部输入框，长会话末尾也不会被截断。
- **流式输出**：平滑模式使用 `requestAnimationFrame` 按比例追赶增量，打字机模式按固定速度前进；结算后总是直接显示全文。
- **实时更新**：节点与分组通过宿主 store 按 key 订阅，流式输出时只有变化的那一行重渲染。

### 设置入口

**设置 → Codex 输出**：包含全部选项、实时预览与「恢复默认」。偏好保存在浏览器 `localStorage`（key：`dsh.codex-output.prefs.v1`），按设备生效并支持多标签页同步。

## 兼容性

| DSH 版本 | 支持 | 实测 |
| --- | --- | --- |
| `0.3.0-rc.1` ~ `0.3.x` | ✅ | `0.3.0-rc.1`、`0.3.0-rc.4`、`0.3.0-rc.5` |
| `0.4.0-rc.1` ~ `0.4.x`（含 `0.4.1-alpha.1` 及后续正式版） | ✅ | `0.4.0-rc.1`、`0.4.0-rc.2`、`0.4.1-alpha.1` |
| `0.4.0-alpha.*` / `0.4.0-beta.*`、`0.5.0+` | 不在声明范围 | — |

`engines.dsh: ">=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0"`，Node `>=24`。
各版本均在独立 `DSH_HOME` + 全新 Web profile 中通过 `dsh plugin --profile web add` 安装验证；0.2.0 的紧凑刻度轨、悬停预览卡片与交互动画在 `0.3.0-rc.4`、`0.4.0-rc.1`、`0.4.1-alpha.1` 上重新完成真实浏览器端到端验证（默认隐藏 / 常驻显示、磁吸、点击、拖动、键盘、流式文本更新、输入框避让与窄屏隐藏），其余声明版本共用同一套公开插槽与标准钩子。完整矩阵与说明见 [docs/COMPATIBILITY.md](./docs/COMPATIBILITY.md)。

| 原版视图 | 设置 → Codex 输出 |
| --- | --- |
| ![原版视图](./docs/screenshots/original-view.png) | ![设置页](./docs/screenshots/settings.png) |

## 安装

### DSH Web（CLI）

本地目录（会被链接，修改 `src/` 后执行 `npm run build` 再刷新页面即可）：

```sh
dsh plugin --profile web add ./dsh-CodexOutput
```

GitHub 源：

```sh
dsh plugin --profile web add github:JINLUOSHIJIN/dsh-CodexOutput
```

GitHub Release 的 tgz 包：

```sh
dsh plugin --profile web add ./dsh-codex-output-0.2.0.tgz
```

安装后重启 DSH Web 宿主（或让 profile 重新组合），再刷新页面。本插件是纯客户端展示插件，宿主端入口是空实现，不注册工具、不读写凭据，也不会改动会话、模型或日志。

### DSHM / 插件市场

- **dshmarket 自定义目录**：`https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/dshmarket-catalog.json`
- **格式 1 索引源**：`https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/index.json`
- 或在插件市场的安装入口粘贴 `github:JINLUOSHIJIN/dsh-CodexOutput`。

## 使用

1. 打开任意会话：标题栏右侧出现「原版 / Codex」切换按钮，视图标签栏出现「Codex」标签。
2. 点 **Codex** 进入流式文档视图；点 **原版** 或原生标签切回。
3. 进入 **设置 → Codex 输出** 调整两套样式的细节，修改立即生效。

## 开发与测试

```sh
npm install
npm run build        # src/client → client.js（esbuild + __ModuleLoader__ 包装）
npm test             # node --test test/*.test.mjs
npm run check        # 语法检查 + 测试
npm run pack:release # 生成 release/dsh-codex-output-0.2.0.tgz
```

- `src/client/logic.js`：纯逻辑（偏好归一化、时长/步骤摘要文案、工具摘要、文件地址）。
- `src/client/view.js`：Codex 视图组件；`styles.js`：全部样式；`settings.js`：设置页；`switch.js`：快捷切换与默认样式。
- `client.js` 由源码构建并随仓库提交，通过 GitHub 或 tgz 安装时无需构建步骤。

## 许可

[MIT](./LICENSE)。设计说明见 [docs/DESIGN.md](./docs/DESIGN.md)，变更记录见 [CHANGELOG.md](./CHANGELOG.md)。
