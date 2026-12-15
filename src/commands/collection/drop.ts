import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface CollectionDropResult {
  collection: string
  database: string
}

export default class CollectionDrop extends BaseDbCommand {
  static aliases = ['c:drop', 'c:dp']
  static description = '删除整个集合(含全部文档与索引), 必须显式加 --force'
  static examples = ['<%= config.bin %> <%= command.id %> app users --force']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    force: Flags.boolean({description: '确认删除整个集合'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionDrop)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)

    if (!flags.force) {
      this.error(`删除集合 ${database}.${collection} 不可恢复, 确认请再加 --force`)
    }

    return this.withClient(flags.uri, async (client) => {
      const targetDatabase = client.db(database)
      const hasCollection = await targetDatabase.listCollections({name: collection}).hasNext()
      if (!hasCollection) {
        this.error(`集合 ${database}.${collection} 不存在`)
      }

      await targetDatabase.collection(collection).drop()
      this.log(`已删除集合 ${database}.${collection}`)

      return {collection, database}
    })
  }
}
