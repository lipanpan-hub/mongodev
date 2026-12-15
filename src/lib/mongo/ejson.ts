import {BSON} from 'mongodb'

/**
 * 解析命令行的 JSON 文本为 BSON 文档。
 *
 * 用 EJSON 而非 JSON.parse, 以支持 `{"$oid": "..."}`、`{"$date": "..."}` 等 BSON 扩展写法,
 * 让命令行能直接构造 ObjectId 或日期的查询条件与写入值。
 *
 * @param text - 用户输入的 JSON/EJSON 文本
 * @param label - 出错提示中使用的字段名, 例如 "过滤条件"
 * @returns 解析结果
 * @throws 文本非法时抛错, 错误消息带上 label 便于定位是哪个参数写错了
 */
export function parseEjsonText(text: string, label: string): unknown {
  try {
    return BSON.EJSON.parse(text)
  } catch (error) {
    throw new Error(`${label} 不是合法的 JSON/EJSON: ${(error as Error).message}`, {cause: error})
  }
}

/**
 * 解析命令行的 JSON 文本, 并要求结果必须是对象(过滤条件、更新文档等场景)。
 *
 * @param text - 用户输入的 JSON/EJSON 文本
 * @param label - 出错提示中使用的字段名
 * @returns 解析出的对象
 * @throws 文本非法或结果不是对象时抛错
 */
export function parseEjsonObject(text: string, label: string): Record<string, unknown> {
  const parsed = parseEjsonText(text, label)
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${label} 必须是 JSON 对象, 例如 {"name": "foo"}`)
  }

  return parsed as Record<string, unknown>
}

/**
 * 把 BSON 值序列化成便于人阅读的 EJSON 文本。
 *
 * @param value - 任意 BSON/JS 值
 * @returns 缩进 2 空格、保持原生类型的 EJSON 字符串
 */
export function stringifyEjson(value: unknown): string {
  return BSON.EJSON.stringify(value, {relaxed: true}, 2)
}
