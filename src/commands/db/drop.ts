import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface DbDropResult {
  database: string
}

export default class DbDrop extends BaseDbCommand {
  static aliases = ['d:drop', 'd:dp']
  static description = '删除整个数据库(含全部集合), 必须显式加 --force'
  static examples = ['<%= config.bin %> <%= command.id %> app --force']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
  }

  static flags = {
    force: Flags.boolean({description: '确认删除整个数据库'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(DbDrop)

    const database = await this.resolveDatabaseName(args.database, flags.uri)

    if (!flags.force) {
      this.error(`删除数据库 ${database} 不可恢复, 确认请再加 --force`)
    }

    return this.withClient(flags.uri, async (client) => {
      const isDropped = await client.db(database).dropDatabase()
      if (!isDropped) {
        this.error(`数据库 ${database} 不存在`)
      }

      this.log(`已删除数据库 ${database}`)

      return {database}
    })
  }
}
