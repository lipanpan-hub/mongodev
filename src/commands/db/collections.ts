import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface DbCollectionsResult {
  collections: string[]
  database: string
}

export default class DbCollections extends BaseDbCommand {
  static aliases = ['db:collections:ls']
  static description = '列出指定数据库下的所有集合'
  static examples = [
    '<%= config.bin %> <%= command.id %> app',
    '<%= config.bin %> <%= command.id %> app --uri mongodb://localhost:27017',
  ]

  static args = {
    database: Args.string({description: '要查看的数据库名', required: true}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(DbCollections)

    return this.withClient(flags.uri, async (client) => {
      const collections = await client.db(args.database).listCollections({}, {nameOnly: true}).toArray()
      const names = collections.map((collection) => collection.name).sort((left, right) => left.localeCompare(right))

      if (names.length === 0) {
        this.log(`数据库 ${args.database} 下没有集合`)
        return {collections: [], database: args.database}
      }

      this.log(`数据库 ${args.database} 下共 ${names.length} 个集合:`)
      for (const name of names) {
        this.log(`  ${name}`)
      }

      return {collections: names, database: args.database}
    })
  }
}
