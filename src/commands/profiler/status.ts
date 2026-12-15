import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {describeProfilingLevel, type ProfilingStatus, readProfilingStatus} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface ProfilerStatusResult extends ProfilingStatus {
  database: string
  description: string
}

export default class ProfilerStatus extends BaseDbCommand {
  static aliases = ['p:status', 'p:st']
  static description = '查看数据库 profiler 状态: 级别、慢操作阈值与采样率'
  static examples = ['<%= config.bin %> <%= command.id %> app']

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(ProfilerStatus)

    const database = await this.resolveDatabaseName(args.database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const status = await readProfilingStatus(client.db(database))
      const description = describeProfilingLevel(status.level)

      this.log(`数据库 ${database} 的 profiler: ${description}`)
      this.log(`慢操作阈值 slowMs: ${status.slowMs}`)
      this.log(`采样率 sampleRate: ${status.sampleRate}`)

      return {database, description, ...status}
    })
  }
}
