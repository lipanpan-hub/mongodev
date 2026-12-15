import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {readProfilingStatus} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface ProfilerClearResult {
  database: string
  // 本次是否真的删掉了 system.profile
  isCleared: boolean
}

export default class ProfilerClear extends BaseDbCommand {
  static description = '清空 system.profile 中的历史记录(需先关闭 profiler)'
  static examples = ['<%= config.bin %> <%= command.id %> app']

  static args = {
    database: Args.string({description: '数据库名', required: true}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(ProfilerClear)

    return this.withClient(flags.uri, async (client) => {
      const database = client.db(args.database)

      // profiling 开启时 MongoDB 不允许删除 system.profile, 先给出可执行的提示
      const status = await readProfilingStatus(database)
      if (status.level !== 0) {
        this.error(`数据库 ${args.database} 的 profiler 正在运行, 请先执行 "mgd profiler disable ${args.database}" 再清空`)
      }

      const hasProfileCollection = await database.listCollections({name: 'system.profile'}).hasNext()
      if (!hasProfileCollection) {
        this.log(`数据库 ${args.database} 中没有 system.profile 记录, 无需清空`)
        return {database: args.database, isCleared: false}
      }

      await database.collection('system.profile').drop()
      this.log(`已清空数据库 ${args.database} 的 system.profile 记录`)

      return {database: args.database, isCleared: true}
    })
  }
}
