// 打包发布产物：npm pack → release/dsh-codex-output-<version>.tgz + SHA256SUMS.txt
import { spawnSync } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const outDir = path.join(root, 'release')
fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(outDir, { recursive: true })
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const result = spawnSync(npm, ['pack', '--pack-destination', outDir], {
  cwd: root,
  encoding: 'utf8',
  shell: process.platform === 'win32',
})
if (result.status !== 0) {
  console.error(result.stdout)
  console.error(result.stderr)
  process.exit(1)
}
const file = (result.stdout || '').trim().split(/\r?\n/).pop().trim()
const full = path.join(outDir, file)
const data = fs.readFileSync(full)
const sha256 = crypto.createHash('sha256').update(data).digest('hex')
fs.writeFileSync(path.join(outDir, 'SHA256SUMS.txt'), `${sha256}  ${file}\n`, 'utf8')
console.log(JSON.stringify({ name: pkg.name, version: pkg.version, file, bytes: data.length, sha256 }, null, 2))
