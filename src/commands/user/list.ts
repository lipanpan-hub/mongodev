import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {formatRoles, type MongoRoleInfo} from '../../lib/mongo/index.js'

// usersInfo 返回体中本命令关心的字段
interface UserInfoSubset {
  db: string
  roles?: MongoRoleInfo[]
  user: string
}

// --json 模式下 data 字段的结构
export interface UserListResult {
  count: number
  // 角色已格式化为 role@db
  users: {database: string; roles: string[]; username: string}[]
}

export default class UserList extends BaseDbCommand {
  static aliases = ['user:ls', 'u:list', 'u:ls']
  static description = '列出指定数据库的用户, 加 --all 列出所有数据库的用户'
  static examples = ['<%= config.bin %> <%= command.id %> app', '<%= config.bin %> <%= command.id %> admin --all']

  static args = {
    database: Args.string({description: '要查询的数据库名, 省略时交互选择'}),
  }

  static flags = {
    all: Flags.boolean({char: 'a', description: '列出所有数据库上的用户'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserList)

    const database = await this.resolveDatabaseName(args.database, flags.uri)

    return this.withClient(flags.uri, async (client) => {
      const rawResult = (await client
        .db(database)
        .command({usersInfo: flags.all ? {forAllDBs: true} : 1})) as {users?: UserInfoSubset[]}

      const users = (rawResult.users ?? []).map((userInfo) => ({
        database: userInfo.db,
        roles: formatRoles(userInfo.roles),
        username: userInfo.user,
      }))

      if (users.length === 0) {
        this.log('没有查询到用户')
        return {count: 0, users}
      }

      this.log(`共 ${users.length} 个用户:`)
      for (const user of users) {
        const rolesText = user.roles.length > 0 ? user.roles.join(', ') : '(无角色)'
        this.log(`  ${user.username}@${user.database}  ${rolesText}`)
      }

      return {count: users.length, users}
    })
  }
}
