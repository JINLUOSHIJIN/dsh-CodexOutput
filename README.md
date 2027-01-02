# dsh-codex-output

Switchable output styles for **DeepSeek Harness (DSH / DSHM)**: keep the native process timeline, or switch to a Codex-style prose-first streaming view. Both styles are customizable.

[中文文档](./README.zh.md)

![Codex streaming view](./docs/screenshots/codex-view.png)

## Features

- **Two output styles**
  - **Original**: the native DSH / DSHM conversation view with optional light adjustments (font scale, content width, density, user bubble style, process contrast). Defaults change nothing.
  - **Codex**: a prose-first conversation view with document typography, folded process summaries (for example “Ran 2 commands”), a per-turn “Took …” row, a compact tick rail and a scroll-to-bottom button.
- **Quick switch**: an Original / Codex segmented control in the session header plus a Codex view tab. Optionally make Codex the default for conversations without a saved view.
- **Customizable Codex style**: font family and size, line height, content width, user bubble style, tick rail visibility and horizontal position, reasoning display, summary wording, streaming mode (instant / smooth / typewriter), copy-answer button and more.
- **Interactive tick rail**: hidden by default near the sidebar — hover or focus to reveal a preview card, then click, drag or use the keyboard to navigate. Reflows automatically with the sidebar and viewport.
- **Local and display-only**: the host entry is empty; the plugin registers no tools, touches no credentials, makes no network requests and does not modify sessions, models or logs. Preferences are stored per device in `localStorage`.

## Compatibility

| DSH | Status |
| --- | --- |
| `0.3.0-rc.1` – `0.3.x` | Supported |
| `0.4.0-rc.1` – `0.4.x` (including `0.4.1-alpha.1`) | Supported |
| `0.4.0-alpha.*` / `0.4.0-beta.*`, `0.5.0+` | Not covered |

`engines.dsh`: `>=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0` · Node.js >= 24. See [docs/COMPATIBILITY.md](./docs/COMPATIBILITY.md) for the verification matrix.

## Install

```sh
# From GitHub
dsh plugin --profile web add github:JINLUOSHIJIN/dsh-CodexOutput

# From a Release tarball
dsh plugin --profile web add https://github.com/JINLUOSHIJIN/dsh-CodexOutput/releases/download/v0.2.1/dsh-codex-output-0.2.1.tgz

# From a local checkout
dsh plugin --profile web add ./dsh-CodexOutput
```

Restart DSH Web (or reload the profile), then refresh the page.

**DSHM / plugin market**

- dshmarket catalog: `https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/dshmarket-catalog.json`
- Format-1 index source: `https://raw.githubusercontent.com/JINLUOSHIJIN/dsh-CodexOutput/main/index.json`

## Usage

1. Open any conversation. Use the **Original / Codex** switch in the session header or the **Codex** tab.
2. Open **Settings → Codex Output** to tune either style. Changes apply immediately and include a live preview.

| Original view | Settings → Codex Output |
| --- | --- |
| ![Original view](./docs/screenshots/original-view.png) | ![Settings](./docs/screenshots/settings.png) |

## Development

```powershell
npm install
npm run build        # bundles src/client → client.js
npm test             # node --test test/*.test.mjs
npm run check        # syntax checks + tests
npm run pack:release
```

`client.js` is generated from `src/client/` and committed, so installing from GitHub or a tarball requires no build step.

## Documentation

- [中文文档](./README.zh.md)
- [Compatibility matrix](./docs/COMPATIBILITY.md)
- [Design notes](./docs/DESIGN.md)
- [Changelog](./CHANGELOG.md)

## License

MIT — see [LICENSE](./LICENSE).
