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
  static description = '删除集合上的指定索引(索引可重建, 不要求 --force)'
  static examples = ['<%= config.bin %> <%= command.id %> app users name_1']

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
    name: Args.string({description: '要删除的索引名(用 collection indexes 查看)', required: true}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(IndexDrop)

    return this.withClient(flags.uri, async (client) => {
      await client.db(args.database).collection(args.collection).dropIndex(args.name)

      this.log(`已删除 ${args.database}.${args.collection} 上的索引 ${args.name}`)

      return {collection: args.collection, database: args.database, indexName: args.name}
    })
  }
}
