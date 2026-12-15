import {Args, Flags} from '@oclif/core'
import {type Document, type Filter} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonObject, stringifyEjson} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionDistinctResult {
  collection: string
  database: string
  field: string
  values: unknown[]
}

export default class CollectionDistinct extends BaseDbCommand {
  static description = '取出某个字段的去重值列表'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users city',
    '<%= config.bin %> <%= command.id %> app users city --filter \'{"age": {"$gte": 18}}\'',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
    field: Args.string({description: '要去重的字段名, 支持点号路径如 address.city', required: true}),
  }

  static flags = {
    filter: Flags.string({default: '{}', description: '过滤条件, JSON/EJSON 对象'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionDistinct)

    const filter = parseEjsonObject(flags.filter, 'filter 过滤条件')

    return this.withClient(flags.uri, async (client) => {
      const values = await client
        .db(args.database)
        .collection(args.collection)
        .distinct(args.field, filter as Filter<Document>)

      this.log(`${args.database}.${args.collection} 字段 ${args.field} 共 ${values.length} 个去重值:`)
      this.log(stringifyEjson(values))

      return {collection: args.collection, database: args.database, field: args.field, values}
    })
  }
}
