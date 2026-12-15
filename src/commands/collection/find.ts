import {Args, Flags} from '@oclif/core'
import {type Document, type Filter, type FindOptions, type Sort} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonObject, stringifyEjson} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionFindResult {
  collection: string
  count: number
  database: string
  documents: Document[]
}

export default class CollectionFind extends BaseDbCommand {
  static aliases = ['c:find', 'c:f']
  static description = '按条件查询集合中的文档, 结果以 EJSON 输出'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users',
    '<%= config.bin %> <%= command.id %> app users --filter \'{"name": "foo"}\' --limit 5',
    '<%= config.bin %> <%= command.id %> app users --sort \'{"createdAt": -1}\' --projection \'{"name": 1}\'',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    filter: Flags.string({default: '{}', description: '过滤条件, JSON/EJSON 对象, 如 {"age": {"$gt": 18}}'}),
    limit: Flags.integer({char: 'l', default: 10, description: '最多返回的文档数, 0 表示不限制'}),
    projection: Flags.string({description: '字段投影, JSON 对象, 如 {"name": 1, "_id": 0}'}),
    sort: Flags.string({description: '排序条件, JSON 对象, 如 {"createdAt": -1}'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionFind)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    // 引导模式下依次确认常用可选项, 已显式传参时不会重复询问
    const filterText = await this.resolveGuidedArg('过滤条件, JSON 对象:', flags.filter, '{}', {isJson: true})
    const limit = await this.resolveGuidedNumber('最多返回的文档数 (0 表示不限制):', flags.limit, 10)
    const sortText = await this.resolveGuidedArg('排序条件, JSON 对象 (回车不排序):', flags.sort, '', {isJson: true})
    const projectionText = await this.resolveGuidedArg('字段投影, JSON 对象 (回车返回全部字段):', flags.projection, '', {
      isJson: true,
    })

    const filter = parseEjsonObject(filterText || '{}', 'filter 过滤条件')
    const options: FindOptions = {}
    if (limit > 0) options.limit = limit
    if (sortText) options.sort = parseEjsonObject(sortText, 'sort 排序条件') as Sort
    if (projectionText) options.projection = parseEjsonObject(projectionText, 'projection 字段投影')

    return this.withClient(flags.uri, async (client) => {
      const targetCollection = client.db(database).collection(collection)
      // eslint-disable-next-line unicorn/no-array-callback-reference, unicorn/no-array-method-this-argument -- 这里是 mongodb 的 find(过滤条件, 选项), 不是 Array#find
      const documents = await targetCollection.find(filter as Filter<Document>, options).toArray()

      if (documents.length === 0) {
        this.log(`${database}.${collection} 中没有匹配的文档`)
      } else {
        this.log(`${database}.${collection} 命中 ${documents.length} 条文档:`)
        this.log(stringifyEjson(documents))
      }

      return {collection, count: documents.length, database, documents}
    })
  }
}
