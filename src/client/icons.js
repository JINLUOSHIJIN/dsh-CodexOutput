/**
 * 内联 SVG 图标（自绘、stroke 风格，16×16 视图框），不依赖宿主图标名，跨 DSH 版本稳定。
 */
import * as React from 'react'

const h = React.createElement

const PATHS = {
  terminal: [
    ['rect', { x: 2, y: 3, width: 12, height: 10, rx: 2.2 }],
    ['path', { d: 'M5 6.5l2 1.8-2 1.8' }],
    ['path', { d: 'M8.6 10.2h2.6' }],
  ],
  file: [
    ['path', { d: 'M4 2.2h5l3 3v8.6H4z' }],
    ['path', { d: 'M9 2.2v3h3' }],
  ],
  fileEdit: [
    ['path', { d: 'M4 2.2h5l3 3v3.6' }],
    ['path', { d: 'M9 2.2v3h3' }],
    ['path', { d: 'M4 2.2v11.6h4.2' }],
    ['path', { d: 'M9.4 13.9l3.8-3.8 1.4 1.4-3.8 3.8-1.9.5z' }],
  ],
  search: [
    ['circle', { cx: 7, cy: 7, r: 3.6 }],
    ['path', { d: 'M9.8 9.8L13.4 13.4' }],
  ],
  globe: [
    ['circle', { cx: 8, cy: 8, r: 5.6 }],
    ['path', { d: 'M2.6 8h10.8' }],
    ['path', { d: 'M8 2.4c1.6 1.6 2.4 3.5 2.4 5.6S9.6 12 8 13.6C6.4 12 5.6 10.1 5.6 8S6.4 4 8 2.4z' }],
  ],
  subagent: [
    ['rect', { x: 3.2, y: 5.2, width: 9.6, height: 7.4, rx: 2 }],
    ['path', { d: 'M8 2.2v3' }],
    ['circle', { cx: 6.2, cy: 8.8, r: 0.7, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 9.8, cy: 8.8, r: 0.7, fill: 'currentColor', stroke: 'none' }],
  ],
  plan: [
    ['path', { d: 'M3 4.2h10' }],
    ['path', { d: 'M3 8h10' }],
    ['path', { d: 'M3 11.8h6.2' }],
    ['path', { d: 'M11.2 11.2l1.2 1.2 2-2.2' }],
  ],
  code: [
    ['path', { d: 'M5.8 4.8L2.6 8l3.2 3.2' }],
    ['path', { d: 'M10.2 4.8L13.4 8l-3.2 3.2' }],
    ['path', { d: 'M9 3.4L7 12.6' }],
  ],
  tool: [
    ['path', { d: 'M9.8 2.8l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.3 1.3.4-2.6L6 5.6l2.6-.4z' }],
    ['path', { d: 'M3 13.2l3.2-3.2' }],
  ],
  question: [
    ['circle', { cx: 8, cy: 8, r: 5.6 }],
    ['path', { d: 'M6.2 6.3c.2-1 1-1.7 2-1.7 1.1 0 1.9.8 1.9 1.8 0 1.5-1.8 1.6-1.8 3' }],
    ['circle', { cx: 8.2, cy: 11.6, r: 0.6, fill: 'currentColor', stroke: 'none' }],
  ],
  context: [
    ['path', { d: 'M3 4h10' }],
    ['path', { d: 'M3 8h7' }],
    ['path', { d: 'M3 12h10' }],
    ['circle', { cx: 12.2, cy: 8, r: 1.1 }],
  ],
  think: [
    ['path', { d: 'M6.2 12.6h3.6' }],
    ['path', { d: 'M6.8 14.2h2.4' }],
    ['path', { d: 'M8 2.2a4.6 4.6 0 0 0-2.8 8.2c.5.4.8.9.8 1.5h4c0-.6.3-1.1.8-1.5A4.6 4.6 0 0 0 8 2.2z' }],
  ],
  image: [
    ['rect', { x: 2.2, y: 3.2, width: 11.6, height: 9.6, rx: 2 }],
    ['circle', { cx: 5.8, cy: 6.4, r: 1 }],
    ['path', { d: 'M3.2 11.4l3-2.8 2.4 2.1 1.7-1.4 2.5 2.1' }],
  ],
  chevronDown: [['path', { d: 'M4.2 6.2L8 10l3.8-3.8' }]],
  chevronRight: [['path', { d: 'M6.2 4.2L10 8l-3.8 3.8' }]],
  chevronUp: [['path', { d: 'M4.2 9.8L8 6l3.8 3.8' }]],
  arrowDown: [
    ['path', { d: 'M8 3v10' }],
    ['path', { d: 'M4.4 9.4L8 13l3.6-3.6' }],
  ],
  bookmark: [
    ['path', { d: 'M4.4 2.6h7.2c.6 0 1 .4 1 1v9.8L8 10.6l-4.6 2.8V3.6c0-.6.4-1 1-1z' }],
  ],
  copy: [
    ['rect', { x: 5.4, y: 5.4, width: 8, height: 8, rx: 1.8 }],
    ['path', { d: 'M3.6 10.4V4.2c0-1 .8-1.8 1.8-1.8h6.2' }],
  ],
  check: [['path', { d: 'M3.2 8.4l3.2 3.2 6.4-7' }]],
  clock: [
    ['circle', { cx: 8, cy: 8, r: 5.6 }],
    ['path', { d: 'M8 4.8V8l2.2 1.4' }],
  ],
  warning: [
    ['path', { d: 'M8 2.6l5.8 10.2H2.2z' }],
    ['path', { d: 'M8 6.4v2.8' }],
    ['circle', { cx: 8, cy: 11.2, r: 0.6, fill: 'currentColor', stroke: 'none' }],
  ],
  stop: [
    ['circle', { cx: 8, cy: 8, r: 5.6 }],
    ['rect', { x: 6, y: 6, width: 4, height: 4, rx: 0.8, fill: 'currentColor', stroke: 'none' }],
  ],
  sparkle: [
    ['path', { d: 'M8 2.4l1.4 3.6 3.6 1.4-3.6 1.4L8 12.4 6.6 8.8 3 7.4l3.6-1.4z' }],
    ['path', { d: 'M12.2 10.6l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z' }],
  ],
  layers: [
    ['path', { d: 'M8 2.4l5.4 2.8L8 8 2.6 5.2z' }],
    ['path', { d: 'M2.6 8L8 10.8 13.4 8' }],
    ['path', { d: 'M2.6 10.8L8 13.6l5.4-2.8' }],
  ],
  switch: [
    ['path', { d: 'M3 5.4h9.2' }],
    ['path', { d: 'M10 3.2l2.2 2.2L10 7.6' }],
    ['path', { d: 'M13 10.6H3.8' }],
    ['path', { d: 'M6 8.4l-2.2 2.2L6 12.8' }],
  ],
  sliders: [
    ['path', { d: 'M3 4.4h10' }],
    ['path', { d: 'M3 8h10' }],
    ['path', { d: 'M3 11.6h10' }],
    ['circle', { cx: 6, cy: 4.4, r: 1.2, fill: 'var(--dsx-bg, #fff)' }],
    ['circle', { cx: 10.2, cy: 8, r: 1.2, fill: 'var(--dsx-bg, #fff)' }],
    ['circle', { cx: 7.2, cy: 11.6, r: 1.2, fill: 'var(--dsx-bg, #fff)' }],
  ],
}

export function activityIconName(kind) {
  switch (kind) {
    case 'commands': return 'terminal'
    case 'read': return 'file'
    case 'readImage': return 'image'
    case 'edit':
    case 'write': return 'fileEdit'
    case 'search': return 'search'
    case 'webSearch':
    case 'webFetch': return 'globe'
    case 'subagents': return 'subagent'
    case 'plan': return 'plan'
    case 'code': return 'code'
    case 'questions': return 'question'
    case 'context': return 'context'
    case 'thinking': return 'think'
    case 'tools': return 'tool'
    default: return 'tool'
  }
}

/** 通用图标组件：<Icon name="terminal" size={14} /> */
export function Icon({ name, size = 14, className, style }) {
  const shapes = PATHS[name] ?? PATHS.tool
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.4,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
      focusable: 'false',
      className,
      style,
    },
    ...shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })),
  )
}
