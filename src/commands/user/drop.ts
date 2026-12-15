import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// --json 模式下 data 字段的结构
export interface UserDropResult {
  database: string
  username: string
}

export default class UserDrop extends BaseDbCommand {
  static description = '删除指定数据库上的用户, 必须显式加 --force'
  static examples = ['<%= config.bin %> <%= command.id %> app appUser --force']

  static args = {
    database: Args.string({description: '用户所属的数据库(认证库)', required: true}),
    username: Args.string({description: '要删除的用户名', required: true}),
  }

  static flags = {
    force: Flags.boolean({description: '确认删除该用户'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserDrop)

    if (!flags.force) {
      this.error(`删除用户 ${args.username} 后需要重新创建并设置密码, 确认请再加 --force`)
    }

    return this.withClient(flags.uri, async (client) => {
      await client.db(args.database).command({dropUser: args.username})

      this.log(`已删除数据库 ${args.database} 上的用户 ${args.username}`)

      return {database: args.database, username: args.username}
    })
  }
}
