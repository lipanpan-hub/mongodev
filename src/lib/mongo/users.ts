import {type Document} from 'mongodb'

import {parseEjsonText} from './ejson.js'

// MongoDB 的角色既可写成字符串(作用于当前库), 也可写成 {role, db} 对象
export type MongoRoleInput = Document | string

export interface MongoRoleInfo {
  db: string
  role: string
}

/**
 * 解析命令行传入的角色列表。
 *
 * @param text - JSON 数组文本
 * @param label - 出错提示中使用的字段名
 * @returns 角色数组, 元素可能是字符串或 {role, db} 对象
 * @throws 不是数组时抛错
 */
export function parseRolesArg(text: string, label: string): MongoRoleInput[] {
  const parsed = parseEjsonText(text, label)
  if (!Array.isArray(parsed)) {
    throw new TypeError(`${label} 必须是 JSON 数组, 如 '["readWrite"]' 或 '[{"role": "read", "db": "app"}]'`)
  }

  return parsed as MongoRoleInput[]
}

/**
 * 把用户角色整理成 `role@db` 形式, 便于终端阅读。
 *
 * @param roles - 服务端返回的角色列表
 * @returns 形如 `['readWrite@app']` 的字符串数组
 */
export function formatRoles(roles: MongoRoleInfo[] | undefined): string[] {
  return (roles ?? []).map((role) => `${role.role}@${role.db}`)
}
