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
  static aliases = ['c:delete', 'c:rm']
  static description = '按条件删除文档, 默认只删除第一条, 加 --many 删除全部匹配项'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": "foo"}\'',
    '<%= config.bin %> <%= command.id %> app users \'{"age": {"$lt": 18}}\' --many',
    '<%= config.bin %> <%= command.id %> app users \'{}\' --many --force',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    filter: Args.string({description: '过滤条件, JSON/EJSON 对象, 省略时交互填写'}),
  }

  static flags = {
    force: Flags.boolean({description: '确认清空集合(配合空过滤条件和 --many 使用)'}),
    many: Flags.boolean({char: 'm', description: '删除所有匹配的文档(默认只删除第一条)'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionDelete)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const filterText = await this.resolveRequiredArg(args.filter, {
      argName: 'filter',
      defaultValue: '{}',
      description: '过滤条件 (JSON 对象, 回车匹配全部)',
      isJson: true,
    })
    const isMany = await this.resolveGuidedConfirm('是否删除所有匹配的文档 (默认只删除第一条)?', flags.many)

    const filter = parseEjsonObject(filterText || '{}', 'filter 过滤条件')

    // 空过滤 + 批量删除会清空整个集合, 必须显式 --force 二次确认
    const isEmptyFilter = Object.keys(filter).length === 0
    if (isMany && isEmptyFilter && !flags.force) {
      this.error('空过滤条件配合 --many 会清空整个集合, 确认请再加 --force')
    }

    return this.withClient(flags.uri, async (client) => {
      const targetCollection = client.db(database).collection(collection)

      const result: DeleteResult = isMany
        ? await targetCollection.deleteMany(filter as Filter<Document>)
        : await targetCollection.deleteOne(filter as Filter<Document>)

      this.log(`已从 ${database}.${collection} 删除 ${result.deletedCount} 条文档`)

      return {collection, database, deletedCount: result.deletedCount}
    })
  }
}
