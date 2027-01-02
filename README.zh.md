# dsh-codex-output（Codex 流式输出）

为 **DeepSeek Harness（DSH / DSHM）** 提供可切换的会话输出样式：保留 DSH / DSHM 原生过程时间线，或切换到 Codex 风格的「正文优先、过程折叠」流式文档视图。两套样式均可分别自定义。

[English README](./README.md)

![Codex 流式样式](./docs/screenshots/codex-view.png)

## 功能特性

- **两种输出样式**
  - **原版（Original）**：宿主原生对话视图，保留过程行、步骤分组与折叠；可选的轻度外观调整（字号缩放、内容宽度、行距密度、用户气泡、过程区对比度）默认全部关闭，不改动原版观感。
  - **Codex 流式（Codex）**：正文优先的文档排版；过程步骤折叠为「已运行 2 条命令」等摘要行；每轮显示「用时 …」；左侧紧凑刻度轨与底部悬浮「回到底部」按钮。
- **快捷切换**：会话标题栏提供 **原版 / Codex** 分段切换，视图标签栏提供 **Codex** 标签；可将 Codex 设为尚未保存视图选择的会话的默认样式。
- **Codex 样式可调**：正文字体与字号、行高、内容最大宽度、用户气泡、刻度轨显隐与水平位置、思考内容显示、步骤摘要文案、流式方式（即时 / 平滑追赶 / 打字机）、复制回答按钮等。
- **交互式刻度轨**：默认隐藏在对话区左侧、靠近侧边栏；悬停或聚焦时显现预览卡片（提问标题、回答摘要与 Markdown 摘录），支持点击、拖动与键盘导航，并随侧边栏与视口自动重排。
- **纯本地展示插件**：宿主入口为空实现，不注册工具、不读写凭据、不发起网络请求，也不改动会话、模型或日志。偏好保存在浏览器 `localStorage`（`dsh.codex-output.prefs.v1`），按设备生效。

## 兼容性

| DSH 版本 | 支持 | 实测 |
| --- | --- | --- |
| `0.3.0-rc.1` – `0.3.x` | 支持 | `0.3.0-rc.1`、`0.3.0-rc.4`、`0.3.0-rc.5` |
| `0.4.0-rc.1` – `0.4.x`（含 `0.4.1-alpha.1`） | 支持 | `0.4.0-rc.1`、`0.4.0-rc.2`、`0.4.1-alpha.1` |
| `0.4.0-alpha.*` / `0.4.0-beta.*`、`0.5.0+` | 不在声明范围 | — |

`engines.dsh`: `>=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0` · Node.js >= 24。完整验证矩阵见 [docs/COMPATIBILITY.md](./docs/COMPATIBILITY.md)。

## 安装

```sh
# GitHub 源
dsh plugin --profile web add github:JINLUOSHIJIN/dsh-CodexOutput

# GitHub Release 预构建包
dsh plugin --profile web add https://github.com/JINLUOSHIJIN/dsh-CodexOutput/releases/download/v0.2.1/dsh-codex-output-0.2.1.tgz

# 本地仓库目录
dsh plugin --profile web add ./dsh-CodexOutput
```

安装后重启 DSH Web（或重新加载 profile），刷新页面即可。

**DSHM / 插件市场**

- dshmarket 自定义目录：`https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/dshmarket-catalog.json`
- 格式 1 索引源：`https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/index.json`

## 使用

1. 打开任意会话，使用标题栏的 **原版 / Codex** 切换按钮或视图标签栏的 **Codex** 标签。
2. 在 **设置 → Codex 输出** 中调整两套样式，修改立即生效，可查看实时预览。

| 原版视图 | 设置 → Codex 输出 |
| --- | --- |
| ![原版视图](./docs/screenshots/original-view.png) | ![设置页](./docs/screenshots/settings.png) |

## 开发与测试

```powershell
npm install
npm run build        # src/client → client.js
npm test             # node --test test/*.test.mjs
npm run check        # 语法检查 + 测试
npm run pack:release
```

`client.js` 由源码构建并随仓库提交，通过 GitHub 或 tgz 安装时无需构建步骤。

## 文档

- [English README](./README.md)
- [兼容性矩阵](./docs/COMPATIBILITY.md)
- [设计说明](./docs/DESIGN.md)
- [更新日志](./CHANGELOG.md)

## 许可证

[MIT](./LICENSE)
