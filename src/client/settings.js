/**
 * 设置 → 「Codex 输出」页面：默认样式、Codex 流式样式、原版样式调整、关于。
 * 所有更改即时生效并写入 localStorage。
 */
import * as React from 'react'
import { DEFAULT_PREFS, normalizeLang } from './logic.js'
import { Icon } from './icons.js'
import { detectLang, makeT } from './strings.js'

const h = React.createElement
const { useMemo, useState, useSyncExternalStore } = React

function Seg({ value, options, onChange, ariaLabel }) {
  return h(
    'div',
    { className: 'dsx-seg', role: 'group', 'aria-label': ariaLabel },
    options.map(opt => h(
      'button',
      {
        key: String(opt.value),
        type: 'button',
        className: 'dsx-seg-btn',
        'aria-pressed': value === opt.value,
        onClick: () => { if (value !== opt.value) onChange(opt.value) },
      },
      opt.label,
    )),
  )
}

function Toggle({ checked, onChange, label }) {
  return h('button', {
    type: 'button',
    className: 'dsx-toggle',
    role: 'switch',
    'aria-checked': checked === true,
    'aria-label': label,
    onClick: () => onChange(!checked),
  })
}

function Range({ value, min, max, step, onChange, format }) {
  return h(
    'div',
    { className: 'dsx-range' },
    h('input', {
      type: 'range',
      min,
      max,
      step,
      value,
      'aria-valuetext': format(value),
      onChange: (event) => {
        const next = Number(event.target.value)
        if (Number.isFinite(next)) onChange(next)
      },
    }),
    h('span', { className: 'dsx-range-val' }, format(value)),
  )
}

function Field({ label, hint, children }) {
  return h(
    'div',
    { className: 'dsx-field' },
    h('div', { className: 'dsx-field-text' },
      h('div', { className: 'dsx-field-label' }, label),
      hint ? h('div', { className: 'dsx-field-hint' }, hint) : null,
    ),
    h('div', { className: 'dsx-field-ctl' }, children),
  )
}

function Card({ title, desc, children }) {
  return h(
    'section',
    { className: 'dsx-card' },
    h('div', { className: 'dsx-card-head' },
      h('h3', { className: 'dsx-card-title' }, title),
      desc ? h('p', { className: 'dsx-card-desc' }, desc) : null,
    ),
    children,
  )
}

const PREVIEW_FONTS = {
  theme: undefined,
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  serif: 'Georgia, "Times New Roman", "Songti SC", "Noto Serif CJK SC", serif',
  mono: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace',
}

function Preview({ prefs, t }) {
  const c = prefs.codex
  return h(
    'div',
    { className: 'dsx-preview', 'aria-label': t('set.preview'), style: { fontFamily: PREVIEW_FONTS[c.fontFamily] } },
    h('div', { className: 'dsx-pv-bubble', 'data-bubble': c.userBubble }, h('span', null, t('set.previewBubble'))),
    c.showTurnMeta !== false ? h('div', { className: 'dsx-pv-meta' }, h(Icon, { name: 'chevronDown', size: 12 }), h('span', null, t('set.previewTurn'))) : null,
    h('div', { className: 'dsx-pv-step' },
      h(Icon, { name: 'terminal', size: 14 }),
      h('span', null, c.summaryStyle === 'compact' ? t('set.previewStepCompact') : t('set.previewStep')),
    ),
    h('div', { className: 'dsx-pv-text' }, t('set.previewBody')),
  )
}

