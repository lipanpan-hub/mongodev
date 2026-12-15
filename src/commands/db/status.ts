import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {formatBytes} from '../../lib/mongo/index.js'

// serverStatus 返回体中本命令关心的字段
interface ServerStatusSubset {
  connections?: {available?: number; current?: number}
  host?: string
  mem?: {resident?: number}
  opcounters?: Record<string, number>
  repl?: {setName?: string}
  uptime?: number
  version?: string
}

// --json 模式下 data 字段的结构
export interface DbStatusResult {
  availableConnections: number
  currentConnections: number
  host: string
  opcounters: Record<string, number>
  replicaSetName: string
  residentMemoryBytes: number
  uptimeSeconds: number
  version: string
}

export default class DbStatus extends BaseDbCommand {
  static aliases = ['d:status', 'd:st']
  static description = '查看 MongoDB 服务端运行状态: 版本、运行时长、连接数、内存与读写计数'
  static examples = ['<%= config.bin %> <%= command.id %>']

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {flags} = await this.parse(DbStatus)

    return this.withClient(flags.uri, async (client) => {
      const status = (await client.db('admin').command({serverStatus: 1})) as ServerStatusSubset

      const result: DbStatusResult = {
        availableConnections: status.connections?.available ?? 0,
        currentConnections: status.connections?.current ?? 0,
        host: status.host ?? 'unknown',
        opcounters: status.opcounters ?? {},
        replicaSetName: status.repl?.setName ?? '',
        // serverStatus 的 mem.resident 单位是 MB
        residentMemoryBytes: (status.mem?.resident ?? 0) * 1024 * 1024,
        uptimeSeconds: status.uptime ?? 0,
        version: status.version ?? 'unknown',
      }

      const opcounters = ['insert', 'query', 'update', 'delete']
        .map((name) => `${name}=${result.opcounters[name] ?? 0}`)
        .join(' ')

      this.log(`主机: ${result.host}`)
      this.log(`版本: ${result.version}`)
      this.log(`运行时长: ${this.formatUptime(result.uptimeSeconds)}`)
      this.log(`连接数: ${result.currentConnections} (可用 ${result.availableConnections})`)
      this.log(`常驻内存: ${formatBytes(result.residentMemoryBytes)}`)
      this.log(`读写计数: ${opcounters}`)
      if (result.replicaSetName) this.log(`副本集: ${result.replicaSetName}`)

      return result
    })
  }

  // 把秒数格式化成 "x 天 y 小时 z 分" 的可读时长
  private formatUptime(totalSeconds: number): string {
    const days = Math.floor(totalSeconds / 86_400)
    const hours = Math.floor((totalSeconds % 86_400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    return `${days} 天 ${hours} 小时 ${minutes} 分`
  }
}
