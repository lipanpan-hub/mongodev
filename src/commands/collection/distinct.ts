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
  static aliases = ['c:distinct', 'c:dist']
  static description = '取出某个字段的去重值列表'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users city',
    '<%= config.bin %> <%= command.id %> app users city --filter \'{"age": {"$gte": 18}}\'',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    field: Args.string({description: '要去重的字段名, 支持点号路径如 address.city, 省略时交互填写'}),
  }

  static flags = {
    filter: Flags.string({default: '{}', description: '过滤条件, JSON/EJSON 对象'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionDistinct)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const field = await this.resolveRequiredArg(args.field, {
      argName: 'field',
      description: '要去重的字段名 (支持点号路径, 如 address.city)',
    })
    const filterText = await this.resolveGuidedArg('过滤条件, JSON 对象:', flags.filter, '{}', {isJson: true})
    const filter = parseEjsonObject(filterText || '{}', 'filter 过滤条件')

    return this.withClient(flags.uri, async (client) => {
      const values = await client
        .db(database)
        .collection(collection)
        .distinct(field, filter as Filter<Document>)

      this.log(`${database}.${collection} 字段 ${field} 共 ${values.length} 个去重值:`)
      this.log(stringifyEjson(values))

      return {collection, database, field, values}
    })
  }
}