export function createSettingsSection({ prefsStore, getLang, version }) {
  return function OutputSettingsSection() {
    const prefs = useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot)
    const lang = normalizeLang(typeof getLang === 'function' ? getLang() : detectLang())
    const t = useMemo(() => makeT(lang), [lang])
    const [saved, setSaved] = useState(false)
    const [resetDone, setResetDone] = useState(false)

    const updateCodex = (patch) => { prefsStore.update({ codex: patch }); flash() }
    const updateOriginal = (patch) => { prefsStore.update({ original: patch }); flash() }
    const updateTop = (patch) => { prefsStore.update(patch); flash() }
    let flashTimer = null
    const flash = () => {
      setSaved(true)
      if (flashTimer) window.clearTimeout(flashTimer)
      flashTimer = window.setTimeout(() => { setSaved(false); setResetDone(false) }, 1800)
    }
    const reset = () => {
      prefsStore.reset()
      setSaved(false)
      setResetDone(true)
    }

    const c = prefs.codex
    const o = prefs.original
    const fontOptions = [
      { value: 'theme', label: t('set.fontFamily.theme') },
      { value: 'sans', label: t('set.fontFamily.sans') },
      { value: 'serif', label: t('set.fontFamily.serif') },
      { value: 'mono', label: t('set.fontFamily.mono') },
    ]

    return h(
      'div',
      { className: 'dsx-set' },
      h(
        'div',
        { className: 'dsx-set-head' },
        h('div', null,
          h('h2', { className: 'dsx-set-title' }, t('set.title')),
          h('p', { className: 'dsx-set-sub' }, t('set.subtitle')),
        ),
        h('span', { className: 'dsx-set-badge' }, `dsh-codex-output · v${version}`),
      ),

      // 预览
      h('div', { style: { marginTop: '14px' } },
        h('div', { className: 'dsx-card-desc', style: { marginBottom: '6px' } }, t('set.preview')),
        h(Preview, { prefs, t }),
      ),

      // 默认样式
      h(Card, { title: t('set.modeGroup') },
        h(Field, { label: t('set.defaultMode'), hint: t('set.defaultModeHint') },
          h(Seg, {
            value: prefs.defaultMode,
            ariaLabel: t('set.defaultMode'),
            options: [
              { value: 'original', label: t('common.original') },
              { value: 'codex', label: t('common.codex') },
            ],
            onChange: (value) => updateTop({ defaultMode: value }),
          }),
        ),
        h(Field, { label: t('set.showSwitch'), hint: t('set.showSwitchHint') },
          h(Toggle, { checked: prefs.showSwitch, label: t('set.showSwitch'), onChange: (value) => updateTop({ showSwitch: value }) }),
        ),
      ),

      // Codex 样式
      h(Card, { title: t('set.codexGroup'), desc: t('set.codexIntro') },
        h(Field, { label: t('set.fontFamily') },
          h(Seg, { value: c.fontFamily, ariaLabel: t('set.fontFamily'), options: fontOptions, onChange: (value) => updateCodex({ fontFamily: value }) }),
        ),
        h(Field, { label: t('set.fontSize') },
          h(Range, { value: c.fontSize, min: 13, max: 19, step: 0.5, format: (v) => `${v}px`, onChange: (value) => updateCodex({ fontSize: value }) }),
        ),
        h(Field, { label: t('set.lineHeight') },
          h(Range, { value: c.lineHeight, min: 1.45, max: 2.05, step: 0.05, format: (v) => Number(v).toFixed(2), onChange: (value) => updateCodex({ lineHeight: value }) }),
        ),
        h(Field, { label: t('set.contentWidth') },
          h(Range, { value: c.contentWidth, min: 600, max: 1040, step: 10, format: (v) => `${v}px`, onChange: (value) => updateCodex({ contentWidth: value }) }),
        ),
        h(Field, { label: t('set.userBubble') },
          h(Seg, {
            value: c.userBubble,
            ariaLabel: t('set.userBubble'),
            options: [
              { value: 'blue', label: t('set.userBubble.blue') },
              { value: 'neutral', label: t('set.userBubble.neutral') },
            ],
            onChange: (value) => updateCodex({ userBubble: value }),
          }),
        ),
        h(Field, { label: t('set.showRail'), hint: t('set.showRailHint') },
          h(Toggle, { checked: c.showRail, label: t('set.showRail'), onChange: (value) => updateCodex({ showRail: value }) }),
        ),
        h(Field, { label: t('set.railOffset'), hint: t('set.railOffsetHint') },
          h(Range, { value: c.railOffset, min: 0, max: 240, step: 4, format: (v) => `${v}px`, onChange: (value) => updateCodex({ railOffset: value }) }),
        ),
        h(Field, { label: t('set.showTurnMeta'), hint: t('set.showTurnMetaHint') },
          h(Toggle, { checked: c.showTurnMeta, label: t('set.showTurnMeta'), onChange: (value) => updateCodex({ showTurnMeta: value }) }),
        ),
        h(Field, { label: t('set.defaultExpandGroups'), hint: t('set.defaultExpandGroupsHint') },
          h(Toggle, { checked: c.defaultExpandGroups, label: t('set.defaultExpandGroups'), onChange: (value) => updateCodex({ defaultExpandGroups: value }) }),
        ),
        h(Field, { label: t('set.reasoning') },
          h(Seg, {
            value: c.reasoning,
            ariaLabel: t('set.reasoning'),
            options: [
              { value: 'hidden', label: t('set.reasoning.hidden') },
              { value: 'collapsed', label: t('set.reasoning.collapsed') },
              { value: 'expanded', label: t('set.reasoning.expanded') },
            ],
            onChange: (value) => updateCodex({ reasoning: value }),
          }),
        ),
        h(Field, { label: t('set.summaryStyle') },
          h(Seg, {
            value: c.summaryStyle,
            ariaLabel: t('set.summaryStyle'),
            options: [
              { value: 'counts', label: t('set.summaryStyle.counts') },
              { value: 'compact', label: t('set.summaryStyle.compact') },
            ],
            onChange: (value) => updateCodex({ summaryStyle: value }),
          }),
        ),
        h(Field, { label: t('set.streamMode') },
          h(Seg, {
            value: c.streamMode,
            ariaLabel: t('set.streamMode'),
            options: [
              { value: 'instant', label: t('set.streamMode.instant') },
              { value: 'smooth', label: t('set.streamMode.smooth') },
              { value: 'typewriter', label: t('set.streamMode.typewriter') },
            ],
            onChange: (value) => updateCodex({ streamMode: value }),
          }),
        ),
        h(Field, { label: t('set.typewriterCps'), hint: t('set.typewriterCpsHint') },
          h(Range, { value: c.typewriterCps, min: 15, max: 240, step: 5, format: (v) => `${v}/s`, onChange: (value) => updateCodex({ typewriterCps: value }) }),
        ),
        h(Field, { label: t('set.showCopy'), hint: t('set.showCopyHint') },
          h(Toggle, { checked: c.showCopy, label: t('set.showCopy'), onChange: (value) => updateCodex({ showCopy: value }) }),
        ),
      ),

      // 原版样式
      h(Card, { title: t('set.originalGroup'), desc: t('set.originalIntro') },
        h(Field, { label: t('set.origFontSize') },
          h(Range, { value: o.fontSize, min: 85, max: 125, step: 1, format: (v) => `${v}%`, onChange: (value) => updateOriginal({ fontSize: value }) }),
        ),
        h(Field, { label: t('set.origContentWidth') },
          h(Range, {
            value: o.contentWidth === 0 ? 880 : o.contentWidth,
            min: 560,
            max: 1200,
            step: 20,
            format: (v) => `${v}px`,
            onChange: (value) => updateOriginal({ contentWidth: value }),
          }),
          h('button', {
            type: 'button',
            className: 'dsx-seg-btn',
            'aria-pressed': o.contentWidth === 0,
            onClick: () => updateOriginal({ contentWidth: 0 }),
          }, t('set.origContentWidth.follow')),
        ),
        h(Field, { label: t('set.origDensity') },
          h(Seg, {
            value: o.density,
            ariaLabel: t('set.origDensity'),
            options: [
              { value: 'native', label: t('set.origDensity.native') },
              { value: 'compact', label: t('set.origDensity.compact') },
              { value: 'relaxed', label: t('set.origDensity.relaxed') },
            ],
            onChange: (value) => updateOriginal({ density: value }),
          }),
        ),
        h(Field, { label: t('set.origUserBubble') },
          h(Seg, {
            value: o.userBubble,
            ariaLabel: t('set.origUserBubble'),
            options: [
              { value: 'native', label: t('set.origUserBubble.native') },
              { value: 'blue', label: t('set.origUserBubble.blue') },
            ],
            onChange: (value) => updateOriginal({ userBubble: value }),
          }),
        ),
        h(Field, { label: t('set.origDimProcess'), hint: t('set.origDimProcessHint') },
          h(Toggle, { checked: o.dimProcess, label: t('set.origDimProcess'), onChange: (value) => updateOriginal({ dimProcess: value }) }),
        ),
      ),

      // 关于
      h(Card, { title: t('set.aboutGroup'), desc: t('set.aboutText') },
        h(Field, { label: t('common.version') }, h('span', { className: 'dsx-set-note' }, version)),
      ),

      h('div', { className: 'dsx-set-foot' },
        h('button', { type: 'button', className: 'dsx-btn', onClick: reset }, t('common.reset')),
        saved ? h('span', { className: 'dsx-saved' }, t('common.saved')) : null,
        resetDone ? h('span', { className: 'dsx-saved' }, t('common.resetDone')) : null,
        h('span', { className: 'dsx-set-note' }, t('set.resetHint')),
      ),
    )
  }
}
