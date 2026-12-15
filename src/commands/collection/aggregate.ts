import {Args, Flags} from '@oclif/core'
import {type Document} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonText, stringifyEjson} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionAggregateResult {
  collection: string
  count: number
  database: string
  documents: Document[]
}

export default class CollectionAggregate extends BaseDbCommand {
  static description = '执行聚合管道, 结果以 EJSON 输出'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'[{"$match": {"age": {"$gt": 18}}}, {"$group": {"_id": "$city", "total": {"$sum": 1}}}]\'',
    '<%= config.bin %> <%= command.id %> app users \'[{"$sort": {"age": -1}}]\' --limit 5',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
    pipeline: Args.string({description: '聚合管道, JSON 数组, 每个元素是一个 stage', required: true}),
  }

  static flags = {
    limit: Flags.integer({char: 'l', default: 20, description: '最多返回的文档数, 0 表示不限制'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionAggregate)

    const parsedPipeline = parseEjsonText(args.pipeline, 'pipeline 聚合管道')
    if (!Array.isArray(parsedPipeline)) {
      this.error('pipeline 必须是 JSON 数组, 例如 \'[{"$match": {"age": {"$gt": 18}}}]\'')
    }

    // 末尾补一个 $limit, 避免一次拉回整表结果
    const stages = [...(parsedPipeline as Document[])]
    if (flags.limit > 0) stages.push({$limit: flags.limit})

    return this.withClient(flags.uri, async (client) => {
      const documents = await client.db(args.database).collection(args.collection).aggregate(stages).toArray()

      this.log(`${args.database}.${args.collection} 聚合结果 ${documents.length} 条:`)
      this.log(stringifyEjson(documents))

      return {collection: args.collection, count: documents.length, database: args.database, documents}
    })
  }
}
