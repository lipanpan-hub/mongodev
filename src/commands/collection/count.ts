import {Args, Flags} from '@oclif/core'
import {type Document, type Filter} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonObject} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionCountResult {
  collection: string
  count: number
  database: string
}

export default class CollectionCount extends BaseDbCommand {
  static aliases = ['c:count', 'c:n']
  static description = '统计集合中匹配过滤条件的文档数量'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users',
    '<%= config.bin %> <%= command.id %> app users --filter \'{"age": {"$gte": 18}}\'',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    filter: Flags.string({default: '{}', description: '过滤条件, JSON/EJSON 对象'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionCount)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const filterText = await this.resolveGuidedArg('过滤条件, JSON 对象:', flags.filter, '{}', {isJson: true})
    const filter = parseEjsonObject(filterText || '{}', 'filter 过滤条件')

    return this.withClient(flags.uri, async (client) => {
      const count = await client
        .db(database)
        .collection(collection)
        .countDocuments(filter as Filter<Document>)

      this.log(`${database}.${collection} 命中 ${count} 条文档`)

      return {collection, count, database}
    })
  }
}
