import {Args, Flags} from '@oclif/core'
import {type Document} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {buildSlowQueryFilter, findSlowOperations, formatProfileDoc} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface ProfilerSlowResult {
  count: number
  database: string
  operations: Document[]
}

export default class ProfilerSlow extends BaseDbCommand {
  static description = '查看 system.profile 记录的慢操作, 按时间倒序'
  static examples = [
    '<%= config.bin %> <%= command.id %> app',
    '<%= config.bin %> <%= command.id %> app --min-millis 100 --limit 50',
    '<%= config.bin %> <%= command.id %> app --collection users --since 30 --op query',
  ]

  static args = {
    database: Args.string({description: '数据库名', required: true}),
  }

  static flags = {
    collection: Flags.string({description: '只看指定集合上的操作'}),
    limit: Flags.integer({char: 'l', default: 20, description: '最多返回条数, 0 表示不限制'}),
    'min-millis': Flags.integer({description: '只看耗时不低于该毫秒数的操作'}),
    op: Flags.string({description: '只看指定操作类型, 如 query/insert/update/remove/command'}),
    since: Flags.integer({description: '只看最近多少分钟内产生的记录'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(ProfilerSlow)

    const filter = buildSlowQueryFilter(args.database, {
      collection: flags.collection,
      minMillis: flags['min-millis'],
      op: flags.op,
      sinceMinutes: flags.since,
    })

    return this.withClient(flags.uri, async (client) => {
      const operations = await findSlowOperations(client.db(args.database), filter, flags.limit)

      if (operations.length === 0) {
        this.log('没有匹配的 profiler 记录 (确认 profiler 已开启, 且过滤条件不过严)')
        return {count: 0, database: args.database, operations}
      }

      this.log(`命中 ${operations.length} 条 profiler 记录:`)
      for (const operation of operations) {
        this.log(`  ${formatProfileDoc(operation)}`)
      }

      return {count: operations.length, database: args.database, operations}
    })
  }
}
