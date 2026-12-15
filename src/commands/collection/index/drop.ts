import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../../lib/base-db-command.js'
import {type CommandResult} from '../../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface IndexDropResult {
  collection: string
  database: string
  indexName: string
}

export default class IndexDrop extends BaseDbCommand {
  static aliases = ['c:index:drop', 'c:id']
  static description = '删除集合上的指定索引(索引可重建, 不要求 --force)'
  static examples = ['<%= config.bin %> <%= command.id %> app users name_1']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    name: Args.string({description: '要删除的索引名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(IndexDrop)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const indexName = await this.resolveIndexName(args.name, database, collection, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      await client.db(database).collection(collection).dropIndex(indexName)

      this.log(`已删除 ${database}.${collection} 上的索引 ${indexName}`)

      return {collection, database, indexName}
    })
  }
}
