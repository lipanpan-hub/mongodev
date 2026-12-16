import {Args} from '@oclif/core'
import {type Document} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../../lib/base-db-command.js'
import {type CommandResult} from '../../../lib/base-command.js'
import {type CollectionValidation, readCollectionValidation, stringifyEjson} from '../../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionValidatorResult extends CollectionValidation {
  collection: string
  database: string
  validator: Document | null
}

export default class CollectionValidator extends BaseDbCommand {
  static aliases = ['c:validator', 'c:val']
  static description = '查看集合的 validator(JSON Schema 或查询校验器) 以及 validationLevel、validationAction'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users',
    '<%= config.bin %> <%= command.id %> app users --uri mongodb://localhost:27017',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionValidator)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const validation = await readCollectionValidation(client.db(database), collection)

      // #region 输出
      if (validation.validator) {
        this.log(`${database}.${collection} 的 validator:`)
        this.log(stringifyEjson(validation.validator))
      } else {
        this.log(`${database}.${collection} 未配置 validator`)
      }

      this.log(`validationLevel: ${validation.validationLevel}`)
      this.log(`validationAction: ${validation.validationAction}`)
      // #endregion

      return {collection, database, ...validation}
    })
  }
}
