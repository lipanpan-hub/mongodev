import {Args} from '@oclif/core'
import {type ChangeStreamDocument, type Document} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {formatChangeEvent} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构(正常退出时才有值)
export interface DbWatchResult {
  database: string
  eventCount: number
}

export default class DbWatch extends BaseDbCommand {
  static aliases = ['d:watch', 'd:w']
  static description = '实时监听整个数据库的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束'
  static examples = ['<%= config.bin %> <%= command.id %> app']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(DbWatch)

    // change stream 是持续输出流, 无法塞进一次性的 --json 信封
    this.rejectInteractiveOnlyInJsonMode('db watch 是持续输出的事件流, 不支持 --json')

    const database = await this.resolveDatabaseName(args.database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const changeStream = client.db(database).watch<Document>()

      this.log(`开始监听数据库 ${database} 的变更 (Ctrl+C 结束)`)
      let eventCount = 0
      for await (const change of changeStream as AsyncIterable<ChangeStreamDocument<Document>>) {
        eventCount += 1
        this.log(formatChangeEvent(change))
      }

      await changeStream.close()
      return {database, eventCount}
    })
  }
}
