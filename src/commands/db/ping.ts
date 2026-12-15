import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface DbPingResult {
  // ping 命令往返耗时(毫秒)
  latencyMs: number
  serverVersion: string
  // 已隐藏密码的连接串
  uri: string
}

export default class DbPing extends BaseDbCommand {
  static aliases = ['d:ping', 'd:pg']
  static description = '测试 MongoDB 连接是否可用, 并返回服务端版本与往返延迟'
  static examples = [
    '<%= config.bin %> <%= command.id %>',
    '<%= config.bin %> <%= command.id %> --uri mongodb://localhost:27017',
  ]

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {flags} = await this.parse(DbPing)

    return this.withClient(flags.uri, async (client, connection) => {
      const startedAtMs = performance.now()
      await client.db('admin').command({ping: 1})
      const latencyMs = Math.round(performance.now() - startedAtMs)

      const buildInfo = (await client.db('admin').command({buildInfo: 1})) as {version?: string}
      const serverVersion = buildInfo.version ?? 'unknown'

      this.log(`连接成功: ${connection.maskedUri} (服务端版本 ${serverVersion}, 延迟 ${latencyMs}ms)`)
      return {latencyMs, serverVersion, uri: connection.maskedUri}
    })
  }
}
