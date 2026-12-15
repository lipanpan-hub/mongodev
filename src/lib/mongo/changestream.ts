import {type ChangeStreamDocument, type Document} from 'mongodb'

/**
 * 把一条 change stream 事件压成单行摘要。
 *
 * @param change - change stream 事件文档
 * @returns 形如 `2026-12-15T12:00:00.000Z  insert  app.users  {"_id":"..."}` 的文本
 */
export function formatChangeEvent(change: ChangeStreamDocument<Document>): string {
  const timestamp = change.clusterTime instanceof Date ? change.clusterTime.toISOString() : '-'
  // invalidate 等事件没有 ns/documentKey, 库级事件的 ns 只有 db 没有 coll, 都先用 in 判断
  const namespace = 'ns' in change && change.ns
    ? ('coll' in change.ns ? `${change.ns.db}.${change.ns.coll}` : change.ns.db)
    : '-'
  const changedKey = 'documentKey' in change && change.documentKey ? JSON.stringify(change.documentKey) : ''

  // update 事件关注具体改了哪些字段, 其他事件关注文档 key
  const detail = change.operationType === 'update' && change.updateDescription
    ? `更新字段: ${Object.keys(change.updateDescription.updatedFields ?? {}).join(', ') || '(无)'}`
    : changedKey

  return [timestamp, change.operationType.padEnd(9), namespace, detail].join('  ')
}
