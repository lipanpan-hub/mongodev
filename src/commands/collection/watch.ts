import {Args} from '@oclif/core'
import {type ChangeStreamDocument, type Document} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {formatChangeEvent} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构(正常退出时才有值)
export interface CollectionWatchResult {
  collection: string
  database: string
  eventCount: number
}

export default class CollectionWatch extends BaseDbCommand {
  static aliases = ['c:watch', 'c:w']
  static description = '实时监听单个集合的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束'
  static examples = ['<%= config.bin %> <%= command.id %> app users']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionWatch)

    // change stream 是持续输出流, 无法塞进一次性的 --json 信封
    this.rejectInteractiveOnlyInJsonMode('collection watch 是持续输出的事件流, 不支持 --json')

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const changeStream = client.db(database).collection(collection).watch<Document>()

      this.log(`开始监听 ${database}.${collection} 的变更 (Ctrl+C 结束)`)
      let eventCount = 0
      for await (const change of changeStream as AsyncIterable<ChangeStreamDocument<Document>>) {
        eventCount += 1
        this.log(formatChangeEvent(change))
      }

      await changeStream.close()
      return {collection, database, eventCount}
    })
  }
}
