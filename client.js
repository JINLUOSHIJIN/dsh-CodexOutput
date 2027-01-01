window.__ModuleLoader__.load({
  id: "dsh-codex-output",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
/* dsh-codex-output v0.2.1 — 浏览器端 bundle（由 src/client 构建生成，请勿直接手改）。 */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  applyPrefsToDocument: () => applyPrefsToDocument,
  clearPrefsFromDocument: () => clearPrefsFromDocument,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var React5 = __toESM(require("react"), 1);

// src/client/logic.js
var PREFS_STORAGE_KEY = "dsh.codex-output.prefs.v1";
var DEFAULT_PREFS = Object.freeze({
  version: 2,
  defaultMode: "original",
  showSwitch: true,
  codex: {
    fontFamily: "theme",
    fontSize: 15,
    lineHeight: 1.75,
    contentWidth: 780,
    showRail: false,
    railOffset: 8,
    showTurnMeta: true,
    defaultExpandGroups: false,
    reasoning: "collapsed",
    summaryStyle: "counts",
    streamMode: "smooth",
    typewriterCps: 60,
    showCopy: true,
    userBubble: "blue"
  },
  original: {
    fontSize: 100,
    contentWidth: 0,
    density: "native",
    userBubble: "native",
    dimProcess: false
  }
});
var FONT_FAMILIES = ["theme", "sans", "serif", "mono"];
var REASONING_MODES = ["hidden", "collapsed", "expanded"];
var SUMMARY_STYLES = ["counts", "compact"];
var STREAM_MODES = ["instant", "smooth", "typewriter"];
var BUBBLE_STYLES = ["blue", "neutral"];
var ORIGINAL_DENSITIES = ["native", "compact", "relaxed"];
var ORIGINAL_BUBBLES = ["native", "blue"];
function normalizeLang(lang) {
  return typeof lang === "string" && lang.toLowerCase().startsWith("zh") ? "zh" : "en";
}
function clampNumber(value, min, max, fallback, step = 0) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  const clamped = Math.min(max, Math.max(min, n));
  if (step > 0) return Math.round(Math.round(clamped / step) * step * 1e6) / 1e6;
  return clamped;
}
function pickEnum(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}
function pickBool(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}
function normalizePrefs(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const codex = source.codex && typeof source.codex === "object" ? source.codex : {};
  const original = source.original && typeof source.original === "object" ? source.original : {};
  const d = DEFAULT_PREFS;
  const originalWidth = clampNumber(original.contentWidth, 0, 1200, d.original.contentWidth, 0);
  return {
    version: 2,
    defaultMode: pickEnum(source.defaultMode, ["original", "codex"], d.defaultMode),
    showSwitch: pickBool(source.showSwitch, d.showSwitch),
    codex: {
      fontFamily: pickEnum(codex.fontFamily, FONT_FAMILIES, d.codex.fontFamily),
      fontSize: clampNumber(codex.fontSize, 13, 19, d.codex.fontSize, 0.5),
      lineHeight: clampNumber(codex.lineHeight, 1.45, 2.05, d.codex.lineHeight, 0.05),
      contentWidth: clampNumber(codex.contentWidth, 600, 1040, d.codex.contentWidth, 10),
      showRail: pickBool(codex.showRail, d.codex.showRail),
      railOffset: clampNumber(codex.railOffset, 0, 240, d.codex.railOffset, 4),
      showTurnMeta: pickBool(codex.showTurnMeta, d.codex.showTurnMeta),
      defaultExpandGroups: pickBool(codex.defaultExpandGroups, d.codex.defaultExpandGroups),
      reasoning: pickEnum(codex.reasoning, REASONING_MODES, d.codex.reasoning),
      summaryStyle: pickEnum(codex.summaryStyle, SUMMARY_STYLES, d.codex.summaryStyle),
      streamMode: pickEnum(codex.streamMode, STREAM_MODES, d.codex.streamMode),
      typewriterCps: clampNumber(codex.typewriterCps, 15, 240, d.codex.typewriterCps, 5),
      showCopy: pickBool(codex.showCopy, d.codex.showCopy),
      userBubble: pickEnum(codex.userBubble, BUBBLE_STYLES, d.codex.userBubble)
    },
    original: {
      fontSize: clampNumber(original.fontSize, 85, 125, d.original.fontSize, 1),
      contentWidth: originalWidth < 560 ? 0 : clampNumber(originalWidth, 560, 1200, 780, 10),
      density: pickEnum(original.density, ORIGINAL_DENSITIES, d.original.density),
      userBubble: pickEnum(original.userBubble, ORIGINAL_BUBBLES, d.original.userBubble),
      dimProcess: pickBool(original.dimProcess, d.original.dimProcess)
    }
  };
}
function loadPrefs(storage) {
  try {
    if (!storage || typeof storage.getItem !== "function") return normalizePrefs(null);
    const text = storage.getItem(PREFS_STORAGE_KEY);
    if (!text) return normalizePrefs(null);
    const raw = JSON.parse(text);
    if (raw && typeof raw === "object" && raw.version < 2) {
      raw.version = 2;
      raw.codex = { ...raw.codex && typeof raw.codex === "object" ? raw.codex : {}, showRail: false };
      try {
        storage.setItem(PREFS_STORAGE_KEY, JSON.stringify(raw));
      } catch {
      }
    }
    return normalizePrefs(raw);
  } catch {
    return normalizePrefs(null);
  }
}
function savePrefs(storage, prefs) {
  try {
    if (!storage || typeof storage.setItem !== "function") return false;
    storage.setItem(PREFS_STORAGE_KEY, JSON.stringify(normalizePrefs(prefs)));
    return true;
  } catch {
    return false;
  }
}
function formatDuration(ms, lang = "zh") {
  if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "";
  const total = Math.max(1, Math.round(ms / 1e3));
  const h5 = Math.floor(total / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  if (normalizeLang(lang) === "en") {
    if (h5 > 0) return m > 0 ? `${h5}h ${m}m` : `${h5}h`;
    if (m > 0) return s > 0 ? `${m}m ${s}s` : `${m}m`;
    return `${s}s`;
  }
  if (h5 > 0) return m > 0 ? `${h5}\u5C0F\u65F6${m}\u5206` : `${h5}\u5C0F\u65F6`;
  if (m > 0) return s > 0 ? `${m}\u5206${s}\u79D2` : `${m}\u5206`;
  return `${s}\u79D2`;
}
function formatTurnDuration(ms, lang = "zh") {
  const text = formatDuration(ms, lang);
  if (text === "") return "";
  return normalizeLang(lang) === "en" ? `Took ${text}` : `\u7528\u65F6 ${text}`;
}
function formatClock(timestamp) {
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) return "";
  try {
    const date = new Date(timestamp);
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  } catch {
    return "";
  }
}
function turnDurationMs(turn) {
  if (!turn || typeof turn !== "object") return null;
  const start = turn.start && typeof turn.start.time === "number" ? turn.start.time : null;
  const end = turn.end && typeof turn.end.time === "number" ? turn.end.time : null;
  if (start === null || end === null) return null;
  return Math.max(0, end - start);
}
var PHRASES = {
  zh: {
    closed: {
      read: ["\u5DF2\u8BFB\u53D6", "\u4E2A\u6587\u4EF6"],
      readImage: ["\u5DF2\u8BFB\u53D6", "\u5F20\u56FE\u7247"],
      search: ["\u5DF2\u641C\u7D22", "\u6B21\u4EE3\u7801"],
      write: ["\u5DF2\u5199\u5165", "\u4E2A\u6587\u4EF6"],
      edit: ["\u5DF2\u7F16\u8F91", "\u4E2A\u6587\u4EF6"],
      commands: ["\u5DF2\u8FD0\u884C", "\u6761\u547D\u4EE4"],
      code: ["\u5DF2\u8FD0\u884C", "\u6BB5\u4EE3\u7801"],
      webSearch: ["\u5DF2\u641C\u7D22", "\u6B21\u7F51\u9875"],
      webFetch: ["\u5DF2\u8BBF\u95EE", "\u4E2A\u7F51\u9875"],
      subagents: ["\u5DF2\u8C03\u7528", "\u4E2A\u5B50\u4EE3\u7406"],
      plan: ["\u5DF2\u66F4\u65B0", "\u6B21\u8BA1\u5212"],
      questions: ["\u5DF2\u63D0\u51FA", "\u4E2A\u95EE\u9898"],
      tools: ["\u5DF2\u8C03\u7528", "\u6B21\u5DE5\u5177"],
      context: ["\u5DF2\u6CE8\u5165", "\u6761\u4E0A\u4E0B\u6587"]
    },
    running: {
      read: "\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",
      readImage: "\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",
      search: "\u6B63\u5728\u641C\u7D22\u4EE3\u7801",
      write: "\u6B63\u5728\u5199\u5165\u6587\u4EF6",
      edit: "\u6B63\u5728\u7F16\u8F91\u6587\u4EF6",
      commands: "\u6B63\u5728\u8FD0\u884C\u547D\u4EE4",
      code: "\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",
      webSearch: "\u6B63\u5728\u641C\u7D22\u7F51\u9875",
      webFetch: "\u6B63\u5728\u8BBF\u95EE\u7F51\u9875",
      subagents: "\u6B63\u5728\u534F\u8C03\u5B50\u4EE3\u7406",
      plan: "\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",
      questions: "\u7B49\u5F85\u4F60\u7684\u64CD\u4F5C",
      tools: "\u6B63\u5728\u8C03\u7528\u5DE5\u5177",
      context: "\u6B63\u5728\u5206\u6790\u8BF7\u6C42"
    },
    preparing: {
      read: "\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",
      readImage: "\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",
      search: "\u51C6\u5907\u641C\u7D22\u4EE3\u7801",
      write: "\u51C6\u5907\u5199\u5165\u6587\u4EF6",
      edit: "\u51C6\u5907\u7F16\u8F91\u6587\u4EF6",
      commands: "\u51C6\u5907\u8FD0\u884C\u547D\u4EE4",
      code: "\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",
      webSearch: "\u51C6\u5907\u641C\u7D22\u7F51\u9875",
      webFetch: "\u51C6\u5907\u8BBF\u95EE\u7F51\u9875",
      subagents: "\u51C6\u5907\u534F\u8C03\u5B50\u4EE3\u7406",
      plan: "\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",
      questions: "\u51C6\u5907\u5411\u4F60\u63D0\u95EE",
      tools: "\u51C6\u5907\u8C03\u7528\u5DE5\u5177",
      context: "\u51C6\u5907\u5206\u6790\u8BF7\u6C42"
    },
    thinking: "\u6B63\u5728\u601D\u8003\u2026",
    analyzed: "\u5DF2\u5B8C\u6210\u5206\u6790",
    steps: (n) => `\u5DF2\u5B8C\u6210 ${n} \u6B65\u64CD\u4F5C`,
    fallback: (n) => `\u5DF2\u8C03\u7528 ${n} \u6B21\u5DE5\u5177`,
    sep: "\uFF0C",
    etc: " \u7B49"
  },
  en: {
    closed: {
      read: ["Read", "files"],
      readImage: ["Read", "images"],
      search: ["Searched", "times"],
      write: ["Wrote", "files"],
      edit: ["Edited", "files"],
      commands: ["Ran", "commands"],
      code: ["Ran", "code blocks"],
      webSearch: ["Searched web", "times"],
      webFetch: ["Fetched", "pages"],
      subagents: ["Ran", "subagents"],
      plan: ["Updated plan", "times"],
      questions: ["Asked", "questions"],
      tools: ["Called", "tools"],
      context: ["Injected", "context items"]
    },
    running: {
      read: "Reading files",
      readImage: "Reading images",
      search: "Searching code",
      write: "Writing files",
      edit: "Editing files",
      commands: "Running command",
      code: "Running code",
      webSearch: "Searching the web",
      webFetch: "Fetching page",
      subagents: "Coordinating subagents",
      plan: "Updating plan",
      questions: "Waiting for your input",
      tools: "Calling a tool",
      context: "Analyzing request"
    },
    preparing: {
      read: "Preparing to read",
      readImage: "Preparing to read image",
      search: "Preparing to search",
      write: "Preparing to write",
      edit: "Preparing to edit",
      commands: "Preparing to run a command",
      code: "Preparing to run code",
      webSearch: "Preparing web search",
      webFetch: "Preparing to fetch",
      subagents: "Preparing subagents",
      plan: "Preparing plan update",
      questions: "Preparing a question",
      tools: "Preparing a tool call",
      context: "Preparing request analysis"
    },
    thinking: "Thinking\u2026",
    analyzed: "Analysis complete",
    steps: (n) => `Completed ${n} steps`,
    fallback: (n) => `Called tools ${n} times`,
    sep: ", ",
    etc: "\u2026"
  }
};
function phraseTable(lang) {
  return PHRASES[normalizeLang(lang)];
}
function categoryPhrase(kind, count, lang = "zh") {
  const table = phraseTable(lang);
  const entry = table.closed[kind];
  if (!entry) return table.fallback(count);
  return `${entry[0]} ${count} ${entry[1]}`;
}
function runningPhrase(kind, lang = "zh") {
  const table = phraseTable(lang);
  return table.running[kind] ?? table.running.tools;
}
function preparingPhrase(kind, lang = "zh") {
  const table = phraseTable(lang);
  return table.preparing[kind] ?? table.preparing.tools;
}
function buildGroupLabel(summary, closed, prefs, lang = "zh") {
  const s = summary && typeof summary === "object" ? summary : {};
  const table = phraseTable(lang);
  const counts = Array.isArray(s.counts) ? s.counts.filter((c) => c && typeof c.kind === "string" && Number(c.count) > 0) : [];
  const summaryStyle = prefs && prefs.summaryStyle === "compact" ? "compact" : "counts";
  if (!closed) {
    if (s.running) {
      const label2 = s.preparing === true ? preparingPhrase(s.running, lang) : runningPhrase(s.running, lang);
      return { label: label2, kind: s.running, detail: typeof s.runningDetail === "string" ? s.runningDetail : "", live: true };
    }
    return { label: table.thinking, kind: "thinking", detail: "", live: true };
  }
  const top = counts[0];
  if (!top) return { label: table.analyzed, kind: "thinking", detail: "", live: false };
  if (summaryStyle === "compact") {
    const total = counts.reduce((sum, item) => sum + Number(item.count || 0), 0);
    return { label: table.steps(total), kind: top.kind, detail: "", live: false };
  }
  let label = categoryPhrase(top.kind, top.count, lang);
  if (counts[1]) label += table.sep + categoryPhrase(counts[1].kind, counts[1].count, lang);
  if (counts.length > 2) label += table.etc;
  return { label, kind: top.kind, detail: "", live: false };
}
function classifyTool(name2) {
  const raw = typeof name2 === "string" ? name2 : "";
  if (raw === "read") return "read";
  if (raw === "read_image") return "readImage";
  if (raw === "grep" || raw === "glob" || raw.endsWith("_inspect")) return "search";
  if (raw === "write") return "write";
  if (raw === "edit" || raw === "apply_patch") return "edit";
  if (["bash", "pwsh", "exec_command", "write_stdin"].includes(raw) || raw.startsWith("terminal_")) return "commands";
  if (raw === "run_code" || raw === "cua_run_code") return "code";
  if (raw === "web_search") return "webSearch";
  if (raw === "web_fetch") return "webFetch";
  if (raw === "subagent" || raw.startsWith("subagent_")) return "subagents";
  if (["todo_write", "create_goal", "update_goal", "get_goal"].includes(raw)) return "plan";
  if (raw === "ask_user_question" || raw === "request_user_input") return "questions";
  return "tools";
}
var TOOL_LABELS = {
  zh: {
    read: "\u8BFB\u53D6\u6587\u4EF6",
    readImage: "\u8BFB\u53D6\u56FE\u7247",
    search: "\u641C\u7D22\u4EE3\u7801",
    write: "\u5199\u5165\u6587\u4EF6",
    edit: "\u7F16\u8F91\u6587\u4EF6",
    commands: "\u8FD0\u884C\u547D\u4EE4",
    code: "\u8FD0\u884C\u4EE3\u7801",
    webSearch: "\u641C\u7D22\u7F51\u9875",
    webFetch: "\u8BBF\u95EE\u7F51\u9875",
    subagents: "\u534F\u8C03\u5B50\u4EE3\u7406",
    plan: "\u66F4\u65B0\u8BA1\u5212",
    questions: "\u5411\u4F60\u63D0\u95EE",
    tools: "\u8C03\u7528\u5DE5\u5177"
  },
  en: {
    read: "Read file",
    readImage: "Read image",
    search: "Search code",
    write: "Write file",
    edit: "Edit file",
    commands: "Run command",
    code: "Run code",
    webSearch: "Web search",
    webFetch: "Fetch page",
    subagents: "Subagent",
    plan: "Update plan",
    questions: "Ask user",
    tools: "Call tool"
  }
};
function toolLabel(name2, lang = "zh") {
  const table = TOOL_LABELS[normalizeLang(lang)];
  return table[classifyTool(name2)] ?? table.tools;
}
var DETAIL_KEYS = [
  "description",
  "title",
  "objective",
  "task",
  "task_name",
  "name",
  "question",
  "command",
  "cmd",
  "query",
  "queries",
  "pattern",
  "url",
  "uri",
  "file_path",
  "path",
  "target",
  "prompt",
  "message"
];
function cleanDetail(value) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim();
}
function truncateText(text, max) {
  if (typeof text !== "string") return "";
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(1, max - 1))}\u2026`;
}
function extractToolDetail(root, max = 160) {
  if (!root || typeof root !== "object") return "";
  const args = root.args;
  if (args && typeof args === "object" && typeof args.text === "function") {
    for (const key of DETAIL_KEYS) {
      try {
        const text = cleanDetail(args.text(key));
        if (text !== "") return truncateText(text, max);
      } catch {
      }
    }
  }
  const raw = typeof root.argsRaw === "string" ? root.argsRaw : root.call && typeof root.call.argsRaw === "string" ? root.call.argsRaw : "";
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const key of DETAIL_KEYS) {
          const value = parsed[key];
          if (typeof value === "string") {
            const text = cleanDetail(value);
            if (text !== "") return truncateText(text, max);
          }
          if (Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === "string")) {
            const text = cleanDetail(value.join(", "));
            if (text !== "") return truncateText(text, max);
          }
        }
      }
    } catch {
    }
  }
  return "";
}
function toolStatus(root) {
  if (!root || typeof root !== "object") return "running";
  if (root.phase === "preparing" || root.phase === "start") return "running";
  if (root.kind === "tool-result") return root.isError === true ? "error" : "ok";
  return "running";
}
function toolOutputText(root, max = 4e3) {
  if (!root || typeof root !== "object" || !Array.isArray(root.content)) return "";
  const parts = [];
  for (const block of root.content) {
    if (block && block.type === "text" && typeof block.text === "string") parts.push(block.text);
  }
  const text = parts.join("\n").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(1, max - 1))}\u2026`;
}
function toolDurationMs(root) {
  if (!root || typeof root !== "object") return null;
  const start = typeof root.callTime === "number" ? root.callTime : null;
  const end = typeof root.time === "number" ? root.time : null;
  if (start === null || end === null) return null;
  return Math.max(0, end - start);
}
function contentText(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  const parts = [];
  for (const block of content) {
    if (block && block.type === "text" && typeof block.text === "string") parts.push(block.text);
  }
  return parts.join("\n").trim();
}
function answerText(blocks) {
  if (!Array.isArray(blocks)) return "";
  const parts = [];
  for (const block of blocks) {
    if (block && block.kind === "text" && typeof block.text === "string" && block.text.trim() !== "") {
      parts.push(block.text.trim());
    }
  }
  return parts.join("\n\n");
}
function reasoningTexts(blocks) {
  if (!Array.isArray(blocks)) return [];
  const out = [];
  for (const block of blocks) {
    if (block && block.kind === "reasoning" && typeof block.text === "string" && block.text.trim() !== "") {
      out.push(block.text.trim());
    }
  }
  return out;
}
function formatQuestionReply(data, lang = "zh") {
  const en = normalizeLang(lang) === "en";
  const questions = data && Array.isArray(data.questions) ? data.questions : [];
  const answers = data && Array.isArray(data.answers) ? data.answers : [];
  const byId = /* @__PURE__ */ new Map();
  for (const answer of answers) {
    if (answer && typeof answer.id === "string") byId.set(answer.id, answer);
  }
  if (questions.length === 0) {
    const text = data && typeof data.text === "string" ? data.text.trim() : "";
    return text === "" ? [] : [{ header: "", question: "", answer: text }];
  }
  return questions.map((question) => {
    const q = question && typeof question === "object" ? question : {};
    const answer = byId.get(q.id);
    const selected = answer && Array.isArray(answer.selected) ? answer.selected.filter((value) => typeof value === "string" && value !== "") : [];
    const custom = answer && typeof answer.custom === "string" && answer.custom.trim() !== "" ? [answer.custom.trim()] : [];
    const values = [...selected, ...custom];
    return {
      header: typeof q.header === "string" && q.header !== q.question ? q.header : "",
      question: typeof q.question === "string" ? q.question : "",
      answer: values.length > 0 ? values.join(en ? ", " : "\u3001") : en ? "Skipped" : "\u5DF2\u8DF3\u8FC7"
    };
  });
}
function imageAttachments(blocks) {
  if (!Array.isArray(blocks)) return [];
  const out = [];
  for (const block of blocks) {
    if (block && block.kind === "image" && block.attachment) out.push(block.attachment);
  }
  return out;
}
function markdownToPlain(markdown) {
  if (typeof markdown !== "string") return "";
  let text = markdown;
  text = text.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code) => code.replace(/\n$/, ""));
  text = text.replace(/`([^`\n]+)`/g, "$1");
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => label && label !== url ? `${label} (${url})` : label || url);
  text = text.replace(/^#{1,6}\s+/gm, "");
  text = text.replace(/^\s{0,3}>\s?/gm, "");
  text = text.replace(/(\*\*|__)(.*?)\1/g, "$2");
  text = text.replace(/(?<![\w*])\*(?!\s)([^*\n]+)\*(?![\w*])/g, "$1");
  text = text.replace(/^\s*[-*+]\s+/gm, "\u2022 ");
  return text.trim();
}
function looksLikeFilePath(value) {
  if (typeof value !== "string") return false;
  const text = value.trim();
  if (text === "" || text.length > 240 || /\s/.test(text)) return false;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) return false;
  const hasSeparator = /[\\/]/.test(text);
  const hasExtension = /\.[A-Za-z0-9]{1,12}$/.test(text);
  if (!hasSeparator && !hasExtension) return false;
  if (/^[a-z][a-z0-9+.-]*:/i.test(text) && !/^[A-Za-z]:[\\/]/.test(text)) return false;
  return true;
}
var FILE_ADDRESS_PREFIX = "dsh-resource://file/";
function encodeSegment(segment) {
  return encodeURIComponent(segment).replace(/%3A/gi, ":");
}
function encodePath(path) {
  return path.split("/").map(encodeSegment).join("/");
}
function isAbsolutePath(path) {
  if (typeof path !== "string" || path === "") return false;
  return /^[A-Za-z]:[\\/]/.test(path) || /^[\\/]/.test(path);
}
function resolveWorkspacePath(cwd, path) {
  if (isAbsolutePath(path)) return path;
  if (typeof cwd !== "string" || cwd === "") return path;
  const windows = /^[A-Za-z]:[\\/]/.test(cwd) || cwd.includes("\\");
  const separator = windows ? "\\" : "/";
  const base = cwd.replace(/[/\\]+$/, "");
  const relative = String(path).replace(/^(?:\.?[/\\])+/, "");
  return `${base}${separator}${relative}`;
}
function sessionFileAddress(sessionId, path) {
  const normalized = String(path).replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
  return `${FILE_ADDRESS_PREFIX}session/${encodeSegment(String(sessionId))}/${encodePath(normalized)}`;
}
function clampRatio(ratio) {
  const value = typeof ratio === "number" && Number.isFinite(ratio) ? ratio : 0;
  return Math.min(1, Math.max(0, value));
}
function snapRailRatio(anchors, ratio, threshold = 0.022) {
  const raw = clampRatio(ratio);
  if (!Array.isArray(anchors) || anchors.length === 0) return { ratio: raw, anchor: null };
  let best = null;
  let bestDist = Infinity;
  for (const anchor of anchors) {
    if (!anchor || anchor.major !== true || typeof anchor.ratio !== "number" || !Number.isFinite(anchor.ratio)) continue;
    const dist = Math.abs(clampRatio(anchor.ratio) - raw);
    if (dist < bestDist) {
      bestDist = dist;
      best = anchor;
    }
  }
  if (best !== null && bestDist <= threshold) return { ratio: clampRatio(best.ratio), anchor: best };
  return { ratio: raw, anchor: null };
}
function pickRailPreview(rows, targetY) {
  if (!Array.isArray(rows) || rows.length === 0) return null;
  const y = typeof targetY === "number" && Number.isFinite(targetY) ? targetY : 0;
  let chosen = null;
  let first = null;
  for (const row of rows) {
    if (!row || typeof row.top !== "number" || !Number.isFinite(row.top)) continue;
    if (first === null || row.top < first.top) first = row;
    if (row.top <= y && (chosen === null || row.top >= chosen.top)) chosen = row;
  }
  return chosen ?? first;
}
function formatRailPercent(ratio) {
  return `${Math.round(clampRatio(ratio) * 100)}%`;
}
function railMarkdownExcerpt(markdown, max = 1200) {
  let text = typeof markdown === "string" ? markdown : "";
  if (!text) return "";
  const limit = typeof max === "number" && Number.isFinite(max) && max > 80 ? Math.floor(max) : 1200;
  if (text.length > limit * 2) text = text.slice(0, limit * 2);
  text = text.replace(/\r\n?/g, "\n").replace(/```[\s\S]*?(?:```|$)/g, "\n").replace(/~~~[\s\S]*?(?:~~~|$)/g, "\n").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length > limit) {
    const cut = text.slice(0, limit);
    const breakAt = cut.lastIndexOf("\n");
    const clipped = breakAt > limit * 0.55 ? cut.slice(0, breakAt) : cut;
    text = `${clipped.trimEnd()}\u2026`;
  }
  return text;
}
function dedupeRailMajors(anchors) {
  if (!Array.isArray(anchors)) return anchors;
  const seen = /* @__PURE__ */ new Set();
  for (let i = anchors.length - 1; i >= 0; i -= 1) {
    const anchor = anchors[i];
    if (!anchor || anchor.major !== true) continue;
    if (seen.has(anchor.ratio)) anchor.major = false;
    else seen.add(anchor.ratio);
  }
  return anchors;
}
function pickRailCard(anchors, row) {
  if (!row || typeof row !== "object") return null;
  const list = Array.isArray(anchors) ? anchors : [];
  const turn = typeof row.turn === "number" && row.turn > 0 ? row.turn : 0;
  if (turn === 0) {
    return { turn: 0, prompt: row.title || "", lead: row.text || "", markdown: row.md || "", row, answer: null };
  }
  const inTurn = list.filter((item) => item && item.turn === turn);
  const promptRow = inTurn.find((item) => item.isPrompt === true || item.kind === "user" && item.major === true) || null;
  const answers = inTurn.filter((item) => item.kind === "answer");
  let answer = null;
  if (row.kind === "answer") answer = row;
  else answer = answers.find((item) => item.top >= row.top) || answers[answers.length - 1] || null;
  const prompt = promptRow ? promptRow.text || promptRow.title || "" : row.title || "";
  return {
    turn,
    prompt,
    lead: answer ? answer.text || "" : row.text || "",
    markdown: answer ? answer.md || "" : row.md || "",
    row,
    answer
  };
}
function sameRailAnchors(left, right) {
  if (left === right) return true;
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    const a = left[i];
    const b = right[i];
    if (a === b) continue;
    if (!a || !b) return false;
    if (a.kind !== b.kind || a.major !== b.major || a.turn !== b.turn || a.top !== b.top || a.ratio !== b.ratio || a.title !== b.title || a.text !== b.text || a.md !== b.md || a.key !== b.key || a.isPrompt === true !== (b.isPrompt === true)) return false;
  }
  return true;
}

// src/client/store.js
function createPrefsStore(env = {}) {
  const win = env.window ?? (typeof window !== "undefined" ? window : void 0);
  const storage = env.storage ?? (() => {
    try {
      return win?.localStorage;
    } catch {
      return void 0;
    }
  })();
  let state = loadPrefs(storage);
  const listeners = /* @__PURE__ */ new Set();
  let revision = 0;
  const emit = () => {
    revision += 1;
    for (const listener of [...listeners]) {
      try {
        listener();
      } catch {
      }
    }
  };
  const setState = (next) => {
    const normalized = normalizePrefs(next);
    state = normalized;
    savePrefs(storage, normalized);
    emit();
  };
  return {
    getSnapshot: () => state,
    getRevision: () => revision,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    /** 合并式更新：深合并顶层字段。 */
    update(patch) {
      const src = patch && typeof patch === "object" ? patch : {};
      setState({
        ...state,
        ...src,
        codex: src.codex ? { ...state.codex, ...src.codex } : state.codex,
        original: src.original ? { ...state.original, ...src.original } : state.original
      });
    },
    /** 恢复全部默认值。 */
    reset() {
      setState(null);
    },
    /** 从外部存储重新读取（跨标签页同步或调试用）。 */
    reload() {
      state = loadPrefs(storage);
      emit();
    }
  };
}
function bindStorageSync(store, win) {
  if (!win || typeof win.addEventListener !== "function") return () => {
  };
  const onStorage = (event) => {
    if (event && typeof event.key === "string" && event.key !== "dsh.codex-output.prefs.v1" && event.key !== null) return;
    store.reload();
  };
  win.addEventListener("storage", onStorage);
  return () => win.removeEventListener("storage", onStorage);
}

// src/client/styles.js
var STYLE_ID = "dsh-codex-output-style";
var CSS_TEXT = `
/* ===================== Codex \u6D41\u5F0F\u89C6\u56FE ===================== */
.dsx-view {
  /* \u5148\u8BFB\u53D6 DSH \u4EE4\u724C\uFF0C\u518D\u8BFB\u53D6 dafy-whale-theme \u7684\u516C\u5F00\u517C\u5BB9\u522B\u540D\uFF0C\u6700\u540E\u4F7F\u7528\u5B89\u5168\u56DE\u9000\u3002 */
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
  grid-template-columns: minmax(0, 1fr);
  width: min(100%, calc(var(--dsx-cw) + 40px));
  margin-inline: auto;
  padding: 0 20px;
  position: relative;
}
.dsx-column { width: 100%; min-width: 0; display: flex; flex-direction: column; }
.dsx-view[data-rail="off"] .dsx-rail {
  opacity: 0;
  transition: opacity 160ms ease;
}
.dsx-view[data-rail="off"] .dsx-rail:hover,
.dsx-view[data-rail="off"] .dsx-rail:focus-within { opacity: 1; }
@media (max-width: 900px) {
  .dsx-frame { padding: 0 16px; }
  .dsx-rail { display: none; }
}

/* \u5DE6\u4FA7\u523B\u5EA6\u8F68\uFF1A\u8D34\u8FD1\u4FA7\u8FB9\u680F\u7684\u7D27\u51D1\u578B\u53EF\u4EA4\u4E92\u6587\u6863\u5BFC\u822A\u5C3A\uFF08\u60AC\u505C\u9884\u89C8\u3001\u78C1\u5438\u4E3B\u523B\u5EA6\u3001\u70B9\u51FB/\u62D6\u52A8\u8DF3\u8F6C\u3001\u952E\u76D8\u64CD\u4F5C\uFF09 */
.dsx-rail {
  --dsx-rail-gap: 3px;
  position: sticky;
  top: 10px;
  height: 0;
  width: 0;
  margin: 0;
  pointer-events: none;
  z-index: 3;
}
.dsx-rail-inner {
  position: absolute;
  top: 0;
  left: var(--dsx-rail-x, 8px);
  width: 20px;
  height: var(--dsx-rail-h, 0px);
  pointer-events: auto;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
}
.dsx-rail[data-dragging="true"] .dsx-rail-inner { cursor: grabbing; }
.dsx-rail-inner:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--dsx-brand) 72%, transparent);
  outline-offset: -2px;
  border-radius: 7px;
}
.dsx-rail-inner::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  right: var(--dsx-rail-gap);
  width: 11px;
  background-image:
    repeating-linear-gradient(
      to bottom,
      color-mix(in srgb, var(--dsx-fg-3) 46%, transparent) 0px,
      color-mix(in srgb, var(--dsx-fg-3) 46%, transparent) 1.5px,
      transparent 1.5px,
      transparent 12px
    ),
    repeating-linear-gradient(
      to bottom,
      color-mix(in srgb, var(--dsx-fg-3) 54%, transparent) 0px,
      color-mix(in srgb, var(--dsx-fg-3) 54%, transparent) 1.5px,
      transparent 1.5px,
      transparent 48px
    );
  background-repeat: no-repeat;
  background-size: 7px 100%, 11px 100%;
  background-position: right top, right top;
  transition: opacity 140ms ease;
}
.dsx-rail-major {
  position: absolute;
  right: calc(var(--dsx-rail-gap) - 1px);
  width: 15px;
  height: 2px;
  border-radius: 1px;
  background: color-mix(in srgb, var(--dsx-fg-2) 82%, transparent);
  transform: translateY(-1px);
  transform-origin: right center;
  pointer-events: none;
  transition: background 140ms ease, box-shadow 140ms ease, transform 140ms ease;
}
.dsx-rail-major[data-active="true"] {
  background: var(--dsx-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsx-brand) 20%, transparent);
  transform: translateY(-1px) scaleX(1.12);
}
.dsx-rail-marker {
  position: absolute;
  right: var(--dsx-rail-gap);
  top: calc(var(--dsx-rail-progress, 0) * (100% - 12px));
  width: 11px;
  height: 2px;
  border-radius: 2px;
  background: var(--dsx-fg-2);
  opacity: 0.85;
  pointer-events: none;
  transition: top 90ms linear, opacity 140ms ease;
}
.dsx-rail-glow {
  position: absolute;
  right: calc(var(--dsx-rail-gap) - 5px);
  width: 22px;
  height: 46px;
  transform: translateY(-50%);
  border-radius: 10px;
  background: linear-gradient(
    to bottom,
    transparent,
    color-mix(in srgb, var(--dsx-brand) 16%, transparent) 38%,
    color-mix(in srgb, var(--dsx-brand) 26%, transparent) 50%,
    color-mix(in srgb, var(--dsx-brand) 16%, transparent) 62%,
    transparent
  );
  pointer-events: none;
  animation: dsx-rail-glow-in 160ms ease-out;
  transition: top 90ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 140ms ease;
}
.dsx-rail-hover-tick {
  position: absolute;
  right: calc(var(--dsx-rail-gap) - 2px);
  width: 17px;
  height: 2px;
  border-radius: 2px;
  background: var(--dsx-brand);
  transform: translateY(-1px);
  transform-origin: right center;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsx-brand) 18%, transparent);
  pointer-events: none;
  animation: dsx-rail-hover-in 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
  transition: top 70ms ease-out;
}
.dsx-rail[data-dragging="true"] .dsx-rail-hover-tick {
  height: 3px;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsx-brand) 24%, transparent);
}
.dsx-rail[data-hover="true"] .dsx-rail-inner::before { opacity: 0.92; }
.dsx-rail[data-hover="true"] .dsx-rail-marker { opacity: 0.4; }
@keyframes dsx-rail-hover-in {
  from { opacity: 0; transform: translateY(-1px) scaleX(0.45); }
  to { opacity: 1; transform: translateY(-1px) scaleX(1); }
}
@keyframes dsx-rail-glow-in { from { opacity: 0; } to { opacity: 1; } }

