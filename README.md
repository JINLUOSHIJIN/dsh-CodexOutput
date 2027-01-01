# dsh-codex-output

Switchable output styles for **DeepSeek Harness (DSH / DSHM)**: keep the native process timeline, or switch to a Codex-style prose-first streaming view — each with its own display options.

> 中文文档见 [README.zh.md](./README.zh.md)。

![Codex streaming view](./docs/screenshots/codex-view.png)

<p align="center"><sub>Codex 流式样式（合成演示会话）：用时行、过程步骤摘要、正文优先的文档排版、文件链接、表格与代码块、左侧刻度轨。Screenshots use a synthetic mock session only.</sub></p>

## Features

- **Two output styles in one plugin**
  - **Original**: the native DSH / DSHM conversation view (process timeline, native step grouping and folding) with optional light adjustments: font scale, content width, density, user bubble style, process contrast. Defaults change nothing.
  - **Codex**: a new conversation view (tab **Codex**) that renders assistant answers as clean prose with document typography, folds process steps into summary rows such as “Ran 2 commands”, shows a “Took 1m 34s” row per turn, a left tick rail, and a floating scroll-to-bottom button.
- **Quick switch**: an Original / Codex segmented control in the session header, plus the normal view tab. Optional default-to-Codex for conversations that have no saved view yet.
- **Customizable Codex style**: font family, font size, line height, max content width, user bubble style, tick rail, turn “Took …” row, step groups expanded by default, reasoning (hidden / collapsed / expanded), summary wording (with counts / compact), streaming mode (instant / smooth catch-up / typewriter with speed), copy-answer button.
- **Streaming**: smooth catch-up with `requestAnimationFrame` or fixed-speed typewriter; settled messages always render in full. Markdown is rendered through the host’s own `MarkdownText` (GFM, KaTeX, code highlighting, incremental parsing).
- **Settings page**: **Settings → Codex Output** with all options and a live preview. Preferences are stored per device in `localStorage` (`dsh.codex-output.prefs.v1`).
- **Display-only**: the host entry is empty; the plugin never registers tools, touches credentials, or changes sessions, models, or logs.

## Compatibility

| DSH | Status |
| --- | --- |
| `0.3.0-rc.1` ~ `0.3.x` | supported |
| `0.4.0-rc.1` ~ `0.4.x` (including `0.4.1-alpha.1` and later stable releases) | supported |
| `0.4.0-alpha.*` / `0.4.0-beta.*`, `0.5.0+` | not covered |

`engines.dsh: ">=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0"`, Node `>=24`.

Verified end-to-end (isolated `DSH_HOME` + Web profile, real browser, local mock streaming model) on:
`0.3.0-rc.1`, `0.3.0-rc.4`, `0.3.0-rc.5`, `0.4.0-rc.1`, `0.4.0-rc.2`, `0.4.1-alpha.1`.
See [docs/COMPATIBILITY.md](./docs/COMPATIBILITY.md) for the verification matrix and details.

| Original view | Settings → Codex Output |
| --- | --- |
| ![Original view](./docs/screenshots/original-view.png) | ![Settings](./docs/screenshots/settings.png) |

## Install

### DSH Web CLI

From this repository (local checkout):

```sh
dsh plugin --profile web add ./dsh-CodexOutput
```

From GitHub:

```sh
dsh plugin --profile web add github:JINLUOSHIJIN/dsh-CodexOutput
```

From a packed tarball (GitHub Release asset):

```sh
dsh plugin --profile web add ./dsh-codex-output-0.1.2.tgz
```

Restart the DSH Web host (or reload the profile) after installing, then refresh the page.
A local checkout is linked, so rebuilding `client.js` and refreshing picks up changes.

### DSHM / plugin markets

- dshmarket custom catalog: `https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/dshmarket-catalog.json`
- Format-1 discovery index: `https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/index.json`
- The host `dsh plugin` path is the same as above.

## Usage

1. Open any conversation. An **Original / Codex** switch appears in the session header (next to the header icons), and a **Codex** tab appears next to the native tab.
2. Click **Codex** to switch to the prose-first streaming view. Click **Original** (or the native tab) to go back.
3. Open **Settings → Codex Output** to tune either style. Changes apply immediately.

## Development

```powershell
npm install
npm run build      # bundles src/client → client.js (esbuild, wrapper for window.__ModuleLoader__)
npm test           # node --test test/*.test.mjs
npm run check      # syntax checks + tests
npm run pack:release
```

`client.js` is generated from `src/client/` and committed so the package needs no build step when installed from GitHub or a tarball.

## License

MIT. See [LICENSE](./LICENSE). Design notes: [docs/DESIGN.md](./docs/DESIGN.md).
