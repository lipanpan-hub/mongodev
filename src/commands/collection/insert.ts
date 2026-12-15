import {Args} from '@oclif/core'
import {type Document, type InsertManyResult, type InsertOneResult} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonText} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionInsertResult {
  collection: string
  database: string
  insertedCount: number
  insertedIds: unknown
}

export default class CollectionInsert extends BaseDbCommand {
  static aliases = ['c:insert', 'c:i']
  static description = '向集合插入文档, 传对象插入一条, 传对象数组批量插入'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": "foo", "age": 20}\'',
    '<%= config.bin %> <%= command.id %> app users \'[{"name": "foo"}, {"name": "bar"}]\'',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    document: Args.string({description: '要插入的文档, JSON/EJSON; 传数组表示批量插入, 省略时交互填写'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionInsert)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const documentText = await this.resolveRequiredArg(args.document, {
      argName: 'document',
      description: '要插入的文档 (JSON/EJSON, 传数组表示批量插入)',
      isJson: true,
    })

    const payload = parseEjsonText(documentText, 'document 文档')

    return this.withClient(flags.uri, async (client) => {
      const targetCollection = client.db(database).collection(collection)

      // #region 批量插入: 输入是数组
      if (Array.isArray(payload)) {
        const result: InsertManyResult = await targetCollection.insertMany(payload as Document[])
        this.log(`已向 ${database}.${collection} 插入 ${result.insertedCount} 条文档`)
        return {
          collection,
          database,
          insertedCount: result.insertedCount,
          insertedIds: result.insertedIds,
        }
      }
      // #endregion

      // #region 单条插入: 输入是对象
      if (typeof payload !== 'object' || payload === null) {
        this.error('document 必须是 JSON 对象或对象数组')
      }

      const result: InsertOneResult = await targetCollection.insertOne(payload as Document)
      this.log(`已向 ${database}.${collection} 插入 1 条文档, _id=${String(result.insertedId)}`)
      return {
        collection,
        database,
        insertedCount: 1,
        insertedIds: [result.insertedId],
      }
      // #endregion
    })
  }
}
