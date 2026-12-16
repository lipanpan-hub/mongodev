import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../../lib/base-db-command.js'
import {type CommandResult} from '../../../lib/base-command.js'
import {unsetCollectionValidation} from '../../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionValidatorUnsetResult {
  collection: string
  database: string
}

export default class CollectionValidatorUnset extends BaseDbCommand {
  static aliases = ['c:validator:unset', 'c:vu']
  static description = '清除集合的 validator, 之后写入不再受校验规则约束(校验器可随时用 set 重新加回)'
  static examples = ['<%= config.bin %> <%= command.id %> app users']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionValidatorUnset)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      await unsetCollectionValidation(client.db(database), collection)

      this.log(`已清除 ${database}.${collection} 的 validator`)

      return {collection, database}
    })
  }
}
