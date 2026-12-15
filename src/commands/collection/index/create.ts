import {Args, Flags} from '@oclif/core'
import {type CreateIndexesOptions, type IndexSpecification} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../../lib/base-db-command.js'
import {type CommandResult} from '../../../lib/base-command.js'
import {parseEjsonObject} from '../../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface IndexCreateResult {
  collection: string
  database: string
  indexName: string
}

export default class IndexCreate extends BaseDbCommand {
  static description = '为集合创建索引'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": 1}\'',
    '<%= config.bin %> <%= command.id %> app users \'{"email": 1}\' --unique --name uniq_email',
    '<%= config.bin %> <%= command.id %> app users \'{"createdAt": 1}\' --ttl 3600',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
    keys: Args.string({description: '索引键, JSON 对象, 1 升序 -1 降序', required: true}),
  }

  static flags = {
    name: Flags.string({char: 'n', description: '索引名, 省略时由 MongoDB 按字段名生成'}),
    sparse: Flags.boolean({description: '稀疏索引, 只索引包含该字段的文档'}),
    ttl: Flags.integer({description: 'TTL 索引的过期秒数, 仅用于日期类型字段'}),
    unique: Flags.boolean({description: '唯一索引, 禁止重复值'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(IndexCreate)

    const keys = parseEjsonObject(args.keys, 'keys 索引键')
    if (Object.keys(keys).length === 0) {
      this.error('keys 不能为空对象, 例如 \'{"name": 1}\'')
    }

    const options: CreateIndexesOptions = {}
    if (flags.name) options.name = flags.name
    if (flags.unique) options.unique = true
    if (flags.sparse) options.sparse = true
    if (flags.ttl !== undefined) options.expireAfterSeconds = flags.ttl

    return this.withClient(flags.uri, async (client) => {
      const indexName = await client
        .db(args.database)
        .collection(args.collection)
        .createIndex(keys as IndexSpecification, options)

      this.log(`已在 ${args.database}.${args.collection} 创建索引 ${indexName}: ${JSON.stringify(keys)}`)

      return {collection: args.collection, database: args.database, indexName}
    })
  }
}