/* \u523B\u5EA6\u8F68\u60AC\u505C\u9884\u89C8\u5361\u7247\uFF08Portal \u6302\u5230 .dsx-view \u5185\uFF0C\u7EE7\u627F\u4E0E\u6B63\u6587\u76F8\u540C\u7684\u4E3B\u9898\u4EE4\u724C\uFF1B\u53C2\u8003 Codex \u8F6E\u6B21\u9884\u89C8\u5361\uFF09 */
.dsx-rail-tip {
  position: fixed;
  z-index: 90;
  width: 340px;
  max-width: min(340px, calc(100vw - 24px));
  box-sizing: border-box;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid var(--dsx-border-2, rgba(31, 35, 40, 0.14));
  background: var(--dsx-surface, var(--dsw-alias-bg-layer-1, #ffffff));
  color: var(--dsx-fg, var(--dsw-alias-label-primary, #1f2328));
  box-shadow: 0 14px 38px color-mix(in srgb, #000 15%, transparent), 0 2px 8px color-mix(in srgb, #000 6%, transparent);
  font-size: 12.5px;
  line-height: 1.55;
  text-align: left;
  pointer-events: none;
  animation: dsx-tip-in 170ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.dsx-rail-tip-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.dsx-rail-tip-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--dsx-fg, var(--dsw-alias-label-primary, #1f2328));
}
.dsx-rail-tip-tools { flex: none; display: inline-flex; align-items: center; gap: 7px; color: var(--dsx-fg-3, var(--dsw-alias-label-tertiary, #818b98)); }
.dsx-rail-tip-pct { font-size: 11px; line-height: 1.4; font-variant-numeric: tabular-nums; }
.dsx-rail-tip-mark { display: inline-flex; align-items: center; opacity: 0.85; }
.dsx-rail-tip-mark svg { display: block; }
.dsx-rail-tip-lead {
  margin: 0 0 1px;
  color: var(--dsx-fg-2, var(--dsw-alias-label-secondary, #59636e));
  font-size: 12px;
  line-height: 1.55;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsx-rail-tip-text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  color: var(--dsx-fg-2, var(--dsw-alias-label-secondary, #59636e));
  font-size: 12.5px;
  line-height: 1.6;
}
.dsx-rail-tip-doc { position: relative; margin-top: 8px; max-height: 108px; overflow: hidden; }
.dsx-rail-tip-doc::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 20px;
  background: linear-gradient(to bottom, transparent, var(--dsx-surface, #ffffff));
  pointer-events: none;
}
.dsx-rail-tip-doc-inner { padding-bottom: 20px; }
.dsx-rail-tip-doc-inner [class*="_markdown"] {
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--dsx-fg-2, var(--dsw-alias-label-secondary, #59636e));
}
.dsx-rail-tip-doc-inner [class*="_markdown"] > :first-child { margin-top: 0; }
.dsx-rail-tip-doc-inner [class*="_markdown"] > :last-child { margin-bottom: 0; }
.dsx-rail-tip-doc-inner [class*="_markdown"] :is(h1, h2, h3, h4, h5, h6) {
  margin: 7px 0 4px;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.45;
  color: var(--dsx-fg, var(--dsw-alias-label-primary, #1f2328));
}
.dsx-rail-tip-doc-inner [class*="_markdown"] p { margin: 0 0 6px; }
.dsx-rail-tip-doc-inner [class*="_markdown"] :is(ul, ol) { margin: 3px 0 6px; padding-left: 1.3em; }
.dsx-rail-tip-doc-inner [class*="_markdown"] li { margin: 1px 0; padding-left: 1px; line-height: 1.6; }
.dsx-rail-tip-doc-inner [class*="_markdown"] li::marker { color: var(--dsx-fg-3, var(--dsw-alias-label-tertiary, #818b98)); }
.dsx-rail-tip-doc-inner [class*="_markdown"] li > p { margin: 2px 0; }
.dsx-rail-tip-doc-inner [class*="_markdown"] :not(pre) > code { padding: 0 4px; font-size: 0.9em; }
.dsx-rail-tip-doc-inner [class*="_markdown"] :is(pre, table, blockquote, img, hr) { display: none; }
@keyframes dsx-tip-in {
  from { opacity: 0; transform: translate3d(-6px, 2px, 0) scale(0.975); }
  to { opacity: 1; transform: none; }
}

/* \u6D41\u5F0F\u5185\u5BB9\u5217 */
.dsx-flow { display: flex; flex-direction: column; min-width: 0; }
.dsx-row { min-width: 0; }

/* \u7528\u6237\u6D88\u606F */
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

/* \u8F6E\u6B21\u201C\u7528\u65F6\u201D\u884C */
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
  transition: color 140ms ease, background 140ms ease;
}
.dsx-turn-meta:hover { color: var(--dsx-fg-2); background: var(--dsx-hover); }
.dsx-turn-meta svg { transition: transform 140ms ease; }
.dsx-turn-meta[data-collapsed="true"] svg { transform: rotate(-90deg); }

/* \u8FC7\u7A0B\u6B65\u9AA4\u6458\u8981\u884C */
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
  transition: background 140ms ease, color 140ms ease;
}
.dsx-step-head:hover { background: var(--dsx-hover); color: var(--dsx-fg); }
.dsx-step-head:disabled { cursor: default; opacity: 0.78; }
.dsx-step-icon { display: inline-flex; width: 16px; height: 16px; align-items: center; justify-content: center; flex: none; color: var(--dsx-fg-3); transition: color 140ms ease, transform 140ms ease; }
.dsx-step-head:hover .dsx-step-icon { color: var(--dsx-fg-2); transform: scale(1.06); }
.dsx-step-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsx-step-detail { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsx-fg-3); font-size: 12.5px; }
.dsx-step-detail::before { content: '\xB7'; margin-right: 6px; color: var(--dsx-fg-3); }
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

/* \u6B65\u9AA4\u5185\uFF1A\u601D\u8003 */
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
  transition: color 140ms ease, background 140ms ease;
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

/* \u6B65\u9AA4\u5185\uFF1A\u5DE5\u5177\u8C03\u7528 */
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
  transition: background 140ms ease;
}
.dsx-tool-head:hover { background: var(--dsx-hover); }
.dsx-tool-head:disabled { cursor: default; opacity: 0.84; }
.dsx-tool-icon { flex: none; display: inline-flex; color: var(--dsx-fg-3); transition: color 140ms ease; }
.dsx-tool-head:hover .dsx-tool-icon { color: var(--dsx-fg-2); }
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

/* \u56DE\u7B54\u6B63\u6587 */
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

/* \u6D41\u5F0F\u5149\u6807\uFF1A\u8DDF\u5728\u6700\u540E\u4E00\u4E2A\u5757\u7EA7\u5143\u7D20\u672B\u5C3E */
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
.dsx-answer[data-interrupted="true"]::after { content: ' \xB7 ' attr(data-interrupted-label); color: var(--dsx-fg-3); font-size: 12.5px; }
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

/* \u8FD0\u884C\u4E2D\u72B6\u6001 */
.dsx-running { display: flex; align-items: center; gap: 8px; margin: 12px 0 4px; color: var(--dsx-fg-2); font-size: 13.5px; line-height: 1.5; }
.dsx-running-label { animation: dsx-pulse 1.8s ease-in-out infinite; }
.dsx-running-time { color: var(--dsx-fg-3); font-variant-numeric: tabular-nums; }

/* \u8F7B\u63D0\u793A\u884C\uFF08\u4E0A\u4E0B\u6587\u3001\u89E6\u53D1\u901A\u77E5\u3001\u538B\u7F29\u3001\u7CFB\u7EDF\u63D0\u793A\u8BCD\u7B49\uFF09 */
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

/* \u9519\u8BEF\u5361\u7247 */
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

/* \u8F6E\u6B21\u5C3E\u90E8\u64CD\u4F5C\uFF08\u590D\u5236\u56DE\u7B54\uFF09 */
.dsx-tail { margin: 2px 0 12px; min-height: 2px; }
.dsx-tail-actions { display: inline-flex; gap: 4px; opacity: 0; transform: translateY(3px); transition: opacity 150ms ease, transform 150ms ease; }
.dsx-tail:hover .dsx-tail-actions, .dsx-tail:focus-within .dsx-tail-actions { opacity: 1; transform: none; }
@media (hover: none) { .dsx-tail-actions { opacity: 1; transform: none; } }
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
  transition: color 140ms ease, background 140ms ease, transform 100ms ease;
}
.dsx-icon-btn:hover { color: var(--dsx-fg-2); background: var(--dsx-hover); }
.dsx-icon-btn:active { transform: scale(0.96); }

/* \u6B65\u9AA4 / \u601D\u8003 / \u5DE5\u5177\u8F93\u51FA\u7684\u5C55\u5F00\u52A8\u753B */
.dsx-step-body, .dsx-reason-body, .dsx-tool-output, .dsx-note-body { animation: dsx-reveal-in 170ms ease-out; }
@keyframes dsx-reveal-in {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
}

/* \u52A0\u8F7D\u66F4\u65E9 / \u5360\u4F4D */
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

/* \u56DE\u5230\u5E95\u90E8\u6D6E\u52A8\u6309\u94AE\uFF08sticky \u5728\u6EDA\u52A8\u5BB9\u5668\u89C6\u53E3\u5E95\u90E8\uFF09 */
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
  transition: transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1), color 140ms ease, border-color 140ms ease, box-shadow 160ms ease;
  animation: dsx-to-bottom-in 190ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.dsx-to-bottom svg { transition: transform 150ms ease; }
.dsx-to-bottom:hover { color: var(--dsx-fg); border-color: var(--dsx-brand); transform: translateY(-50%) scale(1.06); box-shadow: 0 5px 16px color-mix(in srgb, var(--dsx-brand) 20%, transparent); }
.dsx-to-bottom:hover svg { transform: translateY(1.5px); }
.dsx-to-bottom:active { transform: translateY(-50%) scale(0.94); }
.dsx-to-bottom:focus-visible { border-color: var(--dsx-brand); }
@keyframes dsx-to-bottom-in {
  from { opacity: 0; transform: translateY(-42%) scale(0.82); }
  to { opacity: 1; transform: translateY(-50%) scale(1); }
}

/* \u5934\u90E8\u5FEB\u6377\u5207\u6362 */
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

/* dafy-whale-theme \u53EF\u80FD\u4F7F\u7528\u72EC\u7ACB\u7684\u4E3B\u9898\u6839\u5C5E\u6027\uFF0C\u4EE4\u724C\u4ECD\u7531\u4E0A\u9762\u7684\u53D8\u91CF\u94FE\u7EDF\u4E00\u63A5\u5165\u3002 */
@media (prefers-reduced-motion: reduce) {
  .dsx-view *, .dsx-view *::before, .dsx-view *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
}

/* ===================== \u539F\u7248\u6837\u5F0F\u8C03\u6574\uFF08\u4EC5\u539F\u751F\u5BF9\u8BDD\u89C6\u56FE\uFF09 ===================== */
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

/* ===================== \u8BBE\u7F6E\u9875\u9762 ===================== */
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

/* \u8BBE\u7F6E\u9875\u5185\u7684\u6837\u5F0F\u9884\u89C8 */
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
  .dsx-answer[data-streaming="true"] .dsx-md [class*="_markdown"] > :last-child::after,
  .dsx-rail-tip, .dsx-rail-glow, .dsx-rail-hover-tick, .dsx-to-bottom,
  .dsx-step-body, .dsx-reason-body, .dsx-tool-output, .dsx-note-body { animation: none; }
  .dsx-rail-marker, .dsx-rail-major, .dsx-rail-inner::before, .dsx-rail-hover-tick, .dsx-rail-glow,
  .dsx-view[data-rail="off"] .dsx-rail, .dsx-step-chev, .dsx-step-icon, .dsx-step-head, .dsx-turn-meta,
  .dsx-reason-head, .dsx-tool-head, .dsx-tool-icon, .dsx-turn-meta svg, .dsx-toggle, .dsx-toggle::after,
  .dsx-tail-actions, .dsx-icon-btn, .dsx-to-bottom, .dsx-to-bottom svg { transition: none; }
}
`;

// src/client/view.js
var React2 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/icons.js
var React = __toESM(require("react"), 1);
var h = React.createElement;
var PATHS = {
  terminal: [
    ["rect", { x: 2, y: 3, width: 12, height: 10, rx: 2.2 }],
    ["path", { d: "M5 6.5l2 1.8-2 1.8" }],
    ["path", { d: "M8.6 10.2h2.6" }]
  ],
  file: [
    ["path", { d: "M4 2.2h5l3 3v8.6H4z" }],
    ["path", { d: "M9 2.2v3h3" }]
  ],
  fileEdit: [
    ["path", { d: "M4 2.2h5l3 3v3.6" }],
    ["path", { d: "M9 2.2v3h3" }],
    ["path", { d: "M4 2.2v11.6h4.2" }],
    ["path", { d: "M9.4 13.9l3.8-3.8 1.4 1.4-3.8 3.8-1.9.5z" }]
  ],
  search: [
    ["circle", { cx: 7, cy: 7, r: 3.6 }],
    ["path", { d: "M9.8 9.8L13.4 13.4" }]
  ],
  globe: [
    ["circle", { cx: 8, cy: 8, r: 5.6 }],
    ["path", { d: "M2.6 8h10.8" }],
    ["path", { d: "M8 2.4c1.6 1.6 2.4 3.5 2.4 5.6S9.6 12 8 13.6C6.4 12 5.6 10.1 5.6 8S6.4 4 8 2.4z" }]
  ],
  subagent: [
    ["rect", { x: 3.2, y: 5.2, width: 9.6, height: 7.4, rx: 2 }],
    ["path", { d: "M8 2.2v3" }],
    ["circle", { cx: 6.2, cy: 8.8, r: 0.7, fill: "currentColor", stroke: "none" }],
    ["circle", { cx: 9.8, cy: 8.8, r: 0.7, fill: "currentColor", stroke: "none" }]
  ],
  plan: [
    ["path", { d: "M3 4.2h10" }],
    ["path", { d: "M3 8h10" }],
    ["path", { d: "M3 11.8h6.2" }],
    ["path", { d: "M11.2 11.2l1.2 1.2 2-2.2" }]
  ],
  code: [
    ["path", { d: "M5.8 4.8L2.6 8l3.2 3.2" }],
    ["path", { d: "M10.2 4.8L13.4 8l-3.2 3.2" }],
    ["path", { d: "M9 3.4L7 12.6" }]
  ],
  tool: [
    ["path", { d: "M9.8 2.8l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.3 1.3.4-2.6L6 5.6l2.6-.4z" }],
    ["path", { d: "M3 13.2l3.2-3.2" }]
  ],
  question: [
    ["circle", { cx: 8, cy: 8, r: 5.6 }],
    ["path", { d: "M6.2 6.3c.2-1 1-1.7 2-1.7 1.1 0 1.9.8 1.9 1.8 0 1.5-1.8 1.6-1.8 3" }],
    ["circle", { cx: 8.2, cy: 11.6, r: 0.6, fill: "currentColor", stroke: "none" }]
  ],
  context: [
    ["path", { d: "M3 4h10" }],
    ["path", { d: "M3 8h7" }],
    ["path", { d: "M3 12h10" }],
    ["circle", { cx: 12.2, cy: 8, r: 1.1 }]
  ],
  think: [
    ["path", { d: "M6.2 12.6h3.6" }],
    ["path", { d: "M6.8 14.2h2.4" }],
    ["path", { d: "M8 2.2a4.6 4.6 0 0 0-2.8 8.2c.5.4.8.9.8 1.5h4c0-.6.3-1.1.8-1.5A4.6 4.6 0 0 0 8 2.2z" }]
  ],
  image: [
    ["rect", { x: 2.2, y: 3.2, width: 11.6, height: 9.6, rx: 2 }],
    ["circle", { cx: 5.8, cy: 6.4, r: 1 }],
    ["path", { d: "M3.2 11.4l3-2.8 2.4 2.1 1.7-1.4 2.5 2.1" }]
  ],
  chevronDown: [["path", { d: "M4.2 6.2L8 10l3.8-3.8" }]],
  chevronRight: [["path", { d: "M6.2 4.2L10 8l-3.8 3.8" }]],
  chevronUp: [["path", { d: "M4.2 9.8L8 6l3.8 3.8" }]],
  arrowDown: [
    ["path", { d: "M8 3v10" }],
    ["path", { d: "M4.4 9.4L8 13l3.6-3.6" }]
  ],
  bookmark: [
    ["path", { d: "M4.4 2.6h7.2c.6 0 1 .4 1 1v9.8L8 10.6l-4.6 2.8V3.6c0-.6.4-1 1-1z" }]
  ],
  copy: [
    ["rect", { x: 5.4, y: 5.4, width: 8, height: 8, rx: 1.8 }],
    ["path", { d: "M3.6 10.4V4.2c0-1 .8-1.8 1.8-1.8h6.2" }]
  ],
  check: [["path", { d: "M3.2 8.4l3.2 3.2 6.4-7" }]],
  clock: [
    ["circle", { cx: 8, cy: 8, r: 5.6 }],
    ["path", { d: "M8 4.8V8l2.2 1.4" }]
  ],
  warning: [
    ["path", { d: "M8 2.6l5.8 10.2H2.2z" }],
    ["path", { d: "M8 6.4v2.8" }],
    ["circle", { cx: 8, cy: 11.2, r: 0.6, fill: "currentColor", stroke: "none" }]
  ],
  stop: [
    ["circle", { cx: 8, cy: 8, r: 5.6 }],
    ["rect", { x: 6, y: 6, width: 4, height: 4, rx: 0.8, fill: "currentColor", stroke: "none" }]
  ],
  sparkle: [
    ["path", { d: "M8 2.4l1.4 3.6 3.6 1.4-3.6 1.4L8 12.4 6.6 8.8 3 7.4l3.6-1.4z" }],
    ["path", { d: "M12.2 10.6l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" }]
  ],
  layers: [
    ["path", { d: "M8 2.4l5.4 2.8L8 8 2.6 5.2z" }],
    ["path", { d: "M2.6 8L8 10.8 13.4 8" }],
    ["path", { d: "M2.6 10.8L8 13.6l5.4-2.8" }]
  ],
  switch: [
    ["path", { d: "M3 5.4h9.2" }],
    ["path", { d: "M10 3.2l2.2 2.2L10 7.6" }],
    ["path", { d: "M13 10.6H3.8" }],
    ["path", { d: "M6 8.4l-2.2 2.2L6 12.8" }]
  ],
  sliders: [
    ["path", { d: "M3 4.4h10" }],
    ["path", { d: "M3 8h10" }],
    ["path", { d: "M3 11.6h10" }],
    ["circle", { cx: 6, cy: 4.4, r: 1.2, fill: "var(--dsx-bg, #fff)" }],
    ["circle", { cx: 10.2, cy: 8, r: 1.2, fill: "var(--dsx-bg, #fff)" }],
    ["circle", { cx: 7.2, cy: 11.6, r: 1.2, fill: "var(--dsx-bg, #fff)" }]
  ]
};
function activityIconName(kind) {
  switch (kind) {
    case "commands":
      return "terminal";
    case "read":
      return "file";
    case "readImage":
      return "image";
    case "edit":
    case "write":
      return "fileEdit";
    case "search":
      return "search";
    case "webSearch":
    case "webFetch":
      return "globe";
    case "subagents":
      return "subagent";
    case "plan":
      return "plan";
    case "code":
      return "code";
    case "questions":
      return "question";
    case "context":
      return "context";
    case "thinking":
      return "think";
    case "tools":
      return "tool";
    default:
      return "tool";
  }
}
function Icon({ name: name2, size = 14, className, style }) {
  const shapes = PATHS[name2] ?? PATHS.tool;
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.4,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      className,
      style
    },
    ...shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs }))
  );
}

// src/client/strings.js
var ZH = {
  "common.original": "\u539F\u7248",
  "common.codex": "Codex",
  "common.on": "\u5F00",
  "common.off": "\u5173",
  "common.reset": "\u6062\u590D\u9ED8\u8BA4",
  "common.resetDone": "\u5DF2\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E",
  "common.saved": "\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u5230\u672C\u673A",
  "common.version": "\u7248\u672C",
  "common.close": "\u5173\u95ED",
  "switch.title": "\u8F93\u51FA\u6837\u5F0F",
  "switch.aria": "\u5207\u6362\u4F1A\u8BDD\u8F93\u51FA\u6837\u5F0F\uFF1A\u539F\u7248\u6216 Codex \u6D41\u5F0F",
  "switch.originalHint": "\u539F\u7248 DSH / DSHM \u8FC7\u7A0B\u89C6\u56FE",
  "switch.codexHint": "Codex \u98CE\u683C\u6587\u6863\u6D41\u5F0F\u89C6\u56FE",
  "view.loadOlder": "\u52A0\u8F7D\u66F4\u65E9\u5386\u53F2",
  "view.loadingOlder": "\u6B63\u5728\u52A0\u8F7D\u66F4\u65E9\u5386\u53F2\u2026",
  "view.loadingHistory": "\u6B63\u5728\u8F7D\u5165\u4F1A\u8BDD\u2026",
  "view.loadError": "\u4F1A\u8BDD\u8F7D\u5165\u5931\u8D25\uFF1A{message}",
  "view.empty": "\u8FD8\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5185\u5BB9\u3002\u53D1\u9001\u4E00\u6761\u6D88\u606F\u5F00\u59CB\u5BF9\u8BDD\u3002",
  "view.toBottom": "\u56DE\u5230\u5E95\u90E8",
  "view.copy": "\u590D\u5236",
  "view.copyAnswer": "\u590D\u5236\u56DE\u7B54",
  "view.copied": "\u5DF2\u590D\u5236",
  "view.running": "\u6B63\u5728\u6DF1\u5EA6\u6C42\u7D22",
  "view.elapsed": "\u7528\u65F6 {time}",
  "view.interrupted": "\u5DF2\u505C\u6B62",
  "view.reasoning": "\u601D\u8003",
  "view.reasoningExpand": "\u5C55\u5F00\u601D\u8003\u5185\u5BB9",
  "view.reasoningCollapse": "\u6536\u8D77\u601D\u8003\u5185\u5BB9",
  "view.stepExpand": "\u5C55\u5F00\u6B65\u9AA4\u8BE6\u60C5",
  "view.stepCollapse": "\u6536\u8D77\u6B65\u9AA4\u8BE6\u60C5",
  "view.turnMetaExpand": "\u663E\u793A\u672C\u8F6E\u8FC7\u7A0B",
  "view.turnMetaCollapse": "\u9690\u85CF\u672C\u8F6E\u8FC7\u7A0B",
  "view.toolRunning": "\u8FD0\u884C\u4E2D",
  "view.toolFailed": "\u5931\u8D25",
  "view.toolNoOutput": "\u6CA1\u6709\u53EF\u663E\u793A\u7684\u8F93\u51FA",
  "view.contextInjected": "\u4E0A\u4E0B\u6587\u6CE8\u5165",
  "view.contextExpand": "\u5C55\u5F00\u4E0A\u4E0B\u6587\u5185\u5BB9",
  "view.triggerDefault": "\u7EE7\u7EED\u6267\u884C",
  "view.triggerSchedule": "\u81EA\u52A8\u5316\u4EFB\u52A1",
  "view.triggerJobs": "\u540E\u53F0\u4EFB\u52A1",
  "view.triggerPlugin": "\u63D2\u4EF6\u66F4\u65B0",
  "view.triggerSubagent": "\u5B50\u4EE3\u7406\u901A\u77E5",
  "view.triggerTeam": "\u56E2\u961F\u901A\u77E5",
  "view.triggerWebhook": "Webhook \u901A\u77E5",
  "view.errorInterrupted": "\u4EFB\u52A1\u5DF2\u505C\u6B62",
  "view.errorSignedOut": "\u8D26\u53F7\u5DF2\u9000\u51FA",
  "view.errorDefault": "\u672C\u8F6E\u51FA\u9519",
  "view.errorInterruptedDetail": "DSH \u5728\u672C\u8F6E\u5B8C\u6210\u524D\u9000\u51FA\uFF08\u6216\u88AB\u505C\u6B62\uFF09\uFF0C\u672A\u5B8C\u6210\u7684\u5DE5\u5177\u8C03\u7528\u7ED3\u679C\u672A\u77E5\u3002",
  "view.maxTokens": "\u5DF2\u8FBE\u5230\u5355\u6B21\u56DE\u590D\u7684\u6700\u5927\u8F93\u51FA\u957F\u5EA6\uFF0C\u56DE\u590D\u53EF\u80FD\u88AB\u622A\u65AD\u3002",
  "view.retry": "\u6A21\u578B\u8BF7\u6C42\u91CD\u8BD5",
  "view.retryAttempt": "\u7B2C {n} \u6B21\u91CD\u8BD5",
  "view.compaction": "\u5DF2\u538B\u7F29\u5386\u53F2\u4E0A\u4E0B\u6587",
  "view.compactionCount": "\u5DF2\u538B\u7F29 {n} \u6761\u4E0A\u4E0B\u6587",
  "view.command": "\u547D\u4EE4",
  "view.commandRunning": "\u6267\u884C\u4E2D",
  "view.commandFailed": "\u6267\u884C\u5931\u8D25",
  "view.inherited": "\u4EE5\u4E0A\u4E3A\u7EE7\u627F\u7684\u5386\u53F2\u4E0A\u4E0B\u6587",
  "view.systemPrompt": "\u7CFB\u7EDF\u63D0\u793A\u8BCD",
  "view.steering": "\u63D2\u8BDD",
  "view.pending": "\u53D1\u9001\u4E2D\u2026",
  "view.imageLoading": "\u56FE\u7247\u52A0\u8F7D\u4E2D\u2026",
  "view.imageFailed": "\u56FE\u7247\u672A\u80FD\u52A0\u8F7D",
  "view.imageAlt": "\u7528\u6237\u53D1\u9001\u7684\u56FE\u7247",
  "view.imageOpen": "\u653E\u5927\u56FE\u7247",
  "view.imageClose": "\u5173\u95ED\u56FE\u7247\u9884\u89C8",
  "view.fileChip": "\u6587\u4EF6",
  "view.unknown": "\u672A\u8BC6\u522B\u7684\u5185\u5BB9\uFF08{kind}\uFF09",
  "view.questionReply": "\u5DF2\u56DE\u590D\u63D0\u95EE",
  "view.turnSuffix": " \xB7 {n} \u6B21\u5DE5\u5177\u8C03\u7528",
  "view.thinkingBody": "\uFF08\u6CA1\u6709\u66F4\u591A\u53EF\u663E\u793A\u7684\u7EC6\u8282\uFF09",
  "rail.aria": "\u6587\u6863\u523B\u5EA6\u8F68\uFF1A\u60AC\u505C\u9884\u89C8\uFF0C\u70B9\u51FB\u6216\u62D6\u52A8\u8DF3\u8F6C\uFF0C\u65B9\u5411\u952E\u6EDA\u52A8",
  "rail.user": "\u4F60\u7684\u6D88\u606F",
  "rail.turn": "\u8F6E\u6B21\u4FE1\u606F",
  "rail.step": "\u8FC7\u7A0B\u6B65\u9AA4",
  "rail.answer": "\u56DE\u7B54",
  "rail.note": "\u63D0\u793A",
  "rail.running": "\u8FDB\u884C\u4E2D",
  "rail.jump": "\u8DF3\u8F6C\u5230\u6B64\u5904",
  "rail.turnN": "\u7B2C {n} \u8F6E",
  "set.nav": "Codex \u8F93\u51FA",
  "set.navEn": "Codex Output",
  "set.title": "Codex \u8F93\u51FA\u6837\u5F0F",
  "set.subtitle": "\u5728\u300C\u539F\u7248 DSH / DSHM \u8FC7\u7A0B\u89C6\u56FE\u300D\u4E0E\u300CCodex \u98CE\u683C\u6587\u6863\u6D41\u5F0F\u89C6\u56FE\u300D\u4E4B\u95F4\u5207\u6362\uFF0C\u5E76\u5206\u522B\u8C03\u6574\u4E24\u5957\u6837\u5F0F\u7684\u7EC6\u8282\u3002\u8BBE\u7F6E\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u4E2D\uFF0C\u7ACB\u5373\u751F\u6548\u3002",
  "set.modeGroup": "\u9ED8\u8BA4\u8F93\u51FA\u6837\u5F0F",
  "set.defaultMode": "\u65B0\u4F1A\u8BDD\u9ED8\u8BA4\u6837\u5F0F",
  "set.defaultModeHint": "\u4EC5\u5BF9\u8FD8\u6CA1\u6709\u9009\u62E9\u8FC7\u6837\u5F0F\u7684\u4F1A\u8BDD\u751F\u6548\uFF1B\u5207\u6362\u540E\u8BE5\u4F1A\u8BDD\u4F1A\u8BB0\u4F4F\u81EA\u5DF1\u7684\u9009\u62E9\u3002",
  "set.showSwitch": "\u5728\u4F1A\u8BDD\u6807\u9898\u680F\u663E\u793A\u300C\u539F\u7248 / Codex\u300D\u5207\u6362\u6309\u94AE",
  "set.showSwitchHint": "\u5173\u95ED\u540E\u4ECD\u53EF\u901A\u8FC7\u4F1A\u8BDD\u9876\u90E8\u7684\u89C6\u56FE\u6807\u7B7E\u5207\u6362\u3002",
  "set.codexGroup": "Codex \u6D41\u5F0F\u6837\u5F0F",
  "set.codexIntro": "\u50CF Codex \u4E00\u6837\uFF1A\u6B63\u6587\u4F18\u5148\u3001\u5E72\u51C0\u7684\u6587\u6863\u6392\u7248\u3001\u8FC7\u7A0B\u6298\u53E0\u4E3A\u53EF\u5C55\u5F00\u7684\u6458\u8981\u884C\uFF0C\u5E76\u5728\u6D41\u5F0F\u8F93\u51FA\u65F6\u5E73\u6ED1\u5448\u73B0\u3002",
  "set.fontFamily": "\u6B63\u6587\u5B57\u4F53",
  "set.fontFamily.theme": "\u8DDF\u968F\u4E3B\u9898",
  "set.fontFamily.sans": "\u65E0\u886C\u7EBF",
  "set.fontFamily.serif": "\u886C\u7EBF",
  "set.fontFamily.mono": "\u7B49\u5BBD",
  "set.fontSize": "\u6B63\u6587\u5B57\u53F7",
  "set.lineHeight": "\u884C\u9AD8",
  "set.contentWidth": "\u5185\u5BB9\u6700\u5927\u5BBD\u5EA6",
  "set.userBubble": "\u7528\u6237\u6D88\u606F\u6C14\u6CE1",
  "set.userBubble.blue": "\u6D45\u84DD\u6C14\u6CE1",
  "set.userBubble.neutral": "\u4E2D\u6027\u6C14\u6CE1",
  "set.showRail": "\u5DE6\u4FA7\u523B\u5EA6\u7EBF\u5E38\u9A7B\u663E\u793A",
  "set.showRailHint": "\u9ED8\u8BA4\u9690\u85CF\uFF1A\u60AC\u505C\u5BF9\u8BDD\u533A\u5DE6\u4FA7\u8FB9\u7F18\uFF08\u9760\u8FD1\u4FA7\u8FB9\u680F\uFF09\u65F6\u4E34\u65F6\u663E\u5F62\uFF0C\u53EF\u9884\u89C8\u5404\u8F6E\u6B21/\u56DE\u7B54\u5E76\u70B9\u51FB\u6216\u62D6\u52A8\u8DF3\u8F6C\uFF1B\u5F00\u542F\u540E\u59CB\u7EC8\u663E\u793A\uFF0C\u4E14\u4E0D\u5360\u7528\u6B63\u6587\u5BBD\u5EA6\u3002",
  "set.railOffset": "\u523B\u5EA6\u8F68\u6C34\u5E73\u4F4D\u7F6E",
  "set.railOffsetHint": "\u9ED8\u8BA4\u8D34\u8FD1\u4FA7\u8FB9\u680F\uFF1B\u6570\u503C\u8D8A\u5927\u523B\u5EA6\u8F68\u8D8A\u9760\u8FD1\u6B63\u6587\uFF08\u4F1A\u81EA\u52A8\u9650\u5236\u5728\u6B63\u6587\u5217\u4E4B\u524D\uFF0C\u4E0D\u4F1A\u906E\u6321\u6587\u5B57\uFF09\u3002\u62D6\u52A8\u4FA7\u8FB9\u680F\u3001\u7F29\u653E\u7A97\u53E3\u6216\u8C03\u6574\u5185\u5BB9\u5BBD\u5EA6\u65F6\u4F1A\u81EA\u52A8\u91CD\u7B97\u3002",
  "set.showTurnMeta": "\u663E\u793A\u300C\u7528\u65F6\u300D\u4E0E\u8FC7\u7A0B\u6298\u53E0",
  "set.showTurnMetaHint": "\u5728\u6BCF\u8F6E\u56DE\u7B54\u4E0A\u65B9\u663E\u793A\u300C\u7528\u65F6 1\u520634\u79D2\u300D\uFF0C\u70B9\u51FB\u53EF\u6298\u53E0\u6216\u5C55\u5F00\u672C\u8F6E\u8FC7\u7A0B\u6B65\u9AA4\u3002",
  "set.defaultExpandGroups": "\u8FC7\u7A0B\u6B65\u9AA4\u9ED8\u8BA4\u5C55\u5F00",
  "set.defaultExpandGroupsHint": "\u9ED8\u8BA4\u5173\u95ED\uFF1A\u6B65\u9AA4\u6458\u8981\u884C\u4FDD\u6301\u6298\u53E0\uFF0C\u70B9\u51FB\u540E\u518D\u770B\u5DE5\u5177\u4E0E\u601D\u8003\u7EC6\u8282\u3002",
  "set.reasoning": "\u601D\u8003\u5185\u5BB9",
  "set.reasoning.hidden": "\u5B8C\u5168\u9690\u85CF",
  "set.reasoning.collapsed": "\u6298\u53E0\u663E\u793A",
  "set.reasoning.expanded": "\u9ED8\u8BA4\u5C55\u5F00",
  "set.summaryStyle": "\u6B65\u9AA4\u6458\u8981\u6587\u6848",
  "set.summaryStyle.counts": "\u8BA1\u6570\u5F0F\uFF08\u5DF2\u8FD0\u884C 2 \u6761\u547D\u4EE4\uFF09",
  "set.summaryStyle.compact": "\u7CBE\u7B80\u5F0F\uFF08\u5DF2\u5B8C\u6210 N \u6B65\u64CD\u4F5C\uFF09",
  "set.streamMode": "\u6D41\u5F0F\u8F93\u51FA\u65B9\u5F0F",
  "set.streamMode.instant": "\u5373\u65F6\uFF08\u968F\u6A21\u578B\u5230\u8FBE\u663E\u793A\uFF09",
  "set.streamMode.smooth": "\u5E73\u6ED1\u8FFD\u8D76\uFF08\u63A8\u8350\uFF09",
  "set.streamMode.typewriter": "\u6253\u5B57\u673A\uFF08\u56FA\u5B9A\u901F\u5EA6\uFF09",
  "set.typewriterCps": "\u6253\u5B57\u673A\u901F\u5EA6",
  "set.typewriterCpsHint": "\u6BCF\u79D2\u663E\u793A\u7684\u5B57\u6570\uFF0C\u4EC5\u5728\u300C\u6253\u5B57\u673A\u300D\u6A21\u5F0F\u4E0B\u751F\u6548\u3002",
  "set.showCopy": "\u663E\u793A\u300C\u590D\u5236\u56DE\u7B54\u300D\u6309\u94AE",
  "set.showCopyHint": "\u5728\u6700\u7EC8\u56DE\u7B54\u4E0B\u65B9\u663E\u793A\u4E00\u4E2A\u60AC\u6D6E\u624D\u51FA\u73B0\u7684\u590D\u5236\u6309\u94AE\u3002",
  "set.originalGroup": "\u539F\u7248\u6837\u5F0F\u8C03\u6574",
  "set.originalIntro": "\u4EE5\u4E0B\u9009\u9879\u53EA\u4F5C\u7528\u4E8E\u539F\u7248\u300C\u5BF9\u8BDD\u300D\u89C6\u56FE\uFF0C\u9ED8\u8BA4\u5168\u90E8\u4E3A\u539F\u59CB\u72B6\u6001\uFF1B\u8C03\u56DE\u9ED8\u8BA4\u5373\u53EF\u5F97\u5230\u672A\u6539\u52A8\u7684\u539F\u7248\u89C2\u611F\u3002",
  "set.origFontSize": "\u539F\u7248\u5B57\u53F7\u7F29\u653E",
  "set.origContentWidth": "\u539F\u7248\u5185\u5BB9\u5BBD\u5EA6",
  "set.origContentWidth.follow": "\u8DDF\u968F\u539F\u751F\u81EA\u9002\u5E94",
  "set.origDensity": "\u539F\u7248\u884C\u8DDD\u5BC6\u5EA6",
  "set.origDensity.native": "\u539F\u751F",
  "set.origDensity.compact": "\u7D27\u51D1",
  "set.origDensity.relaxed": "\u5BBD\u677E",
  "set.origUserBubble": "\u539F\u7248\u7528\u6237\u6C14\u6CE1",
  "set.origUserBubble.native": "\u539F\u751F",
  "set.origUserBubble.blue": "Codex \u6D45\u84DD",
  "set.origDimProcess": "\u5F31\u5316\u8FC7\u7A0B\u533A\u5BF9\u6BD4\u5EA6",
  "set.origDimProcessHint": "\u8BA9\u5DE5\u5177\u8C03\u7528\u4E0E\u601D\u8003\u884C\u66F4\u6DE1\uFF0C\u7A81\u51FA\u56DE\u7B54\u6B63\u6587\u3002",
  "set.aboutGroup": "\u5173\u4E8E\u4E0E\u517C\u5BB9",
  "set.aboutText": "\u7EAF\u5C55\u793A\u63D2\u4EF6\uFF1A\u4E0D\u4FEE\u6539 Agent \u6267\u884C\u3001\u5DE5\u5177\u3001\u6A21\u578B\u914D\u7F6E\u6216\u4F1A\u8BDD\u65E5\u5FD7\u3002\u652F\u6301 DSH 0.3.0-rc.1 ~ 0.3.x \u4E0E 0.4.0-rc.1 ~ 0.4.x\uFF08\u542B 0.4.1-alpha.1 \u53CA\u540E\u7EED\u6B63\u5F0F\u7248\uFF09\u3002",
  "set.resetHint": "\u4E00\u952E\u628A\u6240\u6709\u9009\u9879\u6062\u590D\u4E3A\u9ED8\u8BA4\u503C\u3002",
  "set.clearStorage": "\u6E05\u9664\u672C\u673A\u4FDD\u5B58\u7684\u504F\u597D",
  "set.preview": "\u5F53\u524D\u6548\u679C\u9884\u89C8",
  "set.previewTurn": "\u7528\u65F6 1\u520634\u79D2",
  "set.previewStep": "\u5DF2\u8FD0\u884C 2 \u6761\u547D\u4EE4",
  "set.previewStepCompact": "\u5DF2\u5B8C\u6210 3 \u6B65\u64CD\u4F5C",
  "set.previewBubble": "\u5E2E\u6211\u628A\u53D1\u5E03\u6E05\u5355\u68C0\u67E5\u4E00\u904D\uFF0C\u5E76\u6574\u7406\u6700\u7EC8\u7ED3\u679C\u3002",
  "set.previewBody": "\u6211\u5148\u6838\u5BF9\u53D1\u5E03\u6E05\u5355\u4E0E\u7248\u672C\u72B6\u6001\uFF0C\u7136\u540E\u6574\u7406\u6700\u7EC8\u7ED3\u679C\u3002",
  "set.sample": "\u793A\u4F8B"
};
var EN = {
  "common.original": "Original",
  "common.codex": "Codex",
  "common.on": "On",
  "common.off": "Off",
  "common.reset": "Reset to defaults",
  "common.resetDone": "Defaults restored",
  "common.saved": "Saved on this device",
  "common.version": "Version",
  "common.close": "Close",
  "switch.title": "Output style",
  "switch.aria": "Switch conversation output style: Original or Codex streaming",
  "switch.originalHint": "Native DSH / DSHM process view",
  "switch.codexHint": "Codex-style document streaming view",
  "view.loadOlder": "Load earlier",
  "view.loadingOlder": "Loading earlier history\u2026",
  "view.loadingHistory": "Loading conversation\u2026",
  "view.loadError": "Could not load conversation: {message}",
  "view.empty": "Nothing to show yet. Send a message to start.",
  "view.toBottom": "Scroll to bottom",
  "view.copy": "Copy",
  "view.copyAnswer": "Copy answer",
  "view.copied": "Copied",
  "view.running": "Thinking",
  "view.elapsed": "Took {time}",
  "view.interrupted": "Stopped",
  "view.reasoning": "Thinking",
  "view.reasoningExpand": "Show reasoning",
  "view.reasoningCollapse": "Hide reasoning",
  "view.stepExpand": "Expand steps",
  "view.stepCollapse": "Collapse steps",
  "view.turnMetaExpand": "Show process for this turn",
  "view.turnMetaCollapse": "Hide process for this turn",
  "view.toolRunning": "Running",
  "view.toolFailed": "Failed",
  "view.toolNoOutput": "No output to show",
  "view.contextInjected": "Context injected",
  "view.contextExpand": "Show context body",
  "view.triggerDefault": "Continue run",
  "view.triggerSchedule": "Scheduled task",
  "view.triggerJobs": "Background job",
  "view.triggerPlugin": "Plugin update",
  "view.triggerSubagent": "Subagent notice",
  "view.triggerTeam": "Team notice",
  "view.triggerWebhook": "Webhook notice",
  "view.errorInterrupted": "Task stopped",
  "view.errorSignedOut": "Signed out",
  "view.errorDefault": "Turn failed",
  "view.errorInterruptedDetail": "DSH exited or stopped before this turn finished; unfinished tool calls have unknown results.",
  "view.maxTokens": "The reply reached the per-request output limit and may be truncated.",
  "view.retry": "Model request retry",
  "view.retryAttempt": "Attempt {n}",
  "view.compaction": "History compacted",
  "view.compactionCount": "{n} items compacted",
  "view.command": "Command",
  "view.commandRunning": "Running",
  "view.commandFailed": "Failed",
  "view.inherited": "Inherited history above",
  "view.systemPrompt": "System prompt",
  "view.steering": "Steering",
  "view.pending": "Sending\u2026",
  "view.imageLoading": "Loading image\u2026",
  "view.imageFailed": "Image failed to load",
  "view.imageAlt": "Image sent by user",
  "view.imageOpen": "Open image preview",
  "view.imageClose": "Close image preview",
  "view.fileChip": "File",
  "view.unknown": "Unsupported content ({kind})",
  "view.questionReply": "Answered question",
  "view.turnSuffix": " \xB7 {n} tool calls",
  "view.thinkingBody": "(No further details)",
  "rail.aria": "Document tick rail: hover to preview, click or drag to jump, arrow keys to scroll",
  "rail.user": "Your message",
  "rail.turn": "Turn info",
  "rail.step": "Process step",
  "rail.answer": "Answer",
  "rail.note": "Note",
  "rail.running": "In progress",
  "rail.jump": "Jump here",
  "rail.turnN": "Turn {n}",
  "set.nav": "Codex Output",
  "set.title": "Codex Output Styles",
  "set.subtitle": "Switch between the native DSH / DSHM process view and a Codex-style prose-first streaming view, and tune each style separately. Settings stay in this browser and apply immediately.",
  "set.modeGroup": "Default output style",
  "set.defaultMode": "Default for new conversations",
  "set.defaultModeHint": "Only applies to conversations that have not picked a view yet; each conversation remembers its own choice.",
  "set.showSwitch": "Show the Original / Codex switch in the session header",
  "set.showSwitchHint": "When off, you can still switch from the view tabs at the top of the conversation.",
  "set.codexGroup": "Codex streaming style",
  "set.codexIntro": "Prose first, clean document typography, process steps folded into expandable summary rows, and smooth streaming output.",
  "set.fontFamily": "Body font",
  "set.fontFamily.theme": "Theme default",
  "set.fontFamily.sans": "Sans serif",
  "set.fontFamily.serif": "Serif",
  "set.fontFamily.mono": "Monospace",
  "set.fontSize": "Body font size",
  "set.lineHeight": "Line height",
  "set.contentWidth": "Max content width",
  "set.userBubble": "User message bubble",
  "set.userBubble.blue": "Soft blue",
  "set.userBubble.neutral": "Neutral",
  "set.showRail": "Always show the left tick rail",
  "set.showRailHint": "Hidden by default: hover the left edge of the conversation area (near the sidebar) to reveal it temporarily, preview turns and answers, and click, drag or use arrow keys to jump. Turn on to keep it visible at all times without taking space from the transcript.",
  "set.railOffset": "Tick rail horizontal position",
  "set.railOffsetHint": "Starts near the sidebar; drag right to move the rail closer to the conversation (automatically clamped before the text column so it never covers content). Recalculates as the sidebar is dragged, the window resizes, or content width changes.",
  "set.showTurnMeta": 'Show "Took \u2026" and process folding',
  "set.showTurnMetaHint": `Show a "Took 1m 34s" row above each answer; click it to fold or unfold this turn's process steps.`,
  "set.defaultExpandGroups": "Expand process steps by default",
  "set.defaultExpandGroupsHint": "Off by default: step summary rows stay folded until clicked.",
  "set.reasoning": "Reasoning content",
  "set.reasoning.hidden": "Hidden",
  "set.reasoning.collapsed": "Collapsed",
  "set.reasoning.expanded": "Expanded",
  "set.summaryStyle": "Step summary wording",
  "set.summaryStyle.counts": "With counts (Ran 2 commands)",
  "set.summaryStyle.compact": "Compact (Completed N steps)",
  "set.streamMode": "Streaming mode",
  "set.streamMode.instant": "Instant (as chunks arrive)",
  "set.streamMode.smooth": "Smooth catch-up (recommended)",
  "set.streamMode.typewriter": "Typewriter (fixed speed)",
  "set.typewriterCps": "Typewriter speed",
  "set.typewriterCpsHint": "Characters per second; only used in typewriter mode.",
  "set.showCopy": 'Show "Copy answer" button',
  "set.showCopyHint": "Show a copy button that appears on hover below the final answer.",
  "set.originalGroup": "Original style adjustments",
  "set.originalIntro": "These options only touch the native Chat view. Defaults leave it exactly as shipped.",
  "set.origFontSize": "Original font scale",
  "set.origContentWidth": "Original content width",
  "set.origContentWidth.follow": "Follow native adaptive width",
  "set.origDensity": "Original density",
  "set.origDensity.native": "Native",
  "set.origDensity.compact": "Compact",
  "set.origDensity.relaxed": "Relaxed",
  "set.origUserBubble": "Original user bubble",
  "set.origUserBubble.native": "Native",
  "set.origUserBubble.blue": "Codex soft blue",
  "set.origDimProcess": "Dim the process area",
  "set.origDimProcessHint": "Make tool and reasoning rows lighter so answers stand out.",
  "set.aboutGroup": "About & compatibility",
  "set.aboutText": "Display-only plugin: it never changes agent execution, tools, model settings, or session logs. Supports DSH 0.3.0-rc.1 \u2013 0.3.x and 0.4.0-rc.1 \u2013 0.4.x (including 0.4.1-alpha.1 and later stable releases).",
  "set.resetHint": "Restore every option to its default value.",
  "set.clearStorage": "Clear saved preferences",
  "set.preview": "Live preview",
  "set.previewTurn": "Took 1m 34s",
  "set.previewStep": "Ran 2 commands",
  "set.previewStepCompact": "Completed 3 steps",
  "set.previewBubble": "Check the release checklist and summarize the result.",
  "set.previewBody": "First I will verify the release checklist and version status, then summarize the result.",
  "set.sample": "Sample"
};
var DICTIONARIES = { zh: ZH, en: EN };
function makeT(lang) {
  const table = DICTIONARIES[normalizeLang(lang)];
  return (key, params) => {
    let text = table[key] ?? ZH[key] ?? key;
    if (params) {
      for (const [name2, value] of Object.entries(params)) {
        text = text.replaceAll(`{${name2}}`, String(value));
      }
    }
    return text;
  };
}
function detectLang(localeService) {
  try {
    const snap = localeService && typeof localeService.getSnapshot === "function" ? localeService.getSnapshot() : void 0;
    const raw = (snap && (snap.locale ?? snap.language)) ?? void 0;
    if (typeof raw === "string" && raw !== "") return normalizeLang(raw);
  } catch {
  }
  try {
    if (typeof document !== "undefined") {
      const html = document.documentElement && document.documentElement.lang;
      if (html) return normalizeLang(html);
    }
  } catch {
  }
  try {
    if (typeof navigator !== "undefined" && typeof navigator.language === "string") return normalizeLang(navigator.language);
  } catch {
  }
  return "zh";
}

// src/client/view.js
var h2 = React2.createElement;
var {
  memo,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore
} = React2;
var NOOP = () => {
};
var EMPTY_ARRAY = Object.freeze([]);
function useObservable(source) {
  const subscribe = useCallback((cb) => {
    if (!source || typeof source.subscribe !== "function") return NOOP;
    return source.subscribe(cb);
  }, [source]);
  const getSnapshot = useCallback(() => {
    if (!source || typeof source.getSnapshot !== "function") return void 0;
    return source.getSnapshot();
  }, [source]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useChatNode(nodesStore, key) {
  const source = useMemo(
    () => nodesStore && typeof nodesStore.source === "function" ? nodesStore.source(key) : void 0,
    [nodesStore, key]
  );
  return useObservable(source);
}
function useChatGroup(groupedView, key) {
  const source = useMemo(
    () => groupedView && typeof groupedView.groupSource === "function" ? groupedView.groupSource(key) : void 0,
    [groupedView, key]
  );
  return useObservable(source);
}
function truncate(text, max) {
  const value = typeof text === "string" ? text : "";
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(1, max - 1))}\u2026`;
}
function firstLine(text, max = 96) {
  const line = String(text || "").split(/\r?\n/).map((part) => part.trim()).find((part) => part !== "") || "";
  return truncate(line, max);
}
function previewSnippet(input, max = 92) {
  let text = typeof input === "string" ? input : "";
  text = text.replace(/```[\s\S]*?```/g, " ").replace(/`([^`\n]*)`/g, "$1").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/^\s{0,3}#{1,6}\s+/gm, "").replace(/^\s{0,3}>\s?/gm, "").replace(/(\*\*|__)(.*?)\1/g, "$2").replace(/^\s*[-*+]\s+/gm, "").replace(/\s+/g, " ").trim();
  if (text.length > max) text = `${text.slice(0, max - 1)}\u2026`;
  return text;
}
function makeMarkdownLabels(lang) {
  return normalizeLang(lang) === "en" ? { code: { copyLabel: "Copy", copiedLabel: "Copied" }, footnotes: "Footnotes" } : { code: { copyLabel: "\u590D\u5236", copiedLabel: "\u5DF2\u590D\u5236" }, footnotes: "\u811A\u6CE8" };
}
async function copyToClipboard(text) {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
    area.remove();
    return ok !== false;
  } catch {
    return false;
  }
}
function useSmoothText(text, streaming, mode, cps) {
  const source = typeof text === "string" ? text : "";
  const target = source.length;
  const animated = streaming && mode !== "instant" && target <= 2e4;
  const [length, setLength] = useState(target);
  const lengthRef = useRef(target);
  if (!animated && lengthRef.current !== target) {
    lengthRef.current = target;
    if (length !== target) setLength(target);
  } else if (animated && lengthRef.current > target) {
    lengthRef.current = target;
    setLength(target);
  }
  useEffect(() => {
    if (!animated) return void 0;
    const current = lengthRef.current;
    if (current >= target) return void 0;
    if (target - current > 6e3) {
      lengthRef.current = target;
      setLength(target);
      return void 0;
    }
    let raf = 0;
    let stopped = false;
    let last = typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
    const tick = (now) => {
      if (stopped) return;
      const dt = Math.max(1, Math.min(120, now - last));
      last = now;
      const cur = lengthRef.current;
      if (cur >= target) return;
      let next;
      if (mode === "typewriter") {
        const speed = Math.max(5, Number(cps) || 60);
        next = Math.min(target, cur + Math.max(1, Math.round(speed * dt / 1e3)));
      } else {
        const remain = target - cur;
        const factor = Math.min(0.42, dt / 75);
        next = Math.min(target, cur + Math.max(1, Math.ceil(remain * factor)));
      }
      lengthRef.current = next;
      setLength(next);
      if (next < target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
    };
  }, [animated, target, mode, cps]);
  if (!animated) return source;
  const shown = Math.min(length, target);
  return source.slice(0, shown);
}
function AttachmentImage({ attachment, loadImage, alt, title, t }) {
  const [src, setSrc] = useState(null);
  const [failed, setFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const id = attachment && (attachment.id || attachment.path || attachment.name) || "";
  useEffect(() => {
    let alive = true;
    setFailed(false);
    if (!attachment || typeof loadImage !== "function") {
      setFailed(true);
      return () => {
        alive = false;
      };
    }
    Promise.resolve().then(() => loadImage(attachment)).then((url) => {
      if (alive) {
        if (url) setSrc(url);
        else setFailed(true);
      }
    }).catch(() => {
      if (alive) setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [id, loadImage]);
  if (failed) return h2("span", { className: "dsx-attach-ph", title: title || "" }, h2(Icon, { name: "image", size: 13 }), t("view.imageFailed"));
  if (!src) return h2("span", { className: "dsx-attach-ph" }, h2(Icon, { name: "image", size: 13 }), t("view.imageLoading"));
  const label = alt || t("view.imageAlt");
  return h2(
    React2.Fragment,
    null,
    h2(
      "button",
      {
        type: "button",
        className: "dsx-image-button",
        title: title || t("view.imageOpen"),
        "aria-label": t("view.imageOpen"),
        "aria-expanded": expanded,
        onClick: () => setExpanded(true)
      },
      h2("img", { className: "dsx-attach-img", src, alt: label, loading: "lazy" })
    ),
    expanded ? h2(
      "div",
      { className: "dsx-image-lightbox", role: "dialog", "aria-modal": "true", "aria-label": label, onClick: () => setExpanded(false) },
      h2("button", { type: "button", className: "dsx-image-close", "aria-label": t("view.imageClose"), onClick: (event) => {
        event.stopPropagation();
        setExpanded(false);
      } }, "\xD7"),
      h2("img", { className: "dsx-image-large", src, alt: label, onClick: (event) => event.stopPropagation() })
    ) : null
  );
}
var StreamingMarkdown = memo(function StreamingMarkdown2({ text, streaming, mode, cps, labels, fileMentions }) {
  const shown = useSmoothText(text, streaming, mode, cps);
  return h2(
    "div",
    { className: "dsx-md" },
    h2(import_dsh_client_ui_primitives.MarkdownText, { text: shown, streaming: streaming === true, labels, fileMentions })
  );
});
var ReasoningMember = memo(function ReasoningMember2({ text, streaming, lang, t }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);
  useEffect(() => {
    if (open && streaming && bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [open, streaming, text]);
  const preview = firstLine(text, 110);
  return h2(
    "div",
    { className: "dsx-reason" },
    h2(
      "button",
      {
        type: "button",
        className: "dsx-reason-head",
        "aria-expanded": open,
        title: open ? t("view.reasoningCollapse") : t("view.reasoningExpand"),
        onClick: () => setOpen((value) => !value)
      },
      h2(Icon, { name: "think", size: 13 }),
      h2("span", { className: "dsx-reason-title" }, t("view.reasoning")),
      !open && preview ? h2("span", { className: "dsx-reason-preview" }, preview) : null
    ),
    open ? h2("div", { className: "dsx-reason-body", ref: bodyRef }, text) : null
  );
});
var ToolRow = memo(function ToolRow2({ root, lang, t }) {
  const [open, setOpen] = useState(false);
  if (!root || typeof root !== "object") return null;
  const name2 = root.name || root.call && root.call.name || "tool";
  const kind = classifyTool(name2);
  const label = toolLabel(name2, lang);
  const detail = extractToolDetail(root);
  const status = toolStatus(root);
  const output = toolOutputText(root);
  const duration = toolDurationMs(root);
  const expandable = output !== "" || status === "error";
  return h2(
    "div",
    { className: "dsx-tool" },
    h2(
      "button",
      {
        type: "button",
        className: "dsx-tool-head",
        "aria-expanded": expandable ? open : void 0,
        disabled: !expandable,
        onClick: expandable ? () => setOpen((value) => !value) : void 0,
        title: detail || name2
      },
      h2("span", { className: "dsx-tool-icon" }, h2(Icon, { name: activityIconName(kind), size: 13 })),
      h2("span", { className: "dsx-tool-name" }, label),
      detail ? h2("span", { className: "dsx-tool-detail" }, detail) : null,
      status === "running" ? h2("span", { className: "dsx-tool-status", "data-status": "running" }, h2("span", { className: "dsx-spinner" })) : status === "error" ? h2("span", { className: "dsx-tool-status", "data-status": "error" }, h2(Icon, { name: "warning", size: 12 }), t("view.toolFailed")) : null
    ),
    open ? h2("pre", { className: "dsx-tool-output" }, output || (duration !== null ? `${t("view.toolRunning")} \xB7 ${formatDuration(duration, lang)}` : t("view.toolNoOutput"))) : null
  );
});
var GroupRow = memo(function GroupRow2({
  groupKey,
  groupedView,
  nodesStore,
  lang,
  t,
  prefs,
  collapsedTurns,
  fileMentions,
  openFile,
  loadImage,
  copyText
}) {
  const group = useChatGroup(groupedView, groupKey);
  const [open, setOpen] = useState(prefs.defaultExpandGroups === true);
  const bodyId = useId();
  if (!group || !group.data) return null;
  const data = group.data;
  if (collapsedTurns && collapsedTurns.has(data.turn)) return null;
  const info = buildGroupLabel(data.summary, data.closed === true, prefs, lang);
  const live = data.closed !== true;
  const members = Array.isArray(group.members) ? group.members : EMPTY_ARRAY;
  return h2(
    "div",
    {
      className: "dsx-row dsx-step",
      "data-open": open ? "true" : "false",
      "data-live": live ? "true" : "false",
      "data-group-key": groupKey,
      "data-rail-kind": "step",
      "data-preview-title": t("rail.step"),
      "data-preview-text": previewSnippet(info.detail ? `${info.label} \xB7 ${info.detail}` : info.label)
    },
    h2(
      "button",
      {
        type: "button",
        className: "dsx-step-head",
        "aria-expanded": open,
        "aria-controls": bodyId,
        title: open ? t("view.stepCollapse") : t("view.stepExpand"),
        onClick: () => setOpen((value) => !value)
      },
      h2("span", { className: "dsx-step-icon" }, h2(Icon, { name: activityIconName(info.kind), size: 15 })),
      h2("span", { className: "dsx-step-label" }, info.label),
      info.detail ? h2("span", { className: "dsx-step-detail" }, truncate(info.detail, 72)) : null,
      h2("span", { className: "dsx-step-chev" }, h2(Icon, { name: "chevronRight", size: 13 }))
    ),
    open ? h2(
      "div",
      { className: "dsx-step-body", id: bodyId },
      members.map((member) => h2(GroupMember, {
        key: `${member.key}:${member.groupPart || ""}`,
        member,
        nodesStore,
        lang,
        t,
        prefs,
        fileMentions,
        openFile,
        loadImage,
        copyText
      }))
    ) : null
  );
});
var GroupMember = memo(function GroupMember2({ member, nodesStore, lang, t, prefs, fileMentions, openFile, loadImage, copyText }) {
  const node = useChatNode(nodesStore, member.key);
  if (!node || node.visibility === "hidden") return null;
  if (node.kind === "assistant-step") {
    const texts = reasoningTexts(node.data && node.data.blocks);
    const streaming = node.data && node.data.status === "running";
    if (prefs.reasoning === "hidden") return null;
    if (texts.length === 0) return null;
    return h2(React2.Fragment, null, texts.map((text, index) => h2(ReasoningMember, {
      key: index,
      text,
      streaming: streaming && index === texts.length - 1,
      lang,
      t
    })));
  }
  if (node.kind === "tool-call") {
    return h2(ToolRow, { root: node.data && node.data.root, lang, t });
  }
  if (node.kind === "context") {
    return h2(ContextNote, { node, t });
  }
  if (node.kind === "command") {
    return h2(CommandNote, { node, t });
  }
  return h2(GenericMember, { node, t });
});
var GenericMember = memo(function GenericMember2({ node, t }) {
  const label = node.kind === "unknown" ? t("view.unknown", { kind: node.data && node.data.type || "unknown" }) : t("view.unknown", { kind: node.kind });
  return h2("div", { className: "dsx-note-static" }, h2(Icon, { name: "layers", size: 13 }), h2("span", null, label));
});
var ContextNote = memo(function ContextNote2({ node, t }) {
  const [open, setOpen] = useState(false);
  const data = node.data || {};
  const text = contentText(data.content);
  const producer = data.producer && typeof data.producer.label === "string" ? data.producer.label : "";
  const label = t("view.contextInjected") + (producer ? ` \xB7 ${producer}` : "");
  const clock = formatClock(node.data && node.data.time);
  if (!text) {
    return h2("div", { className: "dsx-note" }, h2("div", { className: "dsx-note-static" }, h2(Icon, { name: "context", size: 13 }), h2("span", null, label), clock ? h2("span", { className: "dsx-note-time" }, clock) : null));
  }
  return h2(
    "div",
    { className: "dsx-note" },
    h2(
      "button",
      { type: "button", className: "dsx-note-head", "aria-expanded": open, title: t("view.contextExpand"), onClick: () => setOpen((v) => !v) },
      h2(Icon, { name: "context", size: 13 }),
      h2("span", { className: "dsx-note-label" }, label),
      clock ? h2("span", { className: "dsx-note-time" }, clock) : null
    ),
    open ? h2("div", { className: "dsx-note-body" }, truncate(text, 4e3)) : null
  );
});
function triggerLabel(source, t) {
  const src = source && typeof source === "object" ? source : {};
  switch (src.kind) {
    case "schedule":
      return t("view.triggerSchedule");
    case "tool-jobs":
      return t("view.triggerJobs");
    case "cordis-host-runner":
      return t("view.triggerPlugin");
    case "subagent-settled":
      return t("view.triggerSubagent");
    case "team-message":
      return t("view.triggerTeam");
    case "agent-message":
      return t("view.triggerSubagent");
    case "webhook":
      return t("view.triggerWebhook");
    case "goal":
      return t("view.triggerDefault");
    case "retry":
      return t("view.triggerDefault");
    default:
      return t("view.triggerDefault");
  }
}
var TriggerNote = memo(function TriggerNote2({ node, t }) {
  const [open, setOpen] = useState(false);
  const data = node.data || {};
  const text = contentText(data.content);
  const label = triggerLabel(data.source, t);
  const clock = formatClock(data.time);
  const compact = data.source && data.source.kind === "retry" && text === "";
  if (compact || !text) {
    return h2("div", { className: "dsx-note" }, h2("div", { className: "dsx-note-static" }, h2(Icon, { name: "clock", size: 13 }), h2("span", null, label), clock ? h2("span", { className: "dsx-note-time" }, clock) : null));
  }
  return h2(
    "div",
    { className: "dsx-note" },
    h2(
      "button",
      { type: "button", className: "dsx-note-head", "aria-expanded": open, onClick: () => setOpen((v) => !v) },
      h2(Icon, { name: "clock", size: 13 }),
      h2("span", { className: "dsx-note-label" }, label),
      clock ? h2("span", { className: "dsx-note-time" }, clock) : null
    ),
    open ? h2("div", { className: "dsx-note-body" }, truncate(text, 4e3)) : null
  );
});
var CommandNote = memo(function CommandNote2({ node, t }) {
  const data = node.data || {};
  const command = data.command || data;
  const name2 = command.name ? `/${command.name}` : t("view.command");
  const args = typeof command.args === "string" ? command.args.trim() : "";
  const outcome = command.outcome;
  const failed = outcome && outcome.kind === "error";
  const text = outcome && typeof outcome.text === "string" ? outcome.text.trim() : "";
  const [open, setOpen] = useState(false);
  const title = `${name2}${args ? ` ${args}` : ""}`;
  return h2(
    "div",
    { className: "dsx-note" },
    h2(
      "button",
      { type: "button", className: "dsx-note-head", "aria-expanded": text ? open : void 0, disabled: !text, onClick: text ? () => setOpen((v) => !v) : void 0 },
      h2(Icon, { name: failed ? "warning" : "terminal", size: 13 }),
      h2("span", { className: "dsx-note-label" }, truncate(title, 140)),
      h2("span", { className: "dsx-note-time" }, failed ? t("view.commandFailed") : outcome ? "" : t("view.commandRunning"))
    ),
    open && text ? h2("div", { className: "dsx-note-body" }, truncate(text, 4e3)) : null
  );
});
var CompactionDivider = memo(function CompactionDivider2({ node, t }) {
  const data = node.data || {};
  const count = typeof data.shadowedItemCount === "number" ? data.shadowedItemCount : null;
  const label = count !== null ? `${t("view.compaction")} \xB7 ${t("view.compactionCount", { n: count })}` : t("view.compaction");
  return h2("div", { className: "dsx-divider", role: "separator" }, label);
});
var SystemPromptNote = memo(function SystemPromptNote2({ node, t }) {
  const [open, setOpen] = useState(false);
  const text = node.data && typeof node.data.text === "string" ? node.data.text : "";
  return h2(
    "div",
    { className: "dsx-note" },
    h2(
      "button",
      { type: "button", className: "dsx-note-head", "aria-expanded": open, onClick: () => setOpen((v) => !v) },
      h2(Icon, { name: "layers", size: 13 }),
      h2("span", { className: "dsx-note-label" }, t("view.systemPrompt"))
    ),
    open && text ? h2("div", { className: "dsx-note-body" }, truncate(text, 6e3)) : null
  );
});
var UserRow = memo(function UserRow2({ node, t, loadImage, steering, pending }) {
  const data = node || {};
  const content = Array.isArray(data.content) ? data.content : [];
  const text = contentText(content);
  const images = content.filter((block) => block && block.type === "image" && block.attachment);
  const files = content.filter((block) => block && block.type === "file" && block.attachment);
  if (text === "" && images.length === 0 && files.length === 0) return null;
  return h2(
    "div",
    {
      className: "dsx-row dsx-row-user",
      "data-rail-kind": "user",
      "data-rail-major": steering || pending ? void 0 : "true",
      "data-preview-title": steering ? t("view.steering") : t("rail.user"),
      "data-preview-text": previewSnippet(text || t("rail.user"))
    },
    steering ? h2("div", { className: "dsx-user-meta" }, h2("span", { className: "dsx-steer-dot" }), t("view.steering")) : null,
    h2(
      "div",
      { className: "dsx-user-bubble", "data-pending": pending ? "true" : void 0 },
      text ? h2("div", null, text) : null,
      images.length > 0 ? h2("div", { className: "dsx-bubble-images" }, images.map((block, index) => h2(AttachmentImage, {
        key: block.attachment && block.attachment.id || index,
        attachment: block.attachment,
        loadImage,
        t
      }))) : null,
      files.length > 0 ? h2("div", { className: "dsx-attachments" }, files.map((block, index) => h2("span", { key: index, className: "dsx-file-chip" }, h2(Icon, { name: "file", size: 12 }), block.attachment && (block.attachment.name || block.attachment.fileName) || t("view.fileChip")))) : null
    )
  );
});
var AssistantRow = memo(function AssistantRow2({ node, groupPart, lang, t, prefs, labels, fileMentions, loadImage }) {
  const data = node.data || {};
  const blocks = Array.isArray(data.blocks) ? data.blocks : EMPTY_ARRAY;
  const streaming = data.status === "running";
  const interrupted = data.status === "interrupted";
  if (groupPart === "reasoning") {
    const texts2 = reasoningTexts(blocks);
    if (prefs.reasoning === "hidden" || texts2.length === 0) return null;
    return h2("div", { className: "dsx-row dsx-answer" }, texts2.map((text, index) => h2(ReasoningMember, {
      key: index,
      text,
      streaming: streaming && index === texts2.length - 1,
      lang,
      t
    })));
  }
  const texts = [];
  for (const block of blocks) {
    if (block && block.kind === "text" && typeof block.text === "string" && block.text.trim() !== "") texts.push(block.text);
  }
  const images = imageAttachments(blocks);
  if (texts.length === 0 && images.length === 0) return null;
  const markdown = texts.length > 0 ? railMarkdownExcerpt(texts.join("\n\n")) : "";
  return h2(
    "div",
    {
      className: "dsx-row dsx-answer",
      "data-rail-kind": "answer",
      "data-preview-title": t("rail.answer"),
      "data-preview-text": previewSnippet(texts.join(" ") || t("rail.answer")),
      "data-preview-md": markdown || void 0,
      "data-streaming": streaming && texts.length > 0 ? "true" : void 0,
      "data-interrupted": interrupted ? "true" : void 0,
      "data-interrupted-label": interrupted ? t("view.interrupted") : void 0
    },
    texts.map((text, index) => h2(StreamingMarkdown, {
      key: index,
      text,
      streaming: streaming && index === texts.length - 1,
      mode: prefs.streamMode,
      cps: prefs.typewriterCps,
      labels,
      fileMentions
    })),
    images.length > 0 ? h2("div", { className: "dsx-answer-images" }, images.map((attachment, index) => h2(AttachmentImage, {
      key: attachment && attachment.id || index,
      attachment,
      loadImage,
      t
    }))) : null
  );
});
var TurnProcessRow = memo(function TurnProcessRow2({ node, lang, t, collapsed, onToggle, show }) {
  if (show === false) return null;
  const location = node && node.location;
  const turn = location && (location.kind === "turn" || location.kind === "step") ? location.turn : void 0;
  if (!turn || turn.status !== "closed") return null;
  let label = "";
  const ms = turnDurationMs(turn);
  if (ms !== null) label = formatTurnDuration(ms, lang);
  else {
    const reason = turn.end && turn.end.data && turn.end.data.reason && turn.end.data.reason.kind;
    if (reason === "aborted" || reason === "interrupted") label = t("view.interrupted");
    else if (reason === "error") label = t("view.errorDefault");
    else return null;
  }
  const toolCalls = node.data && typeof node.data.toolCallCount === "number" ? node.data.toolCallCount : 0;
  const title = toolCalls > 0 ? `${label}${t("view.turnSuffix", { n: toolCalls })}` : label;
  return h2(
    "div",
    {
      className: "dsx-row dsx-turn-meta-row",
      "data-rail-kind": "meta",
      "data-preview-title": t("rail.turn"),
      "data-preview-text": previewSnippet(title)
    },
    h2(
      "button",
      {
        type: "button",
        className: "dsx-turn-meta",
        "data-collapsed": collapsed ? "true" : "false",
        "aria-expanded": !collapsed,
        title: `${title} \xB7 ${collapsed ? t("view.turnMetaExpand") : t("view.turnMetaCollapse")}`,
        onClick: () => onToggle(turn.turn)
      },
      h2("span", null, label),
      h2(Icon, { name: "chevronDown", size: 13 })
    )
  );
});
var TurnTailRow = memo(function TurnTailRow2({ node, lang, t, showCopy }) {
  const [copied, setCopied] = useState(false);
  const data = node.data || {};
  const closing = data.closing;
  const raw = closing && Array.isArray(closing.blocks) ? answerText(closing.blocks) : "";
  const plain = raw ? markdownToPlain(raw) : "";
  if (!showCopy || plain === "") return null;
  const onCopy = () => {
    copyToClipboard(plain).then((ok) => {
      if (!ok) return;
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };
  return h2(
    "div",
    { className: "dsx-row dsx-tail" },
    h2(
      "div",
      { className: "dsx-tail-actions" },
      h2(
        "button",
        { type: "button", className: "dsx-icon-btn", title: t("view.copyAnswer"), "aria-label": t("view.copyAnswer"), onClick: onCopy },
        h2(Icon, { name: copied ? "check" : "copy", size: 13 }),
        h2("span", null, copied ? t("view.copied") : t("view.copy"))
      )
    )
  );
});
var ErrorCard = memo(function ErrorCard2({ node, t }) {
  const data = node.data || {};
  const code = typeof data.code === "string" ? data.code : "";
  let title = t("view.errorDefault");
  if (code === "INTERRUPTED") title = t("view.errorInterrupted");
  else if (code === "ACCOUNT_SIGNED_OUT") title = t("view.errorSignedOut");
  let body = typeof data.message === "string" && data.message.trim() !== "" ? data.message.trim() : "";
  if (body === "" && code === "INTERRUPTED") body = t("view.errorInterruptedDetail");
  return h2(
    "div",
    {
      className: "dsx-row dsx-error",
      role: "alert",
      "data-rail-kind": "note",
      "data-preview-title": t("rail.note"),
      "data-preview-text": previewSnippet(body ? `${title} \xB7 ${body}` : title)
    },
    h2("div", { className: "dsx-error-title" }, h2(Icon, { name: "warning", size: 15 }), h2("span", null, title)),
    body ? h2("div", { className: "dsx-error-body" }, body) : null
  );
});
var QuestionReplyRow = memo(function QuestionReplyRow2({ node, lang, t }) {
  const items = formatQuestionReply(node.data, lang);
  if (items.length === 0) return null;
  const summary = items.map((item) => item.question ? `${item.question} ${item.answer}` : item.answer).join(" \xB7 ");
  return h2(
    "div",
    {
      className: "dsx-row dsx-row-user",
      "data-rail-kind": "user",
      "data-preview-title": t("view.questionReply"),
      "data-preview-text": previewSnippet(summary)
    },
    h2(
      "div",
      { className: "dsx-question-reply" },
      h2("div", { className: "dsx-question-tag" }, t("view.questionReply")),
      h2(
        "div",
        { className: "dsx-user-bubble" },
        items.map((item, index) => h2(
          "div",
          { key: index, className: "dsx-qa" },
          item.question || item.header ? h2(
            "div",
            { className: "dsx-qa-q" },
            item.header ? h2("span", { className: "dsx-qa-h" }, item.header) : null,
            item.question || null
          ) : null,
          h2("div", { className: "dsx-qa-a" }, item.answer)
        ))
      )
    )
  );
});
var RetryNote = memo(function RetryNote2({ node, t }) {
  const data = node.data || {};
  const attempts = Array.isArray(data.attempts) ? data.attempts.length : 0;
  const label = attempts > 0 ? `${t("view.retry")} \xB7 ${t("view.retryAttempt", { n: attempts })}` : t("view.retry");
  return h2("div", { className: "dsx-note" }, h2("div", { className: "dsx-note-static" }, h2(Icon, { name: "sparkle", size: 13 }), h2("span", null, label)));
});
var NodeRow = memo(function NodeRow2({
  nodeKey,
  groupPart,
  nodesStore,
  lang,
  t,
  prefs,
  labels,
  collapsedTurns,
  onToggleTurn,
  fileMentions,
  loadImage
}) {
  const node = useChatNode(nodesStore, nodeKey);
  if (!node || node.visibility === "hidden") return null;
  switch (node.kind) {
    case "user":
      return h2(UserRow, { node: node.data, t, loadImage });
    case "steering":
      return h2(UserRow, { node: node.data, t, loadImage, steering: true });
    case "assistant-step":
      return h2(AssistantRow, { node, groupPart, lang, t, prefs, labels, fileMentions, loadImage });
    case "turn-process":
      return h2(TurnProcessRow, {
        node,
        lang,
        t,
        show: prefs.showTurnMeta !== false,
        collapsed: collapsedTurns.has(node.data && node.data.turn),
        onToggle: onToggleTurn
      });
    case "turn-tail":
      return h2(TurnTailRow, { node, lang, t, showCopy: prefs.showCopy === true });
    case "turn-trigger":
      return h2(TriggerNote, { node, t });
    case "context":
      return h2(ContextNote, { node, t });
    case "turn-error":
      return h2(ErrorCard, { node, t });
    case "turn-max-tokens":
      return h2("div", { className: "dsx-note" }, h2("div", { className: "dsx-note-static" }, h2(Icon, { name: "warning", size: 13 }), h2("span", null, t("view.maxTokens"))));
    case "model-retry":
      return h2(RetryNote, { node, t });
    case "compaction":
      return h2(CompactionDivider, { node, t });
    case "manual-compaction":
      return h2(CommandNote, { node: { data: node.data && node.data.command }, t });
    case "command":
      return h2(CommandNote, { node, t });
    case "inherited-history":
      return h2("div", { className: "dsx-divider", role: "separator" }, t("view.inherited"));
    case "system-prompt":
      return h2(SystemPromptNote, { node, t });
    case "question-reply":
      return h2(QuestionReplyRow, { node, lang, t });
    default: {
      const data = node.data || {};
      const text = contentText(data.content) || (typeof data.text === "string" ? data.text : "");
      if (text) return h2("div", { className: "dsx-note" }, h2("div", { className: "dsx-note-body" }, truncate(text, 2e3)));
      return h2(GenericMember, { node, t });
    }
  }
});
var RAIL_HIT_WIDTH = 20;
var RAIL_MIN_GAP = 8;
function useCodexScroll(viewRef, sessionId) {
  const [state, setState] = useState({ following: true, progress: 0, scrollportH: 0, railH: 0, maxScroll: 0, railMaxX: 0 });
  const followRef = useRef(true);
  const scrollportRef = useRef(null);
  useEffect(() => {
    const root = viewRef.current;
    const scrollport = root && typeof root.closest === "function" ? root.closest("[data-conversation-scroll]") : null;
    if (!root || !scrollport) return void 0;
    scrollportRef.current = scrollport;
    followRef.current = true;
    let disposed = false;
    let raf = 0;
    const measure = () => {
      if (disposed) return;
      const max = Math.max(1, scrollport.scrollHeight - scrollport.clientHeight);
      const dist = scrollport.scrollHeight - scrollport.scrollTop - scrollport.clientHeight;
      const following = dist <= 96;
      followRef.current = following;
      const progress = Math.round(Math.min(1, Math.max(0, scrollport.scrollTop / max)) * 400) / 400;
      const hgt = scrollport.clientHeight;
      const flowEl = root.querySelector(".dsx-flow");
      const contentH = flowEl ? flowEl.offsetHeight + 24 : 0;
      const style = typeof getComputedStyle === "function" ? getComputedStyle(scrollport) : null;
      const composerH = style ? Math.max(0, parseFloat(style.getPropertyValue("--dsh-composer-height")) || 0) : 0;
      const availableH = Math.max(120, hgt - composerH - 20);
      const railH = Math.max(120, Math.min(availableH, contentH));
      const maxScroll = Math.max(0, Math.round(scrollport.scrollHeight - scrollport.clientHeight));
      const frameEl = root.querySelector(".dsx-frame");
      const columnEl = root.querySelector(".dsx-column");
      const viewRect = root.getBoundingClientRect();
      const colRect = columnEl ? columnEl.getBoundingClientRect() : null;
      const railMaxX = colRect ? Math.max(0, Math.round(colRect.left - viewRect.left - RAIL_HIT_WIDTH - RAIL_MIN_GAP)) : 0;
      setState((prev) => prev.following === following && prev.progress === progress && prev.scrollportH === hgt && prev.railH === railH && prev.maxScroll === maxScroll && prev.railMaxX === railMaxX ? prev : { following, progress, scrollportH: hgt, railH, maxScroll, railMaxX });
    };
    const schedule = () => {
      if (raf || disposed) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };
    const stick = () => {
      if (!disposed && followRef.current) scrollport.scrollTop = scrollport.scrollHeight;
    };
    const onScroll = () => {
      measure();
    };
    scrollport.addEventListener("scroll", onScroll, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      stick();
      schedule();
    }) : null;
    if (ro) {
      ro.observe(scrollport);
      const flowEl = root.querySelector(".dsx-flow");
      if (flowEl) ro.observe(flowEl);
      const frameEl = root.querySelector(".dsx-frame");
      if (frameEl) ro.observe(frameEl);
      const columnEl = root.querySelector(".dsx-column");
      if (columnEl) ro.observe(columnEl);
    }
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(() => {
      stick();
      schedule();
    }) : null;
    if (mo) {
      mo.observe(root, { childList: true, subtree: true, characterData: true });
      mo.observe(scrollport, { attributes: true, attributeFilter: ["style"] });
    }
    const onLoad = () => {
      stick();
      schedule();
    };
    root.addEventListener("load", onLoad, true);
    requestAnimationFrame(() => {
      stick();
      schedule();
    });
    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      scrollport.removeEventListener("scroll", onScroll);
      root.removeEventListener("load", onLoad, true);
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
    };
  }, [viewRef, sessionId]);
  const scrollToTop = useCallback((top, smooth) => {
    const sp = scrollportRef.current;
    if (!sp) return;
    const max = Math.max(0, sp.scrollHeight - sp.clientHeight);
    const target = Math.min(max, Math.max(0, Math.round(typeof top === "number" && Number.isFinite(top) ? top : 0)));
    try {
      sp.scrollTo({ top: target, behavior: smooth ? "smooth" : "auto" });
    } catch {
      sp.scrollTop = target;
    }
  }, []);
  const scrollToRatio = useCallback((ratio, smooth) => {
    const sp = scrollportRef.current;
    if (!sp) return;
    const max = Math.max(0, sp.scrollHeight - sp.clientHeight);
    scrollToTop(clampRatio(ratio) * max, smooth);
  }, [scrollToTop]);
  const scrollToBottom = useCallback((smooth) => {
    const sp = scrollportRef.current;
    if (!sp) return;
    followRef.current = true;
    try {
      sp.scrollTo({ top: sp.scrollHeight, behavior: smooth ? "smooth" : "auto" });
    } catch {
      sp.scrollTop = sp.scrollHeight;
    }
    setState((prev) => prev.following ? prev : { ...prev, following: true });
  }, []);
  return {
    following: state.following,
    progress: state.progress,
    scrollportH: state.scrollportH,
    railH: state.railH,
    maxScroll: state.maxScroll,
    railMaxX: state.railMaxX,
    scrollToTop,
    scrollToRatio,
    scrollToBottom
  };
}
function useNowTicking(active) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return void 0;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(timer);
  }, [active]);
  return now;
}
var RunningStatus = memo(function RunningStatus2({ startTime, lang, t }) {
  const now = useNowTicking(true);
  const elapsed = typeof startTime === "number" ? formatDuration(Math.max(0, now - startTime), lang) : "";
  return h2(
    "div",
    {
      className: "dsx-row dsx-running",
      role: "status",
      "aria-live": "polite",
      "data-rail-kind": "running",
      "data-preview-title": t("rail.running"),
      "data-preview-text": `${t("view.running")}\u2026${elapsed ? ` ${t("view.elapsed", { time: elapsed })}` : ""}`
    },
    h2("span", { className: "dsx-spinner" }),
    h2("span", { className: "dsx-running-label" }, `${t("view.running")}\u2026`),
    elapsed ? h2("span", { className: "dsx-running-time" }, t("view.elapsed", { time: elapsed })) : null
  );
});
var PendingBubble = memo(function PendingBubble2({ text, images, t, steering }) {
  if (!text && (!images || images.length === 0)) return null;
  return h2(
    "div",
    {
      className: "dsx-row dsx-row-user",
      "data-rail-kind": "user",
      "data-preview-title": steering ? t("view.steering") : t("rail.user"),
      "data-preview-text": previewSnippet(text || t("rail.user"))
    },
    steering ? h2("div", { className: "dsx-user-meta" }, h2("span", { className: "dsx-steer-dot" }), t("view.steering")) : null,
    h2(
      "div",
      { className: "dsx-user-bubble", "data-pending": "true" },
      text ? h2("div", null, text) : null,
      images && images.length > 0 ? h2("div", { className: "dsx-bubble-images" }, images.map((img, index) => h2("img", { key: index, src: img.previewUrl, alt: img.name || t("view.imageAlt") }))) : null
    )
  );
});
function railAnchorTitle(row, label) {
  if (!row) return label("rail.jump");
  const base = row.title || label("rail.jump");
  return row.turn > 0 ? `${label("rail.turnN", { n: row.turn })} \xB7 ${base}` : base;
}
var RAIL_PREVIEW_DELEGATE = Object.freeze({
  openFile() {
  },
  openExternalLink() {
  }
});
var RAIL_TIP_WIDTH = 340;
function measureRailAnchors(root, scrollport) {
  const flow = root.querySelector(".dsx-flow");
  if (!flow) return EMPTY_ARRAY;
  const spRect = scrollport.getBoundingClientRect();
  const max = Math.max(1, scrollport.scrollHeight - scrollport.clientHeight);
  const st = scrollport.scrollTop;
  const list = [];
  let turn = 0;
  let index = 0;
  for (const el of flow.children) {
    const kind = typeof el.getAttribute === "function" ? el.getAttribute("data-rail-kind") : null;
    if (!kind) continue;
    const major = el.getAttribute("data-rail-major") === "true";
    const isPrompt = kind === "user" && major;
    if (isPrompt) turn += 1;
    const rect = el.getBoundingClientRect();
    const top = Math.max(0, Math.round(rect.top - spRect.top + st));
    const targetTop = Math.max(0, Math.min(max, top - 14));
    list.push({
      key: `${index}:${kind}`,
      kind,
      major,
      isPrompt,
      turn,
      top,
      ratio: Math.round(clampRatio(targetTop / max) * 1e3) / 1e3,
      title: el.getAttribute("data-preview-title") || "",
      text: el.getAttribute("data-preview-text") || "",
      md: el.getAttribute("data-preview-md") || ""
    });
    index += 1;
  }
  return dedupeRailMajors(list);
}
var Rail = memo(function Rail2({ viewRef, sessionId, showRail, progress, railH, maxScroll, t, labels, scrollToTop, scrollToRatio }) {
  const railRef = useRef(null);
  const tipRef = useRef(null);
  const anchorsRef = useRef(EMPTY_ARRAY);
  const [anchors, setAnchors] = useState(EMPTY_ARRAY);
  const [hover, setHover] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [tipH, setTipH] = useState(0);
  const dragRef = useRef(null);
  const keyRatioRef = useRef(null);
  const engagedRef = useRef(showRail === true);
  const [engaged, setEngaged] = useState(showRail === true);
  const maxScrollRef = useRef(maxScroll);
  maxScrollRef.current = maxScroll;
  const progressRef = useRef(progress);
  progressRef.current = progress;
  useEffect(() => {
    if (showRail === true && !engagedRef.current) {
      engagedRef.current = true;
      setEngaged(true);
    }
  }, [showRail]);
  const refreshAnchors = useCallback(() => {
    const root = viewRef.current;
    const scrollport = root && typeof root.closest === "function" ? root.closest("[data-conversation-scroll]") : null;
    if (!root || !scrollport) return;
    const list = measureRailAnchors(root, scrollport);
    if (!sameRailAnchors(anchorsRef.current, list)) {
      anchorsRef.current = list;
      setAnchors(list);
    }
  }, [viewRef]);
  useEffect(() => {
    if (!engaged) return void 0;
    const root = viewRef.current;
    const scrollport = root && typeof root.closest === "function" ? root.closest("[data-conversation-scroll]") : null;
    if (!root || !scrollport) return void 0;
    let disposed = false;
    let timer = 0;
    const schedule = () => {
      if (timer || disposed) return;
      timer = window.setTimeout(() => {
        timer = 0;
        if (!disposed) refreshAnchors();
      }, 60);
    };
    refreshAnchors();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    const flow = root.querySelector(".dsx-flow");
    if (ro && flow) ro.observe(flow);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(schedule) : null;
    if (mo) {
      mo.observe(root, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["data-preview-text", "data-preview-title", "data-preview-md", "data-rail-kind", "data-rail-major"]
      });
    }
    return () => {
      disposed = true;
      if (timer) window.clearTimeout(timer);
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
    };
  }, [engaged, viewRef, sessionId, railH, refreshAnchors]);
  const hoverAt = useCallback((clientY) => {
    const rail = railRef.current;
    if (!rail) return null;
    const rect = rail.getBoundingClientRect();
    if (rect.height <= 0) return null;
    const y = Math.min(rect.height, Math.max(0, clientY - rect.top));
    const raw = y / rect.height;
    const snapped = snapRailRatio(anchorsRef.current, raw, 0.022);
    const ratio = snapped.ratio;
    const max = Math.max(0, maxScrollRef.current || 0);
    const targetTop = snapped.anchor ? Math.max(0, Math.min(max, snapped.anchor.top - 14)) : Math.round(ratio * max);
    return {
      ratio,
      y: Math.round(ratio * rect.height),
      targetTop,
      anchorKey: snapped.anchor ? snapped.anchor.key : null,
      snapped: snapped.anchor !== null,
      clientY: Math.round(clientY),
      railRight: rect.right
    };
  }, []);
  const applyHover = useCallback((next) => {
    setHover((prev) => {
      if (next === null) return prev === null ? prev : null;
      if (prev && prev.ratio === next.ratio && prev.targetTop === next.targetTop && prev.y === next.y && prev.clientY === next.clientY && prev.anchorKey === next.anchorKey && prev.railRight === next.railRight) return prev;
      return next;
    });
  }, []);
  const showRatio = useCallback((ratio, clientY) => {
    const rail = railRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    if (rect.height <= 0) return;
    const next = hoverAt(clientY ?? rect.top + clampRatio(ratio) * rect.height);
    if (next) applyHover(next);
  }, [hoverAt, applyHover]);
  const onPointerDown = useCallback((event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = { startY: event.clientY, moved: false, pointerId: event.pointerId };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    event.preventDefault();
    setDragging(true);
    const next = hoverAt(event.clientY);
    if (next) applyHover(next);
  }, [hoverAt, applyHover]);
  const onPointerMove = useCallback((event) => {
    const next = hoverAt(event.clientY);
    if (!next) return;
    const drag = dragRef.current;
    if (drag) {
      if (!drag.moved && Math.abs(event.clientY - drag.startY) > 4) drag.moved = true;
      if (drag.moved) scrollToTop(next.targetTop, false);
    }
    applyHover(next);
  }, [hoverAt, applyHover, scrollToTop]);
  const onPointerUp = useCallback((event) => {
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
    }
    if (!drag) return;
    const next = hoverAt(event.clientY);
    if (next) {
      applyHover(next);
      if (!drag.moved) scrollToTop(next.targetTop, true);
    }
  }, [hoverAt, applyHover, scrollToTop]);
  const onPointerCancel = useCallback(() => {
    dragRef.current = null;
    setDragging(false);
  }, []);
  const onPointerLeave = useCallback(() => {
    if (dragRef.current) return;
    applyHover(null);
  }, [applyHover]);
  const jumpToRatio = useCallback((ratio, smooth) => {
    const r = clampRatio(ratio);
    scrollToRatio(r, smooth);
    showRatio(r);
  }, [scrollToRatio, showRatio]);
  const onPointerEnter = useCallback((event) => {
    if (!engagedRef.current) {
      engagedRef.current = true;
      setEngaged(true);
      refreshAnchors();
    }
    const next = hoverAt(event.clientY);
    if (next) applyHover(next);
  }, [refreshAnchors, hoverAt, applyHover]);
  const onFocus = useCallback((event) => {
    keyRatioRef.current = progressRef.current;
    if (dragRef.current) return;
    if (!engagedRef.current) {
      engagedRef.current = true;
      setEngaged(true);
      refreshAnchors();
    }
    showRatio(progressRef.current);
  }, [refreshAnchors, showRatio]);
  const onBlur = useCallback(() => {
    keyRatioRef.current = null;
    if (!dragRef.current) applyHover(null);
  }, [applyHover]);
  const onKeyDown = useCallback((event) => {
    const key = event.key;
    if (key === "Escape") {
      keyRatioRef.current = progressRef.current;
      applyHover(null);
      return;
    }
    const base = keyRatioRef.current ?? progressRef.current;
    let next = null;
    if (key === "ArrowUp" || key === "ArrowLeft") next = base - 0.05;
    else if (key === "ArrowDown" || key === "ArrowRight") next = base + 0.05;
    else if (key === "PageUp") next = base - 0.2;
    else if (key === "PageDown") next = base + 0.2;
    else if (key === "Home") next = 0;
    else if (key === "End") next = 1;
    if (next === null) return;
    event.preventDefault();
    const clamped = clampRatio(next);
    keyRatioRef.current = clamped;
    jumpToRatio(clamped, true);
  }, [jumpToRatio, applyHover]);
  const majors = useMemo(() => anchors.filter((anchor) => anchor.major), [anchors]);
  const valuePct = formatRailPercent(progress);
  const currentAnchor = pickRailPreview(anchors, clampRatio(progress) * Math.max(0, maxScroll) + 28);
  const valueText = currentAnchor ? `${valuePct} \xB7 ${railAnchorTitle(currentAnchor, t)}` : valuePct;
  const hoverRow = hover ? hover.anchorKey && anchors.find((anchor) => anchor.key === hover.anchorKey) || pickRailPreview(anchors, hover.ratio * Math.max(0, maxScroll) + 28) : null;
  const card = hover ? pickRailCard(anchors, hoverRow) : null;
  const cardTitle = card ? card.prompt || t("rail.jump") : t("rail.jump");
  const cardLead = card ? card.lead || "" : "";
  const cardMarkdown = card ? card.markdown || "" : "";
  const cardPct = hover ? formatRailPercent(hover.ratio) : "";
  const showLead = cardLead !== "" && cardLead !== cardTitle;
  useLayoutEffect(() => {
    if (!hover) return;
    const el = tipRef.current;
    const measured = el ? Math.ceil(el.getBoundingClientRect().height) : 0;
    if (measured > 0 && measured !== tipH) setTipH(measured);
  });
  const portalHost = viewRef.current || (typeof document !== "undefined" ? document.body : null);
  const tip = hover && portalHost ? (0, import_react_dom.createPortal)(
    h2(
      "div",
      {
        ref: tipRef,
        className: "dsx-rail-tip",
        role: "tooltip",
        style: { left: `${tipLeftOf(hover)}px`, top: `${tipTopOf(hover, tipH)}px` }
      },
      h2(
        "div",
        { className: "dsx-rail-tip-head" },
        h2("span", { className: "dsx-rail-tip-title" }, cardTitle),
        h2(
          "span",
          { className: "dsx-rail-tip-tools" },
          h2("span", { className: "dsx-rail-tip-pct" }, cardPct),
          h2("span", { className: "dsx-rail-tip-mark" }, h2(Icon, { name: "bookmark", size: 14 }))
        )
      ),
      cardMarkdown ? h2(
        React2.Fragment,
        null,
        showLead ? h2("div", { className: "dsx-rail-tip-lead" }, cardLead) : null,
        h2(
          "div",
          { className: "dsx-rail-tip-doc" },
          h2(
            "div",
            { className: "dsx-rail-tip-doc-inner dsx-md" },
            h2(
              import_dsh_client_ui_primitives.MarkdownDelegateProvider,
              { delegate: RAIL_PREVIEW_DELEGATE },
              h2(import_dsh_client_ui_primitives.MarkdownText, { text: cardMarkdown, labels })
            )
          )
        )
      ) : showLead ? h2("div", { className: "dsx-rail-tip-text" }, cardLead) : null
    ),
    portalHost
  ) : null;
  return h2(
    React2.Fragment,
    null,
    h2(
      "div",
      {
        className: "dsx-rail",
        "data-hover": hover ? "true" : void 0,
        "data-dragging": dragging ? "true" : void 0
      },
      h2(
        "div",
        {
          className: "dsx-rail-inner",
          ref: railRef,
          role: "slider",
          tabIndex: 0,
          "aria-label": t("rail.aria"),
          "aria-orientation": "vertical",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Math.round(clampRatio(progress) * 100),
          "aria-valuetext": valueText,
          onPointerEnter,
          onPointerDown,
          onPointerMove,
          onPointerUp,
          onPointerCancel,
          onLostPointerCapture: onPointerCancel,
          onPointerLeave,
          onFocus,
          onBlur,
          onKeyDown
        },
        hover ? h2("div", { className: "dsx-rail-glow", style: { top: `${hover.y}px` } }) : null,
        majors.map((anchor) => h2("div", {
          key: `major:${anchor.key}`,
          className: "dsx-rail-major",
          "data-active": hover && hover.anchorKey === anchor.key ? "true" : void 0,
          style: { top: `${(clampRatio(anchor.ratio) * 100).toFixed(2)}%` }
        })),
        hover ? h2("div", { className: "dsx-rail-hover-tick", style: { top: `${hover.y}px` } }) : null,
        h2("div", { className: "dsx-rail-marker" })
      )
    ),
    tip
  );
});
function tipLeftOf(hover) {
  const width = typeof window !== "undefined" ? window.innerWidth : 1280;
  return Math.max(8, Math.min(Math.max(8, width - RAIL_TIP_WIDTH - 12), (hover.railRight || 0) + 12));
}
function tipTopOf(hover, tipHeight) {
  const height = typeof window !== "undefined" ? window.innerHeight : 800;
  const cardH = tipHeight > 0 ? tipHeight : 128;
  const centered = (hover.clientY || 0) - cardH / 2;
  return Math.round(Math.max(8, Math.min(Math.max(8, height - cardH - 10), centered)));
}
var EMPTY_CHAT = {
  order: [],
  nodes: null,
  locations: null,
  navigation: null,
  timeline: { turnOrder: [], turns: /* @__PURE__ */ new Map() },
  legacy: null
};
var EMPTY_CONVERSATION = { views: { grouped: () => void 0 }, inheritedHistoryFolded: false };
function useFallbackSelector(snapshot) {
  return (selector) => selector(snapshot);
}
function createCodexView() {
  return function CodexView(props) {
    const {
      sessionId,
      useSession,
      useConversation,
      useChat,
      useProjection,
      prefs: prefsStore,
      loadImage,
      loadOlder,
      getLang
    } = props;
    const useChatHook = typeof useChat === "function" ? useChat : useFallbackSelector(EMPTY_CHAT);
    const useConversationHook = typeof useConversation === "function" ? useConversation : useFallbackSelector(EMPTY_CONVERSATION);
    const useProjectionHook = typeof useProjection === "function" ? useProjection : () => void 0;
    const useSessionHook = typeof useSession === "function" ? useSession : useFallbackSelector({});
    const prefsSnap = useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot);
    const codexPrefs = prefsSnap.codex;
    const lang = normalizeLang(typeof getLang === "function" ? getLang() : detectLang());
    const t = useMemo(() => makeT(lang), [lang]);
    const labels = useMemo(() => makeMarkdownLabels(lang), [lang]);
    const order = useChatHook((s) => s.order);
    const nodesStore = useChatHook((s) => s.nodes);
    const timeline = useChatHook((s) => s.timeline);
    const groupedView = useConversationHook((s) => s.views.grouped("chat"));
    const groupedEntries = useConversationHook((s) => s.views.grouped("chat")?.entries);
    const inheritedFolded = useConversationHook((s) => s.inheritedHistoryFolded === true);
    const running = useSessionHook((s) => s.running);
    const openState = useSessionHook((s) => s.openState);
    const openError = useSessionHook((s) => s.openError);
    const hasMore = useSessionHook((s) => s.hasMore);
    const historyWasPartial = useSessionHook((s) => s.historyWasPartial);
    const loadingOlder = useSessionHook((s) => s.loadingOlder);
    const pendingSubmissions = useSessionHook((s) => s.pendingSubmissions);
    const inbox = useProjectionHook("inbox");
    const [collapsedTurns, setCollapsedTurns] = useState(() => /* @__PURE__ */ new Set());
    const viewRef = useRef(null);
    const scroll = useCodexScroll(viewRef, sessionId);
    const entries = useMemo(() => {
      if (Array.isArray(groupedEntries)) return groupedEntries;
      return (Array.isArray(order) ? order : []).map((key) => ({ kind: "node", key }));
    }, [groupedEntries, order]);
    const onToggleTurn = useCallback((turn) => {
      setCollapsedTurns((prev) => {
        const next = new Set(prev);
        if (next.has(turn)) next.delete(turn);
        else next.add(turn);
        return next;
      });
    }, []);
    const openFile = useCallback((path, options) => {
      if (typeof props.openFile === "function") props.openFile(path, options);
    }, [props.openFile]);
    const fileMentions = useMemo(() => ({
      resolve(value) {
        if (!looksLikeFilePath(value)) return void 0;
        return { open: () => openFile(value), label: value, title: value };
      }
    }), [openFile]);
    const delegate = useMemo(() => ({
      openFile: (path, options) => openFile(path, options),
      openExternalLink: (url) => {
        if (typeof props.openExternalLink === "function") props.openExternalLink(url);
      }
    }), [openFile, props.openExternalLink]);
    const pendingInputs = useMemo(() => {
      const list = [];
      const submissions = Array.isArray(pendingSubmissions) ? pendingSubmissions : [];
      const seen = /* @__PURE__ */ new Set();
      for (const item of submissions) {
        if (!item || item.placement === "queued") continue;
        if (item.requestId) seen.add(item.requestId);
        const images = Array.isArray(item.attachments) ? item.attachments.filter((a) => a && a.type === "image" && a.value && a.value.previewUrl).map((a) => a.value) : [];
        list.push({ key: `sub:${item.requestId || list.length}`, text: typeof item.text === "string" ? item.text.trim() : "", images, steering: item.placement === "steering" });
      }
      const steering = inbox && Array.isArray(inbox["next-step"]) ? inbox["next-step"] : [];
      for (const item of steering) {
        const source = item && item.source;
        if (!source || source.kind !== "user") continue;
        const rpcId = typeof source.rpcId === "string" ? source.rpcId : "";
        if (rpcId && seen.has(rpcId)) continue;
        const text = contentText(item.content);
        if (!text) continue;
        list.push({ key: `steer:${item.id || list.length}`, text, images: [], steering: true });
      }
      return list;
    }, [pendingSubmissions, inbox]);
    const runningStartTime = useMemo(() => {
      if (!running || !timeline || !timeline.turns || typeof timeline.turns.values !== "function") return void 0;
      let start;
      for (const turn of timeline.turns.values()) {
        if (turn && turn.status === "open" && turn.start && typeof turn.start.time === "number") {
          if (start === void 0 || turn.turn > start.turn) start = { turn: turn.turn, time: turn.start.time };
        }
      }
      return start ? start.time : void 0;
    }, [running, timeline]);
    const rows = [];
    for (const entry of entries) {
      if (!entry) continue;
      if (entry.kind === "group") {
        rows.push(h2(GroupRow, {
          key: `g:${entry.key}`,
          groupKey: entry.key,
          groupedView,
          nodesStore,
          lang,
          t,
          prefs: codexPrefs,
          collapsedTurns,
          fileMentions,
          openFile,
          loadImage,
          copyText: copyToClipboard
        }));
      } else if (entry.kind === "node") {
        rows.push(h2(NodeRow, {
          key: `n:${entry.key}:${entry.groupPart || ""}`,
          nodeKey: entry.key,
          groupPart: entry.groupPart,
          nodesStore,
          lang,
          t,
          prefs: codexPrefs,
          labels,
          collapsedTurns,
          onToggleTurn,
          fileMentions,
          loadImage
        }));
      }
    }
    const showOlder = !inheritedFolded && (hasMore === true || historyWasPartial === true) && openState !== "loading";
    const loading = openState === "loading";
    const hasPending = pendingInputs.length > 0;
    const empty = !loading && rows.length === 0 && !hasPending && !running && pendingInputs.length === 0;
    const style = {};
    if (scroll.scrollportH > 0) style["--dsx-scrollport-h"] = `${scroll.scrollportH}px`;
    if (scroll.railH > 0) style["--dsx-rail-h"] = `${scroll.railH}px`;
    style["--dsx-rail-progress"] = String(Math.min(1, Math.max(0, scroll.progress || 0)));
    const railX = Math.max(0, Math.min(scroll.railMaxX, codexPrefs.railOffset));
    style["--dsx-rail-x"] = `${railX}px`;
    return h2(
      "div",
      {
        className: "dsx-view",
        ref: viewRef,
        "data-dsx-view": "codex",
        "data-rail": codexPrefs.showRail ? "on" : "off",
        "data-font": codexPrefs.fontFamily,
        "data-bubble": codexPrefs.userBubble,
        style
      },
      h2(Rail, {
        viewRef,
        sessionId,
        showRail: codexPrefs.showRail,
        progress: scroll.progress,
        railH: scroll.railH,
        maxScroll: scroll.maxScroll,
        t,
        labels,
        scrollToTop: scroll.scrollToTop,
        scrollToRatio: scroll.scrollToRatio
      }),
      h2(
        "div",
        { className: "dsx-frame" },
        h2(
          "div",
          { className: "dsx-column" },
          showOlder ? h2(
            "div",
            { className: "dsx-older" },
            h2(
              "button",
              { type: "button", disabled: loadingOlder === true, onClick: () => {
                if (typeof loadOlder === "function") loadOlder();
              } },
              loadingOlder ? t("view.loadingOlder") : t("view.loadOlder")
            )
          ) : null,
          loading ? h2("div", { className: "dsx-placeholder" }, t("view.loadingHistory")) : null,
          openState === "error" && openError ? h2(ErrorCard, { node: { data: { message: t("view.loadError", { message: openError.message || openError.code || "error" }) } }, t }) : null,
          h2(
            import_dsh_client_ui_primitives.MarkdownDelegateProvider,
            delegate,
            h2(
              "div",
              { className: "dsx-flow" },
              rows,
              pendingInputs.map((item) => h2(PendingBubble, { key: item.key, text: item.text, images: item.images, t, steering: item.steering })),
              running ? h2(RunningStatus, { key: "running", startTime: runningStartTime, lang, t }) : null
            )
          ),
          empty ? h2("div", { className: "dsx-placeholder" }, t("view.empty")) : null,
          !scroll.following && rows.length > 0 ? h2(
            "div",
            { className: "dsx-to-bottom-wrap" },
            h2(
              "button",
              {
                type: "button",
                className: "dsx-to-bottom",
                "aria-label": t("view.toBottom"),
                title: t("view.toBottom"),
                onClick: () => scroll.scrollToBottom(true)
              },
              h2(Icon, { name: "arrowDown", size: 16 })
            )
          ) : null
        )
      )
    );
  };
}

// src/client/switch.js
var React3 = __toESM(require("react"), 1);
var h3 = React3.createElement;
var CHAT_PLUGIN = "@deepseek-ai/dsh-client-ui-chat";
var OWN_PLUGIN = "dsh-codex-output";
var CHAT_LABELS = /* @__PURE__ */ new Set(["\u5BF9\u8BDD", "Chat", "\u30C1\u30E3\u30C3\u30C8", "\uB300\uD654", "\u0414\u0438\u0430\u043B\u043E\u0433", "Sohbet", "Chatte", "Conversaci\xF3n", "\u06AF\u0641\u062A\u06AF\u0648"]);
function detectActiveView() {
  if (typeof document === "undefined") return "unknown";
  const items = document.querySelectorAll('[data-slot="conversation.view"] > [data-slot-item]');
  for (const el of items) {
    const plugin = el.getAttribute("data-plugin") || "";
    const child = el.firstElementChild;
    if (!child) continue;
    let visible = true;
    try {
      visible = child.getClientRects().length > 0;
    } catch {
      visible = true;
    }
    if (!visible) continue;
    if (plugin === CHAT_PLUGIN) return "chat";
    if (plugin === OWN_PLUGIN) return "codex";
    return "other";
  }
  return "unknown";
}
function findTabButtons() {
  return [...document.querySelectorAll('[data-conversation-tabs] button[role="tab"]')];
}
function clickMenuItemByText(pattern) {
  const row = document.querySelector("[data-conversation-tabs]");
  const more = row && row.parentElement ? row.parentElement.querySelector('button[aria-haspopup="menu"]') : null;
  if (!more) return false;
  more.click();
  window.setTimeout(() => {
    const items = [...document.querySelectorAll('[role="menu"] button, [role="menu"] [role="menuitem"], [role="menu"] [role="menuitemradio"], [role="menu"] [role="menuitemcheckbox"], [role="menuitem"]')];
    const item = items.find((el) => pattern.test(el.textContent || "") || pattern.test(el.getAttribute("aria-label") || ""));
    if (item) item.click();
    else {
      try {
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      } catch {
      }
    }
  }, 60);
  return true;
}
function selectConversationView(target) {
  if (typeof document === "undefined") return false;
  const tabs = findTabButtons();
  if (tabs.length === 0) return false;
  const labelOf = (b) => (b.textContent || "").trim();
  if (target === "chat") {
    const chat = tabs.find((b) => CHAT_LABELS.has(labelOf(b))) || tabs.find((b) => !/^codex$/i.test(labelOf(b)));
    if (!chat) return false;
    if (chat.getAttribute("aria-selected") === "true") return true;
    chat.click();
    return true;
  }
  if (target === "codex") {
    const btn = tabs.find((b) => /^codex$/i.test(labelOf(b)));
    if (btn) {
      if (btn.getAttribute("aria-selected") === "true") return true;
      btn.click();
      return true;
    }
    return clickMenuItemByText(/^codex$/i);
  }
  return false;
}
function savedViewOf(sessionId) {
  try {
    const raw = window.localStorage.getItem(`dsh.conversation.${sessionId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.view === "string" && parsed.view !== "" ? parsed.view : null;
  } catch {
    return null;
  }
}
var autoDone = /* @__PURE__ */ new Set();
function tryDefaultCodex(sessionId) {
  if (!sessionId || autoDone.has(sessionId)) return;
  if (savedViewOf(sessionId) !== null) {
    autoDone.add(sessionId);
    return;
  }
  if (detectActiveView() !== "chat") return;
  if (selectConversationView("codex")) autoDone.add(sessionId);
}
function createHeaderSwitch({ prefsStore, getLang }) {
  return function HeaderSwitch(props) {
    const sessionId = props && props.sessionId;
    const prefsSnap = React3.useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot);
    const [active, setActive] = React3.useState(() => detectActiveView());
    React3.useEffect(() => {
      const tick = () => {
        const next = detectActiveView();
        setActive((prev) => prev === next ? prev : next);
        if (prefsSnap.defaultMode === "codex" && next === "chat") tryDefaultCodex(sessionId);
      };
      tick();
      const timer = window.setInterval(tick, 350);
      return () => window.clearInterval(timer);
    }, [sessionId, prefsSnap.defaultMode]);
    if (!prefsSnap.showSwitch) return null;
    const t = makeT(typeof getLang === "function" ? getLang() : detectLang());
    const choose = (target) => {
      selectConversationView(target);
      setActive(target);
    };
    return h3(
      "div",
      { className: "dsx-switch", role: "group", "aria-label": t("switch.aria"), title: t("switch.title") },
      h3(
        "button",
        {
          type: "button",
          className: "dsx-switch-btn",
          "aria-pressed": active === "chat",
          title: t("switch.originalHint"),
          onClick: () => choose("chat")
        },
        t("common.original")
      ),
      h3(
        "button",
        {
          type: "button",
          className: "dsx-switch-btn",
          "aria-pressed": active === "codex",
          title: t("switch.codexHint"),
          onClick: () => choose("codex")
        },
        t("common.codex")
      )
    );
  };
}

// src/client/settings.js
var React4 = __toESM(require("react"), 1);
var h4 = React4.createElement;
var { useMemo: useMemo2, useState: useState3, useSyncExternalStore: useSyncExternalStore3 } = React4;
function Seg({ value, options, onChange, ariaLabel }) {
  return h4(
    "div",
    { className: "dsx-seg", role: "group", "aria-label": ariaLabel },
    options.map((opt) => h4(
      "button",
      {
        key: String(opt.value),
        type: "button",
        className: "dsx-seg-btn",
        "aria-pressed": value === opt.value,
        onClick: () => {
          if (value !== opt.value) onChange(opt.value);
        }
      },
      opt.label
    ))
  );
}
function Toggle({ checked, onChange, label }) {
  return h4("button", {
    type: "button",
    className: "dsx-toggle",
    role: "switch",
    "aria-checked": checked === true,
    "aria-label": label,
    onClick: () => onChange(!checked)
  });
}
function Range({ value, min, max, step, onChange, format }) {
  return h4(
    "div",
    { className: "dsx-range" },
    h4("input", {
      type: "range",
      min,
      max,
      step,
      value,
      "aria-valuetext": format(value),
      onChange: (event) => {
        const next = Number(event.target.value);
        if (Number.isFinite(next)) onChange(next);
      }
    }),
    h4("span", { className: "dsx-range-val" }, format(value))
  );
}
function Field({ label, hint, children }) {
  return h4(
    "div",
    { className: "dsx-field" },
    h4(
      "div",
      { className: "dsx-field-text" },
      h4("div", { className: "dsx-field-label" }, label),
      hint ? h4("div", { className: "dsx-field-hint" }, hint) : null
    ),
    h4("div", { className: "dsx-field-ctl" }, children)
  );
}
function Card({ title, desc, children }) {
  return h4(
    "section",
    { className: "dsx-card" },
    h4(
      "div",
      { className: "dsx-card-head" },
      h4("h3", { className: "dsx-card-title" }, title),
      desc ? h4("p", { className: "dsx-card-desc" }, desc) : null
    ),
    children
  );
}
var PREVIEW_FONTS = {
  theme: void 0,
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  serif: 'Georgia, "Times New Roman", "Songti SC", "Noto Serif CJK SC", serif',
  mono: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace'
};
function Preview({ prefs, t }) {
  const c = prefs.codex;
  return h4(
    "div",
    { className: "dsx-preview", "aria-label": t("set.preview"), style: { fontFamily: PREVIEW_FONTS[c.fontFamily] } },
    h4("div", { className: "dsx-pv-bubble", "data-bubble": c.userBubble }, h4("span", null, t("set.previewBubble"))),
    c.showTurnMeta !== false ? h4("div", { className: "dsx-pv-meta" }, h4(Icon, { name: "chevronDown", size: 12 }), h4("span", null, t("set.previewTurn"))) : null,
    h4(
      "div",
      { className: "dsx-pv-step" },
      h4(Icon, { name: "terminal", size: 14 }),
      h4("span", null, c.summaryStyle === "compact" ? t("set.previewStepCompact") : t("set.previewStep"))
    ),
    h4("div", { className: "dsx-pv-text" }, t("set.previewBody"))
  );
}
function createSettingsSection({ prefsStore, getLang, version }) {
  return function OutputSettingsSection() {
    const prefs = useSyncExternalStore3(prefsStore.subscribe, prefsStore.getSnapshot);
    const lang = normalizeLang(typeof getLang === "function" ? getLang() : detectLang());
    const t = useMemo2(() => makeT(lang), [lang]);
    const [saved, setSaved] = useState3(false);
    const [resetDone, setResetDone] = useState3(false);
    const updateCodex = (patch) => {
      prefsStore.update({ codex: patch });
      flash();
    };
    const updateOriginal = (patch) => {
      prefsStore.update({ original: patch });
      flash();
    };
    const updateTop = (patch) => {
      prefsStore.update(patch);
      flash();
    };
    let flashTimer = null;
    const flash = () => {
      setSaved(true);
      if (flashTimer) window.clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => {
        setSaved(false);
        setResetDone(false);
      }, 1800);
    };
    const reset = () => {
      prefsStore.reset();
      setSaved(false);
      setResetDone(true);
    };
    const c = prefs.codex;
    const o = prefs.original;
    const fontOptions = [
      { value: "theme", label: t("set.fontFamily.theme") },
      { value: "sans", label: t("set.fontFamily.sans") },
      { value: "serif", label: t("set.fontFamily.serif") },
      { value: "mono", label: t("set.fontFamily.mono") }
    ];
    return h4(
      "div",
      { className: "dsx-set" },
      h4(
        "div",
        { className: "dsx-set-head" },
        h4(
          "div",
          null,
          h4("h2", { className: "dsx-set-title" }, t("set.title")),
          h4("p", { className: "dsx-set-sub" }, t("set.subtitle"))
        ),
        h4("span", { className: "dsx-set-badge" }, `dsh-codex-output \xB7 v${version}`)
      ),
      // 预览
      h4(
        "div",
        { style: { marginTop: "14px" } },
        h4("div", { className: "dsx-card-desc", style: { marginBottom: "6px" } }, t("set.preview")),
        h4(Preview, { prefs, t })
      ),
      // 默认样式
      h4(
        Card,
        { title: t("set.modeGroup") },
        h4(
          Field,
          { label: t("set.defaultMode"), hint: t("set.defaultModeHint") },
          h4(Seg, {
            value: prefs.defaultMode,
            ariaLabel: t("set.defaultMode"),
            options: [
              { value: "original", label: t("common.original") },
              { value: "codex", label: t("common.codex") }
            ],
            onChange: (value) => updateTop({ defaultMode: value })
          })
        ),
        h4(
          Field,
          { label: t("set.showSwitch"), hint: t("set.showSwitchHint") },
          h4(Toggle, { checked: prefs.showSwitch, label: t("set.showSwitch"), onChange: (value) => updateTop({ showSwitch: value }) })
        )
      ),
      // Codex 样式
      h4(
        Card,
        { title: t("set.codexGroup"), desc: t("set.codexIntro") },
        h4(
          Field,
          { label: t("set.fontFamily") },
          h4(Seg, { value: c.fontFamily, ariaLabel: t("set.fontFamily"), options: fontOptions, onChange: (value) => updateCodex({ fontFamily: value }) })
        ),
        h4(
          Field,
          { label: t("set.fontSize") },
          h4(Range, { value: c.fontSize, min: 13, max: 19, step: 0.5, format: (v) => `${v}px`, onChange: (value) => updateCodex({ fontSize: value }) })
        ),
        h4(
          Field,
          { label: t("set.lineHeight") },
          h4(Range, { value: c.lineHeight, min: 1.45, max: 2.05, step: 0.05, format: (v) => Number(v).toFixed(2), onChange: (value) => updateCodex({ lineHeight: value }) })
        ),
        h4(
          Field,
          { label: t("set.contentWidth") },
          h4(Range, { value: c.contentWidth, min: 600, max: 1040, step: 10, format: (v) => `${v}px`, onChange: (value) => updateCodex({ contentWidth: value }) })
        ),
        h4(
          Field,
          { label: t("set.userBubble") },
          h4(Seg, {
            value: c.userBubble,
            ariaLabel: t("set.userBubble"),
            options: [
              { value: "blue", label: t("set.userBubble.blue") },
              { value: "neutral", label: t("set.userBubble.neutral") }
            ],
            onChange: (value) => updateCodex({ userBubble: value })
          })
        ),
        h4(
          Field,
          { label: t("set.showRail"), hint: t("set.showRailHint") },
          h4(Toggle, { checked: c.showRail, label: t("set.showRail"), onChange: (value) => updateCodex({ showRail: value }) })
        ),
        h4(
          Field,
          { label: t("set.railOffset"), hint: t("set.railOffsetHint") },
          h4(Range, { value: c.railOffset, min: 0, max: 240, step: 4, format: (v) => `${v}px`, onChange: (value) => updateCodex({ railOffset: value }) })
        ),
        h4(
          Field,
          { label: t("set.showTurnMeta"), hint: t("set.showTurnMetaHint") },
          h4(Toggle, { checked: c.showTurnMeta, label: t("set.showTurnMeta"), onChange: (value) => updateCodex({ showTurnMeta: value }) })
        ),
        h4(
          Field,
          { label: t("set.defaultExpandGroups"), hint: t("set.defaultExpandGroupsHint") },
          h4(Toggle, { checked: c.defaultExpandGroups, label: t("set.defaultExpandGroups"), onChange: (value) => updateCodex({ defaultExpandGroups: value }) })
        ),
        h4(
          Field,
          { label: t("set.reasoning") },
          h4(Seg, {
            value: c.reasoning,
            ariaLabel: t("set.reasoning"),
            options: [
              { value: "hidden", label: t("set.reasoning.hidden") },
              { value: "collapsed", label: t("set.reasoning.collapsed") },
              { value: "expanded", label: t("set.reasoning.expanded") }
            ],
            onChange: (value) => updateCodex({ reasoning: value })
          })
        ),
        h4(
          Field,
          { label: t("set.summaryStyle") },
          h4(Seg, {
            value: c.summaryStyle,
            ariaLabel: t("set.summaryStyle"),
            options: [
              { value: "counts", label: t("set.summaryStyle.counts") },
              { value: "compact", label: t("set.summaryStyle.compact") }
            ],
            onChange: (value) => updateCodex({ summaryStyle: value })
          })
        ),
        h4(
          Field,
          { label: t("set.streamMode") },
          h4(Seg, {
            value: c.streamMode,
            ariaLabel: t("set.streamMode"),
            options: [
              { value: "instant", label: t("set.streamMode.instant") },
              { value: "smooth", label: t("set.streamMode.smooth") },
              { value: "typewriter", label: t("set.streamMode.typewriter") }
            ],
            onChange: (value) => updateCodex({ streamMode: value })
          })
        ),
        h4(
          Field,
          { label: t("set.typewriterCps"), hint: t("set.typewriterCpsHint") },
          h4(Range, { value: c.typewriterCps, min: 15, max: 240, step: 5, format: (v) => `${v}/s`, onChange: (value) => updateCodex({ typewriterCps: value }) })
        ),
        h4(
          Field,
          { label: t("set.showCopy"), hint: t("set.showCopyHint") },
          h4(Toggle, { checked: c.showCopy, label: t("set.showCopy"), onChange: (value) => updateCodex({ showCopy: value }) })
        )
      ),
      // 原版样式
      h4(
        Card,
        { title: t("set.originalGroup"), desc: t("set.originalIntro") },
        h4(
          Field,
          { label: t("set.origFontSize") },
          h4(Range, { value: o.fontSize, min: 85, max: 125, step: 1, format: (v) => `${v}%`, onChange: (value) => updateOriginal({ fontSize: value }) })
        ),
        h4(
          Field,
          { label: t("set.origContentWidth") },
          h4(Range, {
            value: o.contentWidth === 0 ? 880 : o.contentWidth,
            min: 560,
            max: 1200,
            step: 20,
            format: (v) => `${v}px`,
            onChange: (value) => updateOriginal({ contentWidth: value })
          }),
          h4("button", {
            type: "button",
            className: "dsx-seg-btn",
            "aria-pressed": o.contentWidth === 0,
            onClick: () => updateOriginal({ contentWidth: 0 })
          }, t("set.origContentWidth.follow"))
        ),
        h4(
          Field,
          { label: t("set.origDensity") },
          h4(Seg, {
            value: o.density,
            ariaLabel: t("set.origDensity"),
            options: [
              { value: "native", label: t("set.origDensity.native") },
              { value: "compact", label: t("set.origDensity.compact") },
              { value: "relaxed", label: t("set.origDensity.relaxed") }
            ],
            onChange: (value) => updateOriginal({ density: value })
          })
        ),
        h4(
          Field,
          { label: t("set.origUserBubble") },
          h4(Seg, {
            value: o.userBubble,
            ariaLabel: t("set.origUserBubble"),
            options: [
              { value: "native", label: t("set.origUserBubble.native") },
              { value: "blue", label: t("set.origUserBubble.blue") }
            ],
            onChange: (value) => updateOriginal({ userBubble: value })
          })
        ),
        h4(
          Field,
          { label: t("set.origDimProcess"), hint: t("set.origDimProcessHint") },
          h4(Toggle, { checked: o.dimProcess, label: t("set.origDimProcess"), onChange: (value) => updateOriginal({ dimProcess: value }) })
        )
      ),
      // 关于
      h4(
        Card,
        { title: t("set.aboutGroup"), desc: t("set.aboutText") },
        h4(Field, { label: t("common.version") }, h4("span", { className: "dsx-set-note" }, version))
      ),
      h4(
        "div",
        { className: "dsx-set-foot" },
        h4("button", { type: "button", className: "dsx-btn", onClick: reset }, t("common.reset")),
        saved ? h4("span", { className: "dsx-saved" }, t("common.saved")) : null,
        resetDone ? h4("span", { className: "dsx-saved" }, t("common.resetDone")) : null,
        h4("span", { className: "dsx-set-note" }, t("set.resetHint"))
      )
    );
  };
}

// src/client/index.js
var name = "dsh-codex-output";
var inject = ["slots", "locale"];
var NS = "codex-output";
var PLUGIN_VERSION = "0.2.1";
var LOCALE_DICTS = {
  zh: {
    "view.tab": "Codex",
    "settings.nav": "Codex \u8F93\u51FA"
  },
  en: {
    "view.tab": "Codex",
    "settings.nav": "Codex Output"
  }
};
function applyPrefsToDocument(prefs, doc) {
  const target = doc ?? (typeof document !== "undefined" ? document : void 0);
  const html = target && target.documentElement;
  if (!html) return;
  const s = html.style;
  const c = prefs.codex;
  const o = prefs.original;
  s.setProperty("--dsx-codex-font-size", `${c.fontSize}px`);
  s.setProperty("--dsx-codex-line-height", String(c.lineHeight));
  s.setProperty("--dsx-codex-width", `${c.contentWidth}px`);
  const origPx = Math.round(14 * (o.fontSize / 100) * 10) / 10;
  if (o.fontSize !== 100) {
    html.setAttribute("data-dsx-orig-font", "on");
    s.setProperty("--dsx-orig-font-size", `${origPx}px`);
  } else {
    html.removeAttribute("data-dsx-orig-font");
    s.removeProperty("--dsx-orig-font-size");
  }
  if (o.contentWidth >= 560) {
    html.setAttribute("data-dsx-orig-width", "on");
    s.setProperty("--dsx-orig-width", `${o.contentWidth}px`);
  } else {
    html.removeAttribute("data-dsx-orig-width");
    s.removeProperty("--dsx-orig-width");
  }
  html.setAttribute("data-dsx-orig-density", o.density);
  html.setAttribute("data-dsx-orig-bubble", o.userBubble);
  if (o.dimProcess) html.setAttribute("data-dsx-orig-dim", "1");
  else html.removeAttribute("data-dsx-orig-dim");
}
function clearPrefsFromDocument(doc) {
  const target = doc ?? (typeof document !== "undefined" ? document : void 0);
  const html = target && target.documentElement;
  if (!html) return;
  const s = html.style;
  for (const name2 of ["--dsx-codex-font-size", "--dsx-codex-line-height", "--dsx-codex-width", "--dsx-orig-font-size", "--dsx-orig-width"]) {
    s.removeProperty(name2);
  }
  for (const attr of ["data-dsx-orig-font", "data-dsx-orig-width", "data-dsx-orig-density", "data-dsx-orig-bubble", "data-dsx-orig-dim"]) {
    html.removeAttribute(attr);
  }
}
function installStyle(doc) {
  const target = doc ?? document;
  let el = target.getElementById(STYLE_ID);
  if (!el) {
    el = target.createElement("style");
    el.id = STYLE_ID;
    el.setAttribute("data-plugin", "dsh-codex-output");
    el.textContent = CSS_TEXT;
    target.head.appendChild(el);
  }
  return el;
}
function apply(ctx) {
  const doc = typeof document !== "undefined" ? document : void 0;
  const prefsStore = createPrefsStore();
  const getLang = () => detectLang(ctx.locale);
  if (doc) {
    ctx.effect(() => {
      const styleEl = installStyle(doc);
      const sync = () => applyPrefsToDocument(prefsStore.getSnapshot(), doc);
      sync();
      const unsubscribe = prefsStore.subscribe(sync);
      const unbindStorage = bindStorageSync(prefsStore, window);
      return () => {
        unsubscribe();
        unbindStorage();
        clearPrefsFromDocument(doc);
        if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
      };
    }, "dsh-codex-output: styles and preference variables");
  }
  let bound;
  const translate = (key) => {
    try {
      if (ctx.locale && typeof ctx.locale.bind === "function") {
        if (!bound) bound = ctx.locale.bind(NS);
        const value = bound(key);
        if (typeof value === "string" && value !== "" && value !== key) return value;
      }
    } catch {
    }
    return (getLang() === "en" ? LOCALE_DICTS.en[key] : LOCALE_DICTS.zh[key]) ?? key;
  };
  try {
    if (ctx.locale && typeof ctx.locale.register === "function") {
      ctx.effect(() => ctx.locale.register(NS, LOCALE_DICTS), "dsh-codex-output: locale dictionaries");
    }
  } catch {
  }
  const CodexView = createCodexView();
  const HeaderSwitch = createHeaderSwitch({ prefsStore, getLang });
  const OutputSettingsSection = createSettingsSection({ prefsStore, getLang, version: PLUGIN_VERSION });
  const viewInject = (sessionId) => ({
    prefs: prefsStore,
    getLang,
    loadImage: async (attachment) => {
      try {
        const ui = ctx.get?.("uiConversation") ?? ctx.uiConversation;
        if (ui && typeof ui.imageUrl === "function") return await ui.imageUrl(sessionId, attachment);
      } catch {
      }
      return null;
    },
    loadOlder: () => {
      try {
        const sessions = ctx.get?.("sessions") ?? ctx.sessions;
        const binding = sessions && typeof sessions.binding === "function" ? sessions.binding(sessionId) : void 0;
        const session = binding && binding.session;
        if (session && typeof session.loadOlder === "function") return session.loadOlder();
      } catch {
      }
      return void 0;
    },
    openFile: (path, options) => {
      try {
        const sidebar = ctx.get?.("sidebarRight") ?? ctx.sidebarRight;
        if (!sidebar || typeof sidebar.openResource !== "function") return;
        const sessions = ctx.get?.("sessions") ?? ctx.sessions;
        const listSnap = sessions && sessions.list && typeof sessions.list.getSnapshot === "function" ? sessions.list.getSnapshot() : void 0;
        const cwd = listSnap && listSnap.byId && listSnap.byId[sessionId] ? listSnap.byId[sessionId].cwd : void 0;
        const absolute = resolveWorkspacePath(cwd, path);
        const address = sessionFileAddress(sessionId, absolute);
        if (options && typeof options.line === "number" && options.line > 0) {
          sidebar.openResource(address, { params: { line: options.line } });
        } else {
          sidebar.openResource(address);
        }
      } catch (error) {
        console.warn("[dsh-codex-output] openFile failed:", error);
      }
    },
    openExternalLink: (url) => {
      try {
        if (typeof window !== "undefined") window.open(url, "_blank", "noopener,noreferrer");
      } catch {
      }
    }
  });
  ctx.slots.inject("conversation.view", () => ctx.slots.register({
    name: "conversation.view",
    id: "codex",
    order: 1,
    label: () => translate("view.tab"),
    locale: NS,
    inject: viewInject
  }, CodexView));
  ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "codex-output-switch",
    order: 12
  }, HeaderSwitch));
  ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "codex-output",
    order: 55,
    label: () => translate("settings.nav"),
    inject: () => ({ prefs: prefsStore, getLang, version: PLUGIN_VERSION })
  }, OutputSettingsSection));
}

    return module.exports;
  },
});
