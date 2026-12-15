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
  static aliases = ['c:aggregate', 'c:agg']
  static description = '执行聚合管道, 结果以 EJSON 输出'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'[{"$match": {"age": {"$gt": 18}}}, {"$group": {"_id": "$city", "total": {"$sum": 1}}}]\'',
    '<%= config.bin %> <%= command.id %> app users \'[{"$sort": {"age": -1}}]\' --limit 5',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    pipeline: Args.string({description: '聚合管道, JSON 数组, 每个元素是一个 stage, 省略时交互填写'}),
  }

  static flags = {
    limit: Flags.integer({char: 'l', default: 20, description: '最多返回的文档数, 0 表示不限制'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionAggregate)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const pipelineText = await this.resolveRequiredArg(args.pipeline, {
      argName: 'pipeline',
      defaultValue: '[]',
      description: '聚合管道 (JSON 数组, 如 [{"$match": {"age": {"$gt": 18}}}])',
      isJson: true,
    })
    const limit = await this.resolveGuidedNumber('最多返回的文档数 (0 表示不限制):', flags.limit, 20)

    const parsedPipeline = parseEjsonText(pipelineText, 'pipeline 聚合管道')
    if (!Array.isArray(parsedPipeline)) {
      this.error('pipeline 必须是 JSON 数组, 例如 \'[{"$match": {"age": {"$gt": 18}}}]\'')
    }

    // 末尾补一个 $limit, 避免一次拉回整表结果
    const stages = [...(parsedPipeline as Document[])]
    if (limit > 0) stages.push({$limit: limit})

    return this.withClient(flags.uri, async (client) => {
      const documents = await client.db(database).collection(collection).aggregate(stages).toArray()

      this.log(`${database}.${collection} 聚合结果 ${documents.length} 条:`)
      this.log(stringifyEjson(documents))

      return {collection, count: documents.length, database, documents}
    })
  }
}
