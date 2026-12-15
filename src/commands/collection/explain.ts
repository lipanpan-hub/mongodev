import {Args, Flags} from '@oclif/core'
import {type Document, type Filter, type FindOptions, type Sort} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {parseEjsonObject} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionExplainResult {
  collection: string
  database: string
  executionStats: Document
  // 执行计划中出现的 stage 列表, 如 ['COLLSCAN']
  stages: string[]
}

export default class CollectionExplain extends BaseDbCommand {
  static aliases = ['c:explain', 'c:ex']
  static description = '查看查询的执行计划(executionStats), 用于判断是否走了索引'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users --filter \'{"age": {"$gte": 18}}\'',
    '<%= config.bin %> <%= command.id %> app users --filter \'{"city": "sh"}\' --sort \'{"age": -1}\'',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    filter: Flags.string({default: '{}', description: '过滤条件, JSON/EJSON 对象'}),
    sort: Flags.string({description: '排序条件, JSON 对象, 如 {"age": -1}'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionExplain)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const filterText = await this.resolveGuidedArg('过滤条件, JSON 对象:', flags.filter, '{}', {isJson: true})
    const sortText = await this.resolveGuidedArg('排序条件, JSON 对象 (回车不排序):', flags.sort, '', {isJson: true})

    const filter = parseEjsonObject(filterText || '{}', 'filter 过滤条件')
    const options: FindOptions = {}
    if (sortText) options.sort = parseEjsonObject(sortText, 'sort 排序条件') as Sort

    return this.withClient(flags.uri, async (client) => {
      const targetCollection = client.db(database).collection(collection)
      // eslint-disable-next-line unicorn/no-array-callback-reference, unicorn/no-array-method-this-argument -- 这是 mongodb 的 find(过滤条件, 选项), 不是 Array#find
      const plan = (await targetCollection.find(filter as Filter<Document>, options).explain('executionStats')) as Document

      const executionStats = (plan.executionStats ?? {}) as Document
      const stages = this.collectStages((plan.queryPlanner as Document | undefined)?.winningPlan)

      this.log(`${database}.${collection} 执行计划:`)
      this.log(`  返回文档: ${executionStats.nReturned ?? 0}`)
      this.log(`  执行耗时: ${executionStats.executionTimeMillis ?? 0}ms`)
      this.log(`  扫描索引键: ${executionStats.totalKeysExamined ?? 0}, 扫描文档: ${executionStats.totalDocsExamined ?? 0}`)
      this.log(`  stage 链路: ${stages.join(' -> ') || 'unknown'}`)

      // 全表扫描是慢查询最常见的原因, 单独提示一句
      if (stages.includes('COLLSCAN')) {
        this.warn('执行计划包含 COLLSCAN(全表扫描), 建议为过滤字段建立索引')
      }

      return {collection, database, executionStats, stages}
    })
  }

  // 递归展开 queryPlanner.winningPlan, 收集每个节点上的 stage 名
  private collectStages(plan: Document | undefined): string[] {
    if (!plan) return []

    const stages: string[] = []
    if (typeof plan.stage === 'string') stages.push(plan.stage)
    stages.push(...this.collectStages(plan.inputStage as Document | undefined))
    for (const inputStage of (plan.inputStages ?? []) as Document[]) {
      stages.push(...this.collectStages(inputStage))
    }

    return stages
  }
}
