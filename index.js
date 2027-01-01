/**
 * dsh-codex-output 宿主端入口。
 * 本插件是纯展示插件：不注册 Agent 工具、不修改会话数据、不读写凭据，
 * 所有逻辑都在浏览器端（client.js）完成；这里只保留一个空 apply 以便被 DSH 加载。
 */
export const name = 'dsh-codex-output'

export function apply() {}
