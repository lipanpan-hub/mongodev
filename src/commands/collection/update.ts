import {Args, Flags} from '@oclif/core'
import {type Document, type Filter, type UpdateFilter, type UpdateResult} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonObject} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionUpdateResult {
  collection: string
  database: string
  matchedCount: number
  modifiedCount: number
  upsertedId: unknown
}

export default class CollectionUpdate extends BaseDbCommand {
  static description = '按条件更新文档, 默认只更新第一条, 加 --many 更新全部匹配项'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": "foo"}\' \'{"$set": {"age": 21}}\'',
    '<%= config.bin %> <%= command.id %> app users \'{"age": {"$lt": 18}}\' \'{"$set": {"minor": true}}\' --many',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
    filter: Args.string({description: '过滤条件, JSON/EJSON 对象', required: true}),
    update: Args.string({description: '更新文档, 需使用 $set/$inc 等更新操作符', required: true}),
  }

  static flags = {
    many: Flags.boolean({char: 'm', description: '更新所有匹配的文档(默认只更新第一条)'}),
    upsert: Flags.boolean({description: '没有匹配文档时插入一条新文档'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionUpdate)

    const filter = parseEjsonObject(args.filter, 'filter 过滤条件')
    const update = parseEjsonObject(args.update, 'update 更新文档')

    return this.withClient(flags.uri, async (client) => {
      const collection = client.db(args.database).collection(args.collection)
      const updateOptions = {upsert: flags.upsert}

      const result: UpdateResult = flags.many
        ? await collection.updateMany(filter as Filter<Document>, update as UpdateFilter<Document>, updateOptions)
        : await collection.updateOne(filter as Filter<Document>, update as UpdateFilter<Document>, updateOptions)

      const hasUpsertedId = result.upsertedId !== null && result.upsertedId !== undefined
      const upsertedHint = hasUpsertedId ? `, 新插入 _id=${String(result.upsertedId)}` : ''
      this.log(`匹配 ${result.matchedCount} 条, 修改 ${result.modifiedCount} 条${upsertedHint}`)

      return {
        collection: args.collection,
        database: args.database,
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount,
        upsertedId: result.upsertedId ?? null,
      }
    })
  }
}
