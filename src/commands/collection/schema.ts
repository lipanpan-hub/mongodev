import {Args, Flags} from '@oclif/core'
import {type Document} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {inferSchema, type InferredField, stringifyEjson} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionSchemaResult {
  collection: string
  database: string
  fields: InferredField[]
  sampled: number
  validator: Document | null
}

export default class CollectionSchema extends BaseDbCommand {
  static aliases = ['c:schema', 'c:s']
  static description = '查看集合结构: 已配置的 validator(JSON Schema) 与采样文档推断的字段类型、出现率'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users',
    '<%= config.bin %> <%= command.id %> app users --sample 500',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    sample: Flags.integer({char: 's', default: 1000, description: '采样文档数, 用于推断字段结构, 0 表示不采样'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionSchema)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const sampleSize = await this.resolveGuidedNumber('采样文档数, 用于推断字段结构:', flags.sample, 100)

    return this.withClient(flags.uri, async (client) => {
      const targetDb = client.db(database)

      // #region 读取 validator
      const [collectionInfo] = await targetDb.listCollections({name: collection}, {nameOnly: false}).toArray()
      const validator = (collectionInfo?.options as {validator?: Document} | undefined)?.validator ?? null
      // #endregion

      // #region 采样推断字段结构
      const documents =
        sampleSize > 0
          ? await targetDb
              .collection(collection)
              .aggregate([{$sample: {size: sampleSize}}])
              .toArray()
          : []
      const {fields, sampled} = inferSchema(documents as Record<string, unknown>[])
      // #endregion

      // #region 输出
      if (validator) {
        this.log(`${database}.${collection} 的 validator:`)
        this.log(stringifyEjson(validator))
      } else {
        this.log(`${database}.${collection} 未配置 validator`)
      }

      if (sampled === 0) {
        this.log('采样 0 条文档, 无法推断字段结构')
      } else {
        this.log(`采样 ${sampled} 条文档, 推断出 ${fields.length} 个字段路径:`)
        const pathWidth = Math.max(0, ...fields.map((field) => field.path.length))
        for (const field of fields) {
          this.log(`  ${field.path.padEnd(pathWidth)}  ${field.types.join(' | ')}  ${field.coverage}%`)
        }
      }
      // #endregion

      return {collection, database, fields, sampled, validator}
    })
  }
}
