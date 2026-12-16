import {Args} from '@oclif/core'
import {type IndexDescriptionInfo} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../../lib/base-db-command.js'
import {type CommandResult} from '../../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface CollectionIndexesResult {
  collection: string
  database: string
  indexes: IndexDescriptionInfo[]
}

export default class CollectionIndex extends BaseDbCommand {
  static aliases = ['collection:indexes', 'c:indexes', 'c:idx']
  static description = '列出指定集合的所有索引'
  static examples = ['<%= config.bin %> <%= command.id %> app users']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionIndex)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const indexes = await client.db(database).collection(collection).indexes()

      this.log(`${database}.${collection} 共 ${indexes.length} 个索引:`)
      for (const index of indexes) {
        const uniqueHint = index.unique ? ' (唯一)' : ''
        this.log(`  ${index.name}: ${JSON.stringify(index.key)}${uniqueHint}`)
      }

      return {collection, database, indexes}
    })
  }
}
