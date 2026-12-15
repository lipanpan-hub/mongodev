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
  static aliases = ['p:slow', 'p:s']
  static description = '查看 system.profile 记录的慢操作, 按时间倒序'
  static examples = [
    '<%= config.bin %> <%= command.id %> app',
    '<%= config.bin %> <%= command.id %> app --min-millis 100 --limit 50',
    '<%= config.bin %> <%= command.id %> app --collection users --since 30 --op query',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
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

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    // 引导模式下依次确认集合、耗时、操作类型、时间范围与条数
    const collection = await this.resolveGuidedArg('只看指定集合 (回车不限):', flags.collection, '')
    const minMillis = await this.resolveGuidedNumber('只看耗时不低于该毫秒数的操作 (回车不限):', flags['min-millis'])
    const op = this.isGuidedInteraction
      ? await this.picker.selectOne('只看指定操作类型:', [
          {name: '不限', value: ''},
          {name: 'query', value: 'query'},
          {name: 'insert', value: 'insert'},
          {name: 'update', value: 'update'},
          {name: 'remove', value: 'remove'},
          {name: 'command', value: 'command'},
        ])
      : flags.op
    const since = await this.resolveGuidedNumber('只看最近多少分钟内的记录 (回车不限):', flags.since)
    const limit = await this.resolveGuidedNumber('最多返回条数 (0 表示不限制):', flags.limit, 20)

    const filter = buildSlowQueryFilter(database, {
      collection: collection || undefined,
      minMillis,
      op: op || undefined,
      sinceMinutes: since,
    })

    return this.withClient(flags.uri, async (client) => {
      const operations = await findSlowOperations(client.db(database), filter, limit)

      if (operations.length === 0) {
        this.log('没有匹配的 profiler 记录 (确认 profiler 已开启, 且过滤条件不过严)')
        return {count: 0, database, operations}
      }

      this.log(`命中 ${operations.length} 条 profiler 记录:`)
      for (const operation of operations) {
        this.log(`  ${formatProfileDoc(operation)}`)
      }

      return {count: operations.length, database, operations}
    })
  }
}
