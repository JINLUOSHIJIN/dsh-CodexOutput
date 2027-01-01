# dsh-codex-output

Switchable output styles for **DeepSeek Harness (DSH / DSHM)**: keep the native process timeline, or switch to a Codex-style prose-first streaming view — each with its own display options.

> 中文文档见 [README.zh.md](./README.zh.md)。

![Codex streaming view](./docs/screenshots/codex-view.png)

<p align="center"><sub>Codex streaming view (synthetic demo session): “Took …” row, folded process summary, prose-first document typography, file links, tables and code blocks, compact left tick rail near the sidebar (always-on mode). Screenshots use a synthetic mock session only.</sub></p>

## Features

- **Two output styles in one plugin**
  - **Original**: the native DSH / DSHM conversation view (process timeline, native step grouping and folding) with optional light adjustments: font scale, content width, density, user bubble style, process contrast. Defaults change nothing.
  - **Codex**: a new conversation view (tab **Codex**) that renders assistant answers as clean prose with document typography, folds process steps into summary rows such as “Ran 2 commands”, shows a “Took 1m 34s” row per turn, a compact left tick rail, and a floating scroll-to-bottom button.
- **Quick switch**: an Original / Codex segmented control in the session header, plus the normal view tab. Optional default-to-Codex for conversations that have no saved view yet.
- **Customizable Codex style**: font family, font size, line height, max content width, user bubble style, tick rail visibility and horizontal position (0–240px), turn “Took …” row, step groups expanded by default, reasoning (hidden / collapsed / expanded), summary wording (with counts / compact), streaming mode (instant / smooth catch-up / typewriter with speed), copy-answer button.
- **Interactive tick rail near the sidebar**: hidden by default — hover the left edge of the conversation area near the sidebar (or focus it with Tab) to reveal the compact ruler; always-on mode never takes width from the transcript. Major ticks mark each user prompt and snap; the Codex-style preview card shows the prompt title, answer summary and a live Markdown excerpt. Click to jump, drag to scrub, use arrow keys / PageUp / PageDown / Home / End, and press Esc to dismiss the preview. The horizontal position slider moves the rail toward the conversation, is clamped before the text column, and recalculates automatically as the sidebar is dragged, the window resizes, the sidebar collapses/expands or content width changes. The rail avoids the composer.
- **Streaming**: smooth catch-up with `requestAnimationFrame` or fixed-speed typewriter; settled messages always render in full. Markdown is rendered through the host’s own `MarkdownText` (GFM, KaTeX, code highlighting, incremental parsing).
- **Settings page**: **Settings → Codex Output** with all options and a live preview. Preferences are stored per device in `localStorage` (`dsh.codex-output.prefs.v1`).
- **Display-only**: the host entry is empty; the plugin never registers tools, touches credentials, or changes sessions, models, or logs.

![Tick rail hover preview](./docs/screenshots/rail-hover.png)

<p align="center"><sub>Hidden-by-default tick rail on hover: Codex-style turn preview card with prompt title, answer summary and Markdown excerpt (synthetic demo session).</sub></p>

## Compatibility

| DSH | Status |
| --- | --- |
| `0.3.0-rc.1` ~ `0.3.x` | supported |
| `0.4.0-rc.1` ~ `0.4.x` (including `0.4.1-alpha.1` and later stable releases) | supported |
| `0.4.0-alpha.*` / `0.4.0-beta.*`, `0.5.0+` | not covered |

`engines.dsh: ">=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0"`, Node `>=24`.

Every release line is installed per version in an isolated `DSH_HOME` + fresh Web profile via `dsh plugin --profile web add` and exercised in a real browser. The 0.2.0 compact tick rail, hover preview card and animations were re-verified end-to-end on `0.3.0-rc.4`, `0.4.0-rc.1` and `0.4.1-alpha.1` (hidden / always-on rail, snapping, click, drag, keyboard, live streaming text updates, composer avoidance and narrow-screen hiding); 0.2.1’s sidebar-adjacent layout, horizontal position setting and automatic sidebar / viewport reflow were verified end-to-end including the settings page on `0.3.0-rc.4` with a synthetic session. All listed versions share the same public slots and standard hooks. See [docs/COMPATIBILITY.md](./docs/COMPATIBILITY.md) for the verification matrix and details.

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
dsh plugin --profile web add ./dsh-codex-output-0.2.1.tgz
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
