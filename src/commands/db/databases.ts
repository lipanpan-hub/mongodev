import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {formatBytes} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface DbDatabasesResult {
  databases: {empty: boolean; name: string; sizeOnDisk?: number}[]
  uri: string
}

export default class DbDatabases extends BaseDbCommand {
  static aliases = ['db:ls', 'd:databases', 'd:ls']
  static description = '列出当前连接下所有数据库及其占用的磁盘空间'
  static examples = ['<%= config.bin %> <%= command.id %>', '<%= config.bin %> <%= command.id %> --uri mongodb://localhost:27017']

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {flags} = await this.parse(DbDatabases)

    return this.withClient(flags.uri, async (client, connection) => {
      const {databases} = await client.db('admin').admin().listDatabases()
      const sortedDatabases = [...databases].sort((left, right) => left.name.localeCompare(right.name))

      const nameWidth = Math.max(...sortedDatabases.map((database) => database.name.length), 4)
      this.log(`共 ${sortedDatabases.length} 个数据库 (${connection.maskedUri}):`)
      for (const database of sortedDatabases) {
        const emptyHint = database.empty ? ' (空)' : ''
        const sizeText = formatBytes(database.sizeOnDisk ?? 0)
        this.log(`  ${database.name.padEnd(nameWidth)}  ${sizeText.padStart(10)}${emptyHint}`)
      }

      return {databases: sortedDatabases, uri: connection.maskedUri}
    })
  }
}
