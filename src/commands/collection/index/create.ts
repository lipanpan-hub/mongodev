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
  static aliases = ['c:index:create', 'c:ic']
  static description = '为集合创建索引'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": 1}\'',
    '<%= config.bin %> <%= command.id %> app users \'{"email": 1}\' --unique --name uniq_email',
    '<%= config.bin %> <%= command.id %> app users \'{"createdAt": 1}\' --ttl 3600',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    keys: Args.string({description: '索引键, JSON 对象, 1 升序 -1 降序, 省略时交互填写'}),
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

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const keysText = await this.resolveRequiredArg(args.keys, {
      argName: 'keys',
      description: '索引键 (JSON 对象, 1 升序 -1 降序, 如 {"name": 1})',
      isJson: true,
    })
    const name = await this.resolveGuidedArg('索引名 (回车由 MongoDB 自动生成):', flags.name, '')
    const isUnique = await this.resolveGuidedConfirm('是否创建唯一索引 (禁止重复值)?', flags.unique)
    const isSparse = await this.resolveGuidedConfirm('是否创建稀疏索引 (只索引包含该字段的文档)?', flags.sparse)
    const ttl = await this.resolveGuidedNumber('TTL 过期秒数 (回车不启用 TTL):', flags.ttl)

    const keys = parseEjsonObject(keysText, 'keys 索引键')
    if (Object.keys(keys).length === 0) {
      this.error('keys 不能为空对象, 例如 \'{"name": 1}\'')
    }

    const options: CreateIndexesOptions = {}
    if (name) options.name = name
    if (isUnique) options.unique = true
    if (isSparse) options.sparse = true
    if (ttl !== undefined) options.expireAfterSeconds = ttl

    return this.withClient(flags.uri, async (client) => {
      const indexName = await client
        .db(database)
        .collection(collection)
        .createIndex(keys as IndexSpecification, options)

      this.log(`已在 ${database}.${collection} 创建索引 ${indexName}: ${JSON.stringify(keys)}`)

      return {collection, database, indexName}
    })
  }
}
