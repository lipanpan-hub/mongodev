import {Args} from '@oclif/core'
import {type IndexDescriptionInfo} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface CollectionIndexesResult {
  collection: string
  database: string
  indexes: IndexDescriptionInfo[]
}

export default class CollectionIndexes extends BaseDbCommand {
  static description = '列出指定集合的所有索引'
  static examples = ['<%= config.bin %> <%= command.id %> app users']

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionIndexes)

    return this.withClient(flags.uri, async (client) => {
      const indexes = await client.db(args.database).collection(args.collection).indexes()

      this.log(`${args.database}.${args.collection} 共 ${indexes.length} 个索引:`)
      for (const index of indexes) {
        const uniqueHint = index.unique ? ' (唯一)' : ''
        this.log(`  ${index.name}: ${JSON.stringify(index.key)}${uniqueHint}`)
      }

      return {collection: args.collection, database: args.database, indexes}
    })
  }
}
