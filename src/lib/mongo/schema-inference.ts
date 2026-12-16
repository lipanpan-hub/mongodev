import {BSON} from 'mongodb'

// 推断出的单个字段路径信息
export interface InferredField {
  // 该字段在采样文档中的出现率(百分比, 0-100)
  coverage: number
  // 点号路径, 如 address.city
  path: string
  // 出现过的 BSON 类型(可能多种), 如 ['int', 'null']
  types: string[]
}

// 一次采样推断的结果
export interface InferredSchema {
  fields: InferredField[]
  sampled: number
}

// 单个字段路径的累计状态, 只在推断过程中使用
interface FieldStatDraft {
  count: number
  path: string
  types: Set<string>
}

// 判断是否为可继续展开的嵌套文档(排除数组与 ObjectId、Date 等 BSON 特殊类型)
function isNestedDocument(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype
}

// 识别单个值对应的 BSON 类型名, 命名与 mongosh 的 bsonType 保持一致
function describeBsonType(value: unknown): string {
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (Array.isArray(value)) return 'array'
  if (value instanceof Date) return 'date'
  if (value instanceof BSON.ObjectId) return 'objectId'
  if (value instanceof BSON.Decimal128) return 'decimal'
  if (value instanceof BSON.Long) return 'long'
  if (value instanceof BSON.Int32) return 'int'
  if (value instanceof BSON.Double) return 'double'
  if (value instanceof BSON.Binary || Buffer.isBuffer(value)) return 'binData'
  if (value instanceof BSON.Timestamp) return 'timestamp'
  if (value instanceof BSON.BSONRegExp || value instanceof RegExp) return 'regex'

  const valueType = typeof value
  if (valueType === 'number') return Number.isInteger(value) ? 'int' : 'double'
  if (valueType === 'bigint') return 'long'
  if (valueType === 'boolean') return 'bool'
  if (valueType === 'string') return 'string'
  if (valueType === 'object') return 'object'

  return valueType
}

// 递归展开文档, 把每个字段路径的类型与出现次数累加到 fieldStats;
// 数组只记录 array 类型, 不展开元素
function collectFieldStats(
  document: Record<string, unknown>,
  parentPath: string,
  fieldStats: Map<string, FieldStatDraft>,
): void {
  for (const [key, value] of Object.entries(document)) {
    const path = parentPath ? `${parentPath}.${key}` : key

    const stat = fieldStats.get(path) ?? {count: 0, path, types: new Set<string>()}
    stat.types.add(describeBsonType(value))
    stat.count += 1
    fieldStats.set(path, stat)

    if (isNestedDocument(value)) {
      collectFieldStats(value, path, fieldStats)
    }
  }
}

/**
 * 从一批采样文档推断集合的字段结构。
 *
 * 每个字段路径给出出现过的 BSON 类型集合与出现率, 用于在没有 validator 的集合上快速了解数据形状。
 *
 * @param documents - 采样得到的文档数组
 * @returns 按路径字典序排列的字段列表与实际采样条数
 */
export function inferSchema(documents: Record<string, unknown>[]): InferredSchema {
  const fieldStats = new Map<string, FieldStatDraft>()

  for (const document of documents) {
    collectFieldStats(document, '', fieldStats)
  }

  const sampled = documents.length
  const fields = [...fieldStats.values()]
    .map((stat) => ({
      coverage: sampled === 0 ? 0 : Math.round((stat.count / sampled) * 100),
      path: stat.path,
      types: [...stat.types].sort((left, right) => left.localeCompare(right)),
    }))
    .sort((left, right) => left.path.localeCompare(right.path))

  return {fields, sampled}
}
