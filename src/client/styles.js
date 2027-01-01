/**
 * 插件注入的全部样式。所有选择器以 .dsx- 前缀或 html[data-dsx-*] 作用域隔离，
 * 原版样式调整只在用户主动开启对应选项、且当前视图是原生对话时生效。
 */
export const STYLE_ID = 'dsh-codex-output-style'

export const CSS_TEXT = `
/* ===================== Codex 流式视图 ===================== */
.dsx-view {
  /* 先读取 DSH 令牌，再读取 dafy-whale-theme 的公开兼容别名，最后使用安全回退。 */
  --dsx-fg: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328)));
  --dsx-fg-2: var(--dsw-alias-label-secondary, var(--dafy-whale-text-secondary, var(--whale-text-secondary, #59636e)));
  --dsx-fg-3: var(--dsw-alias-label-tertiary, var(--dafy-whale-text-tertiary, var(--whale-text-tertiary, #818b98)));
  --dsx-bg: var(--dsw-alias-bg-base, var(--dafy-whale-bg-base, var(--whale-bg-base, #ffffff)));
  --dsx-surface: var(--dsw-alias-bg-layer-1, var(--dafy-whale-surface, var(--whale-surface, #ffffff)));
  --dsx-surface-2: var(--dsw-alias-bg-layer-2, var(--dafy-whale-surface-muted, var(--whale-surface-muted, #f5f6f8)));
  --dsx-border: var(--dsw-alias-border-l1, var(--dafy-whale-border, var(--whale-border, rgba(31, 35, 40, 0.09))));
  --dsx-border-2: var(--dsw-alias-border-l2, var(--dafy-whale-border-strong, var(--whale-border-strong, rgba(31, 35, 40, 0.14))));
  --dsx-brand: var(--dsw-alias-brand-primary, var(--dafy-whale-accent, var(--whale-accent, #4d8dff)));
  --dsx-link: var(--dsw-alias-link, var(--dafy-whale-link, var(--whale-link, #2563eb)));
  --dsx-hover: var(--dsw-alias-interactive-bg-hover, var(--dafy-whale-hover, var(--whale-hover, rgba(31, 35, 40, 0.05))));
  --dsx-code: var(--ds-font-family-code, var(--dafy-whale-font-mono, ui-monospace, SFMono-Regular, "Cascadia Code", Consolas, "Liberation Mono", monospace));
  --dsx-fs: var(--dsx-codex-font-size, 15px);
  --dsx-lh: var(--dsx-codex-line-height, 1.75);
  --dsx-cw: var(--dsx-codex-width, 780px);
  position: relative;
  width: 100%;
  box-sizing: border-box;
  padding: 10px 0 40px;
  color: var(--dsx-fg);
  font-family: inherit;
  font-size: var(--dsx-fs);
  line-height: var(--dsx-lh);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.dsx-view[data-font="sans"] {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Helvetica Neue", Arial, sans-serif;
}
.dsx-view[data-font="serif"] {
  font-family: Georgia, "Times New Roman", "Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif;
}
.dsx-view[data-font="mono"] {
  font-family: ui-monospace, SFMono-Regular, "Cascadia Code", Consolas, "Liberation Mono", "Noto Sans Mono CJK SC", monospace;
}
.dsx-view * { box-sizing: border-box; }
.dsx-view ::selection { color: var(--dsx-bg); background: color-mix(in srgb, var(--dsx-brand) 74%, var(--dsx-fg)); }
.dsx-view :focus-visible { outline: 2px solid color-mix(in srgb, var(--dsx-brand) 72%, transparent); outline-offset: 2px; }

.dsx-frame {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 44px;
  justify-content: center;
  column-gap: 10px;
  width: min(100%, calc(var(--dsx-cw) + 108px));
  padding: 0 20px;
  position: relative;
}
.dsx-view[data-rail="off"] .dsx-frame { grid-template-columns: minmax(0, 1fr); width: min(100%, var(--dsx-cw)); }
.dsx-column { grid-column: 2; width: 100%; min-width: 0; display: flex; flex-direction: column; }
.dsx-rail-spacer { grid-column: 3; pointer-events: none; }
.dsx-view[data-rail="off"] .dsx-rail {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  width: 30px;
  opacity: 0;
  pointer-events: auto;
  transition: opacity 160ms ease;
}
.dsx-view[data-rail="off"] .dsx-rail:hover,
.dsx-view[data-rail="off"] .dsx-rail:focus-within { opacity: 1; }
.dsx-view[data-rail="off"] .dsx-rail::after {
  content: attr(data-hint);
  position: absolute;
  left: 26px;
  top: 4px;
  padding: 3px 7px;
  border: 1px solid var(--dsx-border);
  border-radius: 7px;
  background: var(--dsx-surface);
  color: var(--dsx-fg-2);
  box-shadow: 0 4px 14px color-mix(in srgb, #000 12%, transparent);
  font-size: 11px;
  line-height: 1.3;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-3px);
  pointer-events: none;
  transition: opacity 140ms ease, transform 140ms ease;
}
.dsx-view[data-rail="off"] .dsx-rail:hover::after,
.dsx-view[data-rail="off"] .dsx-rail:focus-within::after { opacity: 1; transform: translateX(0); }
.dsx-view[data-rail="off"] .dsx-column { grid-column: 1; }
@media (max-width: 900px) {
  .dsx-frame { grid-template-columns: minmax(0, 1fr); padding: 0 16px; column-gap: 0; }
  .dsx-column { grid-column: 1; }
  .dsx-rail { display: none; }
}

/* 左侧刻度轨 */
.dsx-rail {
  grid-column: 1;
  position: sticky;
  top: 0;
  align-self: start;
  height: var(--dsx-rail-h, 0px);
  pointer-events: none;
  display: flex;
  justify-content: flex-end;
  padding-right: 4px;
}
.dsx-rail-inner { position: relative; width: 14px; height: 100%; }
.dsx-rail-inner::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    to bottom,
    color-mix(in srgb, var(--dsx-fg-3) 46%, transparent) 0px,
    color-mix(in srgb, var(--dsx-fg-3) 46%, transparent) 1.5px,
    transparent 1.5px,
    transparent 15px
  );
  background-repeat: no-repeat;
  background-size: 9px 100%;
  background-position: right top;
}
.dsx-rail-marker {
  position: absolute;
  right: 0;
  top: calc(var(--dsx-rail-progress, 0) * (100% - 14px));
  width: 13px;
  height: 2px;
  border-radius: 2px;
  background: var(--dsx-fg-2);
  opacity: 0.9;
  transition: top 90ms linear;
}

/* 流式内容列 */
.dsx-flow { display: flex; flex-direction: column; min-width: 0; }
.dsx-row { min-width: 0; }

/* 用户消息 */
.dsx-row-user { display: flex; justify-content: flex-end; margin: 26px 0 10px; }
.dsx-flow > .dsx-row-user:first-child { margin-top: 2px; }
.dsx-user-bubble {
  max-width: min(86%, 640px);
  padding: 10px 16px;
  border-radius: 18px;
  background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover, #dfeadb) 82%, var(--dsx-surface));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l2, #c9d8c2) 72%, transparent);
  color: var(--dsx-fg);
  font-size: calc(var(--dsx-fs) - 0.5px);
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.dsx-view[data-bubble="neutral"] .dsx-user-bubble {
  background: color-mix(in srgb, var(--dsx-fg) 5.5%, var(--dsx-surface));
  border-color: transparent;
}
.dsx-user-bubble[data-pending="true"] { opacity: 0.78; }
.dsx-user-meta { display: flex; align-items: center; gap: 6px; margin: 0 0 4px; color: var(--dsx-fg-3); font-size: 11.5px; line-height: 1.4; justify-content: flex-end; }
.dsx-steer-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--dsx-brand); display: inline-block; }
.dsx-question-reply { display: flex; flex-direction: column; align-items: flex-end; max-width: min(86%, 640px); min-width: 0; }
.dsx-qa + .dsx-qa { margin-top: 8px; padding-top: 8px; border-top: 0.5px solid color-mix(in srgb, var(--dsx-fg) 10%, transparent); }
.dsx-qa-q { color: var(--dsx-fg-2); font-size: 13px; line-height: 1.55; }
.dsx-qa-h { display: inline-block; margin-right: 6px; font-weight: 600; color: var(--dsx-fg); }
.dsx-qa-a { margin-top: 2px; color: var(--dsx-fg); font-weight: 500; }
.dsx-question-tag { margin: 0 2px 4px 0; color: var(--dsx-fg-3); font-size: 11.5px; line-height: 1.4; }
.dsx-attachments { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; margin-top: 8px; }
.dsx-bubble-images { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.dsx-image-button { display: inline-flex; max-width: min(100%, 320px); padding: 0; border: 1px solid var(--dsx-border); border-radius: 12px; background: var(--dsx-surface-2); overflow: hidden; cursor: zoom-in; }
.dsx-image-button:hover { border-color: var(--dsx-brand); box-shadow: 0 4px 16px color-mix(in srgb, var(--dsx-brand) 18%, transparent); }
.dsx-bubble-images img, .dsx-attach-img { display: block; width: auto; max-width: 320px; max-height: 280px; border-radius: 11px; object-fit: contain; }
.dsx-attach-ph { display: inline-flex; align-items: center; gap: 5px; padding: 5px 9px; border-radius: 10px; background: color-mix(in srgb, var(--dsx-fg) 5%, transparent); color: var(--dsx-fg-2); font-size: 12px; line-height: 1.4; }
.dsx-file-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 7px; background: color-mix(in srgb, var(--dsx-fg) 6%, transparent); color: var(--dsx-fg-2); font-size: 12px; line-height: 1.5; }

/* 轮次“用时”行 */
.dsx-turn-meta-row { margin: 16px 0 2px; }
.dsx-flow > .dsx-turn-meta-row:first-child { margin-top: 4px; }
.dsx-turn-meta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: -7px;
  padding: 3px 7px 3px 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsx-fg-3);
  font: inherit;
  font-size: 13px;
  line-height: 1.55;
  cursor: pointer;
}
.dsx-turn-meta:hover { color: var(--dsx-fg-2); background: var(--dsx-hover); }
.dsx-turn-meta svg { transition: transform 140ms ease; }
.dsx-turn-meta[data-collapsed="true"] svg { transform: rotate(-90deg); }

/* 过程步骤摘要行 */
.dsx-step { margin: 3px 0; min-width: 0; }
.dsx-step-head {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  margin-left: -6px;
  padding: 5px 8px 5px 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsx-fg-2);
  font: inherit;
  font-size: 13.5px;
  line-height: 1.5;
  cursor: pointer;
  text-align: left;
}
.dsx-step-head:hover { background: var(--dsx-hover); color: var(--dsx-fg); }
.dsx-step-head:disabled { cursor: default; opacity: 0.78; }
.dsx-step-icon { display: inline-flex; width: 16px; height: 16px; align-items: center; justify-content: center; flex: none; color: var(--dsx-fg-3); }
.dsx-step-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsx-step-detail { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsx-fg-3); font-size: 12.5px; }
.dsx-step-detail::before { content: '·'; margin-right: 6px; color: var(--dsx-fg-3); }
.dsx-step-chev { display: inline-flex; flex: none; opacity: 0.5; transition: transform 140ms ease, opacity 120ms ease; }
.dsx-step-head:hover .dsx-step-chev { opacity: 0.9; }
.dsx-step[data-open="true"] .dsx-step-chev { transform: rotate(90deg); }
.dsx-step[data-live="true"] .dsx-step-label { animation: dsx-pulse 1.8s ease-in-out infinite; }
.dsx-step-body {
  margin: 2px 0 8px 10px;
  padding: 4px 0 2px 14px;
  border-left: 1.5px solid var(--dsx-border-2);
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

/* 步骤内：思考 */
.dsx-reason-head {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  margin-left: -6px;
  padding: 3px 6px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsx-fg-3);
  font: inherit;
  font-size: 12.5px;
  line-height: 1.5;
  cursor: pointer;
  text-align: left;
}
.dsx-reason-head:hover { color: var(--dsx-fg-2); background: var(--dsx-hover); }
.dsx-reason-title { flex: none; font-weight: 500; }
.dsx-reason-preview { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: 0.9; }
.dsx-reason-body {
  margin: 4px 0 6px;
  padding: 8px 11px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsx-fg) 3.5%, transparent);
  color: var(--dsx-fg-2);
  font-size: 13px;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 280px;
  overflow: auto;
}

/* 步骤内：工具调用 */
.dsx-tool { min-width: 0; }
.dsx-tool-head {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  max-width: 100%;
  margin-left: -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsx-fg-2);
  font: inherit;
  font-size: 13px;
  line-height: 1.5;
  cursor: pointer;
  text-align: left;
}
.dsx-tool-head:hover { background: var(--dsx-hover); }
.dsx-tool-head:disabled { cursor: default; opacity: 0.84; }
.dsx-tool-icon { flex: none; display: inline-flex; color: var(--dsx-fg-3); }
.dsx-tool-name { flex: none; color: var(--dsx-fg-2); font-weight: 500; }
.dsx-tool-detail { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--dsx-code); font-size: 12px; color: var(--dsx-fg-3); }
.dsx-tool-status { flex: none; display: inline-flex; align-items: center; gap: 4px; margin-left: auto; padding-left: 8px; color: var(--dsx-fg-3); font-size: 11.5px; white-space: nowrap; }
.dsx-tool-status[data-status="error"] { color: var(--dsw-alias-state-error-primary, #d93025); }
.dsx-tool-output {
  margin: 2px 0 6px 18px;
  padding: 8px 11px;
  border-radius: 9px;
  background: var(--dsx-surface-2);
  border: 1px solid var(--dsx-border);
  color: var(--dsx-fg-2);
  font-family: var(--dsx-code);
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 240px;
  overflow: auto;
}
.dsx-tool-empty { margin: 0 0 6px 18px; color: var(--dsx-fg-3); font-size: 12px; line-height: 1.5; }

.dsx-spinner {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, currentColor 25%, transparent);
  border-top-color: currentColor;
  animation: dsx-spin 0.8s linear infinite;
}

/* 回答正文 */
.dsx-answer { margin: 10px 0 6px; min-width: 0; }
.dsx-md { min-width: 0; }
.dsx-md [class*="_markdown"] {
  font: inherit;
  font-size: inherit;
  line-height: inherit;
  color: var(--dsx-fg);
  letter-spacing: 0.002em;
}
.dsx-md [class*="_markdown"] > :first-child { margin-top: 0; }
.dsx-md [class*="_markdown"] > :last-child { margin-bottom: 0; }
.dsx-md [class*="_markdown"] p { margin: 0 0 14px; }
.dsx-md [class*="_markdown"] :is(h1, h2, h3, h4, h5, h6) { color: var(--dsx-fg); font-weight: 650; line-height: 1.4; letter-spacing: -0.005em; }
.dsx-md [class*="_markdown"] h1 { font-size: 1.42em; margin: 26px 0 12px; }
.dsx-md [class*="_markdown"] h2 { font-size: 1.25em; margin: 24px 0 10px; }
.dsx-md [class*="_markdown"] h3 { font-size: 1.1em; margin: 20px 0 8px; }
.dsx-md [class*="_markdown"] :is(h4, h5, h6) { font-size: 1em; margin: 16px 0 6px; }
.dsx-md [class*="_markdown"] :is(ul, ol) { margin: 10px 0 14px; padding-left: 1.45em; }
.dsx-md [class*="_markdown"] li { margin: 5px 0; padding-left: 2px; line-height: inherit; }
.dsx-md [class*="_markdown"] li::marker { color: var(--dsx-fg-3); }
.dsx-md [class*="_markdown"] li > p { margin: 6px 0; }
.dsx-md [class*="_markdown"] li > :first-child { margin-top: 0; }
.dsx-md [class*="_markdown"] li > :last-child { margin-bottom: 0; }
.dsx-md [class*="_markdown"] strong { font-weight: 650; }
.dsx-md [class*="_markdown"] a { color: var(--dsx-link); font-weight: 500; text-decoration: none; }
.dsx-md [class*="_markdown"] a:hover { text-decoration: underline; text-underline-offset: 3px; }
.dsx-md [class*="_markdown"] :not(pre) > code {
  display: inline;
  box-sizing: border-box;
  padding: 1.5px 6px;
  border-radius: 6px;
  border: 0.5px solid var(--dsx-border);
  background: color-mix(in srgb, var(--dsx-fg) 6%, transparent);
  color: var(--dsx-fg);
  font-family: var(--dsx-code);
  font-size: 0.86em;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.dsx-md [class*="_markdown"] [class*="_fileMention"],
.dsx-md [class*="_markdown"] [class*="_fileLink"] {
  color: var(--dsx-link);
  font-weight: 500;
  cursor: pointer;
  border-bottom: 1px solid color-mix(in srgb, var(--dsx-link) 32%, transparent);
}
.dsx-md [class*="_markdown"] pre {
  margin: 14px 0 16px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--dsx-border);
  background: var(--dsx-surface-2);
  font-family: var(--dsx-code);
  font-size: 0.86em;
  line-height: 1.6;
  overflow: auto;
  tab-size: 2;
  scrollbar-width: thin;
}
.dsx-md [class*="_markdown"] pre code { font-family: inherit; font-size: inherit; }
.dsx-md [class*="_markdown"] blockquote {
  margin: 12px 0 14px;
  padding: 2px 0 2px 14px;
  border-left: 3px solid var(--dsx-border-2);
  color: var(--dsx-fg-2);
}
.dsx-md [class*="_markdown"] hr { margin: 22px 0; border: 0; border-top: 1px solid var(--dsx-border-2); }
.dsx-md [class*="_markdown"] table {
  display: block;
  width: max-content;
  min-width: 100%;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  margin: 14px 0 16px;
  font-size: 0.94em;
  scrollbar-width: thin;
}
.dsx-md [class*="_markdown"] :is(th, td) {
  border: 1px solid var(--dsx-border);
  padding: 7px 10px;
  text-align: left;
  vertical-align: top;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.dsx-md [class*="_markdown"] th { background: color-mix(in srgb, var(--dsx-fg) 4%, transparent); font-weight: 600; }
.dsx-md [class*="_markdown"] img { max-width: 100%; height: auto; border-radius: 10px; background: var(--dsx-surface-2); }
.dsx-md [class*="_markdown"] [class*="_codeBlock"],
.dsx-md [class*="_markdown"] [class*="_fence"] { margin: 14px 0 16px; }

/* 流式光标：跟在最后一个块级元素末尾 */
.dsx-answer[data-streaming="true"] .dsx-md [class*="_markdown"] > :last-child::after {
  content: '';
  display: inline-block;
  width: 2px;
  height: 1.02em;
  margin-left: 3px;
  vertical-align: -0.16em;
  border-radius: 1px;
  background: var(--dsx-fg-2);
  opacity: 0.6;
  animation: dsx-blink 1.05s steps(2, start) infinite;
}
.dsx-answer[data-interrupted="true"]::after { content: ' · ' attr(data-interrupted-label); color: var(--dsx-fg-3); font-size: 12.5px; }
.dsx-answer-images { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
.dsx-image-lightbox { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: clamp(16px, 5vw, 56px); background: color-mix(in srgb, #000 68%, transparent); cursor: zoom-out; }
.dsx-image-large { display: block; max-width: min(94vw, 1400px); max-height: 88vh; width: auto; height: auto; object-fit: contain; border-radius: 12px; box-shadow: 0 18px 60px rgba(0, 0, 0, 0.35); cursor: default; }
.dsx-image-close { position: fixed; top: 18px; right: 18px; display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border: 1px solid color-mix(in srgb, #fff 28%, transparent); border-radius: 50%; background: color-mix(in srgb, #000 42%, transparent); color: #fff; font-size: 25px; line-height: 1; cursor: pointer; }
.dsx-image-close:hover { background: color-mix(in srgb, var(--dsx-brand) 60%, #000); }
@media (max-width: 720px) {
  .dsx-frame { padding-inline: 12px; }
  .dsx-md [class*="_markdown"] table { font-size: 0.9em; }
  .dsx-md [class*="_markdown"] :is(th, td) { padding: 6px 8px; }
  .dsx-image-button { max-width: min(100%, 260px); }
  .dsx-bubble-images img, .dsx-attach-img { max-width: 260px; max-height: 240px; }
  .dsx-image-lightbox { padding: 12px; }
  .dsx-image-large { max-width: 100vw; max-height: 82vh; border-radius: 8px; }
}

/* 运行中状态 */
.dsx-running { display: flex; align-items: center; gap: 8px; margin: 12px 0 4px; color: var(--dsx-fg-2); font-size: 13.5px; line-height: 1.5; }
.dsx-running-label { animation: dsx-pulse 1.8s ease-in-out infinite; }
.dsx-running-time { color: var(--dsx-fg-3); font-variant-numeric: tabular-nums; }

/* 轻提示行（上下文、触发通知、压缩、系统提示词等） */
.dsx-note { margin: 4px 0; min-width: 0; }
.dsx-note-head {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  margin-left: -6px;
  padding: 4px 7px 4px 6px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsx-fg-3);
  font: inherit;
  font-size: 12.5px;
  line-height: 1.5;
  cursor: pointer;
  text-align: left;
}
.dsx-note-head:hover { color: var(--dsx-fg-2); background: var(--dsx-hover); }
.dsx-note-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsx-note-time { flex: none; opacity: 0.8; font-variant-numeric: tabular-nums; }
.dsx-note-body {
  margin: 3px 0 8px 10px;
  padding: 6px 10px;
  border-left: 1.5px solid var(--dsx-border-2);
  color: var(--dsx-fg-2);
  font-size: 12.5px;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 260px;
  overflow: auto;
}
.dsx-note-static { display: flex; align-items: center; gap: 6px; margin: 6px 0; color: var(--dsx-fg-3); font-size: 12.5px; line-height: 1.5; }
.dsx-divider { display: flex; align-items: center; gap: 10px; margin: 16px 0; color: var(--dsx-fg-3); font-size: 12px; line-height: 1.5; }
.dsx-divider::before, .dsx-divider::after { content: ''; flex: 1 1 auto; height: 1px; background: var(--dsx-border); }

/* 错误卡片 */
.dsx-error {
  margin: 10px 0;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d93025) 30%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d93025) 7%, transparent);
  font-size: 13.5px;
  line-height: 1.65;
}
.dsx-error-title { display: flex; align-items: center; gap: 7px; font-weight: 600; color: var(--dsx-fg); }
.dsx-error-title svg { color: var(--dsw-alias-state-error-primary, #d93025); }
.dsx-error-body { margin-top: 4px; color: var(--dsx-fg-2); white-space: pre-wrap; overflow-wrap: anywhere; }

/* 轮次尾部操作（复制回答） */
.dsx-tail { margin: 2px 0 12px; min-height: 2px; }
.dsx-tail-actions { display: inline-flex; gap: 4px; opacity: 0; transition: opacity 140ms ease; }
.dsx-tail:hover .dsx-tail-actions, .dsx-tail:focus-within .dsx-tail-actions { opacity: 1; }
@media (hover: none) { .dsx-tail-actions { opacity: 1; } }
.dsx-icon-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsx-fg-3);
  font: inherit;
  font-size: 12px;
  line-height: 1.5;
  cursor: pointer;
}
.dsx-icon-btn:hover { color: var(--dsx-fg-2); background: var(--dsx-hover); }

/* 加载更早 / 占位 */
.dsx-older { display: flex; justify-content: center; padding: 2px 0 10px; }
.dsx-older button {
  border: 1px solid var(--dsx-border-2);
  background: var(--dsx-surface);
  color: var(--dsx-fg-2);
  border-radius: 999px;
  padding: 4px 14px;
  font: inherit;
  font-size: 12.5px;
  line-height: 1.5;
  cursor: pointer;
}
.dsx-older button:hover:not(:disabled) { border-color: var(--dsx-brand); color: var(--dsx-fg); }
.dsx-older button:disabled { opacity: 0.6; cursor: default; }
.dsx-placeholder { padding: 40px 0; text-align: center; color: var(--dsx-fg-3); font-size: 13px; line-height: 1.6; }

/* 回到底部浮动按钮（sticky 在滚动容器视口底部） */
.dsx-to-bottom-wrap { position: sticky; bottom: 18px; display: flex; justify-content: center; height: 0; pointer-events: none; z-index: 6; }
.dsx-to-bottom {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--dsx-border-2);
  background: var(--dsx-surface);
  color: var(--dsx-fg-2);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transform: translateY(-50%);
}
.dsx-to-bottom:hover { color: var(--dsx-fg); border-color: var(--dsx-brand); }
.dsx-to-bottom:focus-visible { border-color: var(--dsx-brand); }

/* 头部快捷切换 */
.dsx-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-right: 4px;
  padding: 2px;
  border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2, #f3f4f6) 72%, transparent);
  box-sizing: border-box;
  vertical-align: middle;
}
.dsx-switch-btn {
  appearance: none;
  border: 0;
  margin: 0;
  padding: 4px 9px;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #7a828c);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}
.dsx-switch-btn:hover { color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))); }
.dsx-switch-btn[aria-pressed="true"] {
  background: var(--dsw-alias-bg-layer-1, #fff);
  color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328)));
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}
.dsx-switch-btn:focus-visible { outline-offset: -1px; }

/* dafy-whale-theme 可能使用独立的主题根属性，令牌仍由上面的变量链统一接入。 */
@media (prefers-reduced-motion: reduce) {
  .dsx-view *, .dsx-view *::before, .dsx-view *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
}

/* ===================== 原版样式调整（仅原生对话视图） ===================== */
html[data-dsx-orig-width="on"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) {
  --dsh-chat-content-width: var(--dsx-orig-width, 880px);
  --dsh-composer-card-max-width: calc(var(--dsx-orig-width, 880px) + 32px);
}
html[data-dsx-orig-font="on"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) {
  --dsh-content-font-size: var(--dsx-orig-font-size, 14px);
  --dsh-content-font-delta: calc(var(--dsx-orig-font-size, 14px) - 14px);
  --dsh-content-font-size-secondary: min(calc(var(--dsx-orig-font-size, 14px) - 1px), max(13px, calc(var(--dsx-orig-font-size, 14px) - 2px)));
  --dsh-content-font-delta-secondary: calc(var(--dsh-content-font-size-secondary) - 13px);
}
html[data-dsx-orig-bubble="blue"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-message-bubble] {
  background: color-mix(in srgb, #4d8dff 12%, var(--dsw-alias-bg-layer-1, #fff));
  border-radius: 18px;
}
html[data-dsx-orig-dim="1"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-conversation-scroll] :is([data-step-process], [data-chat-flow-kind="tool-call"], [data-chat-group-part="reasoning"]) {
  opacity: 0.72;
}
html[data-dsx-orig-density="compact"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > :is([data-chat-flow-kind], [data-chat-group-key]) { margin-top: 2px !important; }
html[data-dsx-orig-density="compact"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > [data-chat-group-part="response"] { margin-top: 8px !important; }
html[data-dsx-orig-density="compact"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > [data-chat-flow-kind="turn-process"] { margin-top: 10px !important; }
html[data-dsx-orig-density="relaxed"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > :is([data-chat-flow-kind], [data-chat-group-key]) { margin-top: 6px !important; }
html[data-dsx-orig-density="relaxed"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > [data-chat-group-part="response"] { margin-top: 16px !important; }
html[data-dsx-orig-density="relaxed"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > [data-chat-flow-kind="turn-process"] { margin-top: 22px !important; }
html[data-dsx-orig-density="relaxed"] [data-conversation-content]:has([data-slot="conversation.view"] > [data-plugin="@deepseek-ai/dsh-client-ui-chat"]) [data-slot="conversation.chat.flow"] > [data-chat-flow-kind="user"] { margin-top: 16px !important; }

/* ===================== 设置页面 ===================== */
.dsx-set {
  padding: 24px 28px 56px;
  max-width: 860px;
  margin: 0 auto;
  color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328)));
  font-size: 14px;
  line-height: 1.6;
  box-sizing: border-box;
}
.dsx-set-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.dsx-set-title { margin: 0; font-size: 21px; font-weight: 650; line-height: 1.3; }
.dsx-set-sub { margin: 6px 0 0; max-width: 640px; color: var(--dsw-alias-label-secondary, var(--dafy-whale-text-secondary, var(--whale-text-secondary, #59636e))); font-size: 13px; line-height: 1.65; }
.dsx-set-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, var(--dafy-whale-border-strong, var(--whale-border-strong, rgba(31, 35, 40, 0.14))));
  color: var(--dsw-alias-label-secondary, var(--dafy-whale-text-secondary, var(--whale-text-secondary, #59636e)));
  font-size: 12px;
  line-height: 1.5;
  white-space: nowrap;
}
.dsx-card {
  margin-top: 16px;
  padding: 4px 16px 6px;
  border: 1px solid var(--dsw-alias-border-l1, var(--dafy-whale-border, var(--whale-border, rgba(31, 35, 40, 0.09))));
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1, var(--dafy-whale-surface, var(--whale-surface, #ffffff)));
}
.dsx-card-head { padding: 12px 0 6px; }
.dsx-card-title { margin: 0; font-size: 13.5px; font-weight: 650; color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))); }
.dsx-card-desc { margin: 4px 0 0; font-size: 12.5px; color: var(--dsw-alias-label-tertiary, var(--dafy-whale-text-tertiary, var(--whale-text-tertiary, #818b98))); line-height: 1.6; }
.dsx-field { display: flex; align-items: center; gap: 16px; padding: 11px 0; border-top: 0.5px solid var(--dsw-alias-border-l1, var(--dafy-whale-border, var(--whale-border, rgba(31, 35, 40, 0.09)))); }
.dsx-field-text { flex: 1 1 auto; min-width: 0; }
.dsx-field-label { font-size: 13.5px; font-weight: 500; color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))); }
.dsx-field-hint { margin-top: 2px; font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dafy-whale-text-tertiary, var(--whale-text-tertiary, #818b98))); line-height: 1.55; }
.dsx-field-ctl { flex: 0 0 auto; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
@media (max-width: 720px) {
  .dsx-set { padding: 18px 14px 40px; }
  .dsx-field { flex-direction: column; align-items: stretch; gap: 8px; }
  .dsx-field-ctl { justify-content: flex-start; }
}
.dsx-seg {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px;
  max-width: 100%;
  padding: 2px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))) 6%, transparent);
}
.dsx-seg-btn {
  appearance: none;
  border: 0;
  margin: 0;
  padding: 5px 10px;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--dafy-whale-text-secondary, var(--whale-text-secondary, #59636e)));
  font: inherit;
  font-size: 12.5px;
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
}
.dsx-seg-btn:hover { color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))); }
.dsx-seg-btn[aria-pressed="true"] {
  background: var(--dsw-alias-bg-layer-1, #fff);
  color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328)));
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}
.dsx-range { display: inline-flex; align-items: center; gap: 10px; }
.dsx-range input[type="range"] { width: 150px; accent-color: var(--dsw-alias-brand-primary, var(--dafy-whale-accent, var(--whale-accent, #4d8dff))); }
.dsx-range-val { min-width: 58px; text-align: right; font-size: 12.5px; color: var(--dsw-alias-label-secondary, var(--dafy-whale-text-secondary, var(--whale-text-secondary, #59636e))); font-variant-numeric: tabular-nums; }
.dsx-toggle {
  position: relative;
  width: 40px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))) 18%, transparent);
  cursor: pointer;
  transition: background 140ms ease;
  flex: none;
}
.dsx-toggle::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--dsw-alias-bg-layer-1, #fff);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  transition: transform 140ms ease;
}
.dsx-toggle[aria-checked="true"] { background: var(--dsw-alias-brand-primary, var(--dafy-whale-accent, var(--whale-accent, #4d8dff))); }
.dsx-toggle[aria-checked="true"]::after { transform: translateX(16px); }
.dsx-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2, var(--dafy-whale-border-strong, var(--whale-border-strong, rgba(31, 35, 40, 0.14))));
  border-radius: 9px;
  padding: 6px 12px;
  background: var(--dsw-alias-bg-layer-2, var(--dafy-whale-surface-muted, var(--whale-surface-muted, #f5f6f8)));
  color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328)));
  font: inherit;
  font-size: 12.5px;
  line-height: 1.4;
  cursor: pointer;
}
.dsx-btn:hover { border-color: var(--dsw-alias-brand-primary, var(--dafy-whale-accent, var(--whale-accent, #4d8dff))); }
.dsx-set-foot { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
.dsx-set-note { font-size: 12px; color: var(--dsw-alias-label-tertiary, var(--dafy-whale-text-tertiary, var(--whale-text-tertiary, #818b98))); }
.dsx-saved { color: var(--dsw-alias-state-success-primary, #1a7f37); font-size: 12px; }

/* 设置页内的样式预览 */
.dsx-preview {
  margin: 6px 0 10px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px dashed var(--dsw-alias-border-l2, var(--dafy-whale-border-strong, var(--whale-border-strong, rgba(31, 35, 40, 0.14))));
  background: var(--dsw-alias-bg-base, var(--dafy-whale-bg-base, var(--whale-bg-base, #ffffff)));
  color: var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328)));
  font-size: var(--dsx-codex-font-size, 15px);
  line-height: var(--dsx-codex-line-height, 1.75);
  overflow: hidden;
}
.dsx-pv-meta { display: flex; align-items: center; gap: 5px; width: fit-content; color: var(--dsw-alias-label-tertiary, var(--dafy-whale-text-tertiary, var(--whale-text-tertiary, #818b98))); font-size: 12.5px; line-height: 1.5; }
.dsx-pv-step { display: flex; align-items: center; gap: 7px; width: fit-content; margin-top: 4px !important; color: var(--dsw-alias-label-secondary, var(--dafy-whale-text-secondary, var(--whale-text-secondary, #59636e))); font-size: 13px; line-height: 1.5; }
.dsx-pv-bubble { display: flex; justify-content: flex-end; margin-bottom: 10px; }
.dsx-pv-bubble span { display: inline-block; padding: 8px 14px; border-radius: 16px; font-size: 13px; line-height: 1.6; background: color-mix(in srgb, #4d8dff 12%, var(--dsw-alias-bg-layer-1, #fff)); border: 1px solid color-mix(in srgb, #4d8dff 13%, transparent); }
.dsx-pv-bubble[data-bubble="neutral"] span { background: color-mix(in srgb, var(--dsw-alias-label-primary, var(--dafy-whale-text-primary, var(--whale-text-primary, #1f2328))) 5.5%, var(--dsw-alias-bg-layer-1, #fff)); border-color: transparent; }
.dsx-pv-text { margin-top: 8px !important; }

@keyframes dsx-spin { to { transform: rotate(360deg); } }
@keyframes dsx-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.52; } }
@keyframes dsx-blink { 0%, 100% { opacity: 0.6; } 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .dsx-step[data-live="true"] .dsx-step-label,
  .dsx-running-label,
  .dsx-answer[data-streaming="true"] .dsx-md [class*="_markdown"] > :last-child::after { animation: none; }
  .dsx-rail-marker, .dsx-step-chev, .dsx-turn-meta svg, .dsx-toggle, .dsx-toggle::after { transition: none; }
}
`
