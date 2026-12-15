import {type Db, type Document} from 'mongodb'

// MongoDB 的 profiling 级别: 0 关闭, 1 只记录慢操作, 2 记录所有操作
export type ProfilingLevel = 0 | 1 | 2

export interface ProfilingStatus {
  level: ProfilingLevel
  // 采样率(0~1), 1 表示全量记录
  sampleRate: number
  // 慢操作阈值(毫秒)
  slowMs: number
}

// 慢查询命令可用的过滤维度
export interface SlowQueryOptions {
  collection?: string
  // 最小耗时(毫秒)
  minMillis?: number
  // 操作类型, 如 query/insert/update/remove/command
  op?: string
  // 只看最近多少分钟内产生的记录
  sinceMinutes?: number
}

// 开启 profiler 时可一并下发的参数
export interface SetProfilingOptions {
  filter?: Document
  sampleRate?: number
  slowMs?: number
}

/**
 * 设置数据库的 profiling 级别及附加参数。
 *
 * 驱动的 Db.setProfilingLevel 只下发 profile 字段, 无法同时设置 slowms/sampleRate/filter,
 * 因此直接发 profile 命令。
 *
 * @param db - 目标数据库
 * @param level - profiling 级别: 0 关闭 / 1 只记慢操作 / 2 记录全部
 * @param options - 慢操作阈值、采样率与过滤条件
 */
export async function setProfilingLevel(db: Db, level: ProfilingLevel, options: SetProfilingOptions = {}): Promise<void> {
  const command: Document = {profile: level}
  if (options.slowMs !== undefined) command.slowms = options.slowMs
  if (options.sampleRate !== undefined) command.sampleRate = options.sampleRate
  if (options.filter) command.filter = options.filter

  await db.command(command)
}

/**
 * 读取数据库当前的 profiling 状态。
 *
 * @param db - 目标数据库
 * @returns 级别、慢操作阈值与采样率
 */
export async function readProfilingStatus(db: Db): Promise<ProfilingStatus> {
  const status = (await db.command({profile: -1})) as {sampleRate?: number; slowms?: number; was?: number}
  return {
    level: (status.was ?? 0) as ProfilingLevel,
    sampleRate: status.sampleRate ?? 1,
    slowMs: status.slowms ?? 0,
  }
}

/**
 * 把 profiling 级别翻译成人能看懂的含义。
 *
 * @param level - profiling 级别
 * @returns 带说明的文本
 */
export function describeProfilingLevel(level: ProfilingLevel): string {
  if (level === 0) return '0 - 关闭, 不记录任何操作'
  if (level === 1) return '1 - 只记录超过 slowMs 阈值的慢操作'
  return '2 - 记录所有操作'
}

/**
 * 构造查询 system.profile 的过滤条件。
 *
 * @param database - 数据库名, 用于把 ns 精确限定到该库
 * @param options - 可选的过滤维度
 * @returns 可直接用于 find 的过滤条件
 */
export function buildSlowQueryFilter(database: string, options: SlowQueryOptions): Document {
  const filter: Document = {}

  // ns 形如 "db.collection", 用库名+集合名拼出精确值, 避免正则转义问题
  if (options.collection) filter.ns = `${database}.${options.collection}`
  if (options.minMillis !== undefined) filter.millis = {$gte: options.minMillis}
  if (options.op) filter.op = options.op
  if (options.sinceMinutes !== undefined) {
    filter.ts = {$gte: new Date(Date.now() - (options.sinceMinutes * 60_000))}
  }

  return filter
}

/**
 * 查询 system.profile 中的操作记录, 按时间倒序。
 *
 * @param db - 目标数据库
 * @param filter - buildSlowQueryFilter 产出的过滤条件
 * @param limit - 最多返回条数, 0 表示不限制
 * @returns profile 记录列表
 */
export async function findSlowOperations(db: Db, filter: Document, limit: number): Promise<Document[]> {
  // eslint-disable-next-line unicorn/no-array-callback-reference -- 这是 mongodb 的 find(过滤条件), 不是 Array#find
  return db.collection('system.profile').find(filter).sort({ts: -1}).limit(limit).toArray()
}

/**
 * 把一条 system.profile 记录压成单行摘要, 便于在终端横向对比。
 *
 * @param profileDoc - system.profile 中的文档
 * @returns 形如 `2026-12-15T12:00:00.000Z  query  app.users  12ms  docsExamined=5 keysExamined=0` 的文本
 */
export function formatProfileDoc(profileDoc: Document): string {
  const timestamp = profileDoc.ts instanceof Date ? profileDoc.ts.toISOString() : String(profileDoc.ts ?? '-')
  const columns = [
    timestamp,
    String(profileDoc.op ?? '?').padEnd(7),
    String(profileDoc.ns ?? '?'),
    `${profileDoc.millis ?? 0}ms`,
    `docsExamined=${profileDoc.docsExamined ?? 0}`,
    `keysExamined=${profileDoc.keysExamined ?? 0}`,
  ]

  return columns.join('  ')
}
