// 构建浏览器端 bundle：src/client/index.js → client.js（window.__ModuleLoader__.load 包装的 CJS）
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const entry = path.join(root, 'src', 'client', 'index.js')
const outFile = path.join(root, 'client.js')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

const result = await build({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  minify: false,
  legalComments: 'none',
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom',
    'react-dom/client',
    '@deepseek-ai/dsh-client-ui-primitives',
  ],
  banner: {
    js: `/* ${pkg.name} v${pkg.version} — 浏览器端 bundle（由 src/client 构建生成，请勿直接手改）。 */`,
  },
})

const code = result.outputFiles[0].text
const wrapped = `window.__ModuleLoader__.load({\n  id: ${JSON.stringify(pkg.name)},\n  factory(require) {\n    var module = { exports: {} };\n    var exports = module.exports;\n${code}\n    return module.exports;\n  },\n});\n`
fs.writeFileSync(outFile, wrapped, 'utf8')
const kb = (Buffer.byteLength(wrapped) / 1024).toFixed(1)
console.log(`built client.js (${kb} KB) from ${path.relative(root, entry)}`)
