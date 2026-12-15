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
  static aliases = ['c:update', 'c:u']
  static description = '按条件更新文档, 默认只更新第一条, 加 --many 更新全部匹配项'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"name": "foo"}\' \'{"$set": {"age": 21}}\'',
    '<%= config.bin %> <%= command.id %> app users \'{"age": {"$lt": 18}}\' \'{"$set": {"minor": true}}\' --many',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    filter: Args.string({description: '过滤条件, JSON/EJSON 对象, 省略时交互填写'}),
    update: Args.string({description: '更新文档, 需使用 $set/$inc 等更新操作符, 省略时交互填写'}),
  }

  static flags = {
    many: Flags.boolean({char: 'm', description: '更新所有匹配的文档(默认只更新第一条)'}),
    upsert: Flags.boolean({description: '没有匹配文档时插入一条新文档'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionUpdate)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const filterText = await this.resolveRequiredArg(args.filter, {
      argName: 'filter',
      defaultValue: '{}',
      description: '过滤条件 (JSON 对象, 回车匹配第一条)',
      isJson: true,
    })
    const updateText = await this.resolveRequiredArg(args.update, {
      argName: 'update',
      description: '更新文档 (需含 $set/$inc 等操作符, 如 {"$set": {"age": 21}})',
      isJson: true,
    })
    const isMany = await this.resolveGuidedConfirm('是否更新所有匹配的文档 (默认只更新第一条)?', flags.many)
    const isUpsert = await this.resolveGuidedConfirm('没有匹配文档时是否插入一条新文档?', flags.upsert)

    const filter = parseEjsonObject(filterText || '{}', 'filter 过滤条件')
    const update = parseEjsonObject(updateText, 'update 更新文档')

    return this.withClient(flags.uri, async (client) => {
      const targetCollection = client.db(database).collection(collection)
      const updateOptions = {upsert: isUpsert}

      const result: UpdateResult = isMany
        ? await targetCollection.updateMany(filter as Filter<Document>, update as UpdateFilter<Document>, updateOptions)
        : await targetCollection.updateOne(filter as Filter<Document>, update as UpdateFilter<Document>, updateOptions)

      const hasUpsertedId = result.upsertedId !== null && result.upsertedId !== undefined
      const upsertedHint = hasUpsertedId ? `, 新插入 _id=${String(result.upsertedId)}` : ''
      this.log(`匹配 ${result.matchedCount} 条, 修改 ${result.modifiedCount} 条${upsertedHint}`)

      return {
        collection,
        database,
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount,
        upsertedId: result.upsertedId ?? null,
      }
    })
  }
}
