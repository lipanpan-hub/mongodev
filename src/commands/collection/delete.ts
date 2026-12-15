import {Args, Flags} from '@oclif/core'
import {type Document, type Filter, type DeleteResult} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonObject} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionDeleteResult {
  collection: string
  database: string
  deletedCount: number
}

export default class CollectionDelete extends BaseDbCommand {
  static description = '按条件删除文档, 默认只删除第一条, 加 --many 删除全部匹配项'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": "foo"}\'',
    '<%= config.bin %> <%= command.id %> app users \'{"age": {"$lt": 18}}\' --many',
    '<%= config.bin %> <%= command.id %> app users \'{}\' --many --force',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
    filter: Args.string({description: '过滤条件, JSON/EJSON 对象', required: true}),
  }

  static flags = {
    force: Flags.boolean({description: '确认清空集合(配合空过滤条件和 --many 使用)'}),
    many: Flags.boolean({char: 'm', description: '删除所有匹配的文档(默认只删除第一条)'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionDelete)

    const filter = parseEjsonObject(args.filter, 'filter 过滤条件')

    // 空过滤 + 批量删除会清空整个集合, 必须显式 --force 二次确认
    const isEmptyFilter = Object.keys(filter).length === 0
    if (flags.many && isEmptyFilter && !flags.force) {
      this.error('空过滤条件配合 --many 会清空整个集合, 确认请再加 --force')
    }

    return this.withClient(flags.uri, async (client) => {
      const collection = client.db(args.database).collection(args.collection)

      const result: DeleteResult = flags.many
        ? await collection.deleteMany(filter as Filter<Document>)
        : await collection.deleteOne(filter as Filter<Document>)

      this.log(`已从 ${args.database}.${args.collection} 删除 ${result.deletedCount} 条文档`)

      return {collection: args.collection, database: args.database, deletedCount: result.deletedCount}
    })
  }
}
