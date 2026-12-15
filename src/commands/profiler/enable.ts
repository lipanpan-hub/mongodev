import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {
  describeProfilingLevel,
  parseEjsonObject,
  type ProfilingLevel,
  type ProfilingStatus,
  readProfilingStatus,
  type SetProfilingOptions,
  setProfilingLevel,
} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface ProfilerEnableResult extends ProfilingStatus {
  database: string
  description: string
}

export default class ProfilerEnable extends BaseDbCommand {
  static description = '开启数据库 profiler, 可指定级别、慢操作阈值与采样率'
  static examples = [
    '<%= config.bin %> <%= command.id %> app',
    '<%= config.bin %> <%= command.id %> app --level 2',
    '<%= config.bin %> <%= command.id %> app --slow-ms 50 --sample-rate 0.5',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
  }

  static flags = {
    filter: Flags.string({description: '只记录匹配该条件的操作, JSON/EJSON 对象'}),
    level: Flags.integer({char: 'l', default: 1, description: '1 只记录慢操作, 2 记录所有操作'}),
    'sample-rate': Flags.string({description: '采样率 0~1, 1 表示全量记录(默认沿用服务端当前值)'}),
    'slow-ms': Flags.integer({char: 's', description: '慢操作阈值(毫秒), 省略时沿用服务端当前值'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(ProfilerEnable)

    if (flags.level !== 1 && flags.level !== 2) {
      this.error('--level 只能是 1 (只记录慢操作) 或 2 (记录所有操作)')
    }

    const setOptions: SetProfilingOptions = {}
    if (flags['slow-ms'] !== undefined) setOptions.slowMs = flags['slow-ms']
    if (flags.filter) setOptions.filter = parseEjsonObject(flags.filter, 'filter 过滤条件')
    if (flags['sample-rate']) setOptions.sampleRate = this.parseSampleRate(flags['sample-rate'])

    return this.withClient(flags.uri, async (client) => {
      await setProfilingLevel(client.db(args.database), flags.level as ProfilingLevel, setOptions)

      const status = await readProfilingStatus(client.db(args.database))
      const description = describeProfilingLevel(status.level)
      this.log(`数据库 ${args.database} 的 profiler 已开启: ${description}`)
      this.log(`慢操作阈值 slowMs: ${status.slowMs}, 采样率 sampleRate: ${status.sampleRate}`)

      return {database: args.database, description, ...status}
    })
  }

  // 采样率必须落在 0~1 之间, 否则 MongoDB 会拒绝写入
  private parseSampleRate(text: string): number {
    const sampleRate = Number(text)
    if (!Number.isFinite(sampleRate) || sampleRate < 0 || sampleRate > 1) {
      this.error('--sample-rate 必须是 0 到 1 之间的数字')
    }

    return sampleRate
  }
}
