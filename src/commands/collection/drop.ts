import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface CollectionDropResult {
  collection: string
  database: string
}

export default class CollectionDrop extends BaseDbCommand {
  static description = '删除整个集合(含全部文档与索引), 必须显式加 --force'
  static examples = ['<%= config.bin %> <%= command.id %> app users --force']

  static args = {
    database: Args.string({description: '数据库名', required: true}),
    collection: Args.string({description: '集合名', required: true}),
  }

  static flags = {
    force: Flags.boolean({description: '确认删除整个集合'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionDrop)

    if (!flags.force) {
      this.error(`删除集合 ${args.database}.${args.collection} 不可恢复, 确认请再加 --force`)
    }

    return this.withClient(flags.uri, async (client) => {
      const database = client.db(args.database)
      const hasCollection = await database.listCollections({name: args.collection}).hasNext()
      if (!hasCollection) {
        this.error(`集合 ${args.database}.${args.collection} 不存在`)
      }

      await database.collection(args.collection).drop()
      this.log(`已删除集合 ${args.database}.${args.collection}`)

      return {collection: args.collection, database: args.database}
    })
  }
}
