import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {type ProfilingStatus, readProfilingStatus, setProfilingLevel} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface ProfilerDisableResult extends ProfilingStatus {
  database: string
}

export default class ProfilerDisable extends BaseDbCommand {
  static aliases = ['p:disable', 'p:off']
  static description = '关闭数据库 profiler(级别归零), 保留已有的 system.profile 记录'
  static examples = ['<%= config.bin %> <%= command.id %> app']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(ProfilerDisable)

    const database = await this.resolveDatabaseName(args.database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const targetDatabase = client.db(database)
      await setProfilingLevel(targetDatabase, 0)

      const status = await readProfilingStatus(targetDatabase)
      this.log(`数据库 ${database} 的 profiler 已关闭`)

      return {database, ...status}
    })
  }
}
