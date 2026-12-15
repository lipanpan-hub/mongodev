import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {type MongoRoleInput, parseRolesArg} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface UserRevokeResult {
  database: string
  roles: MongoRoleInput[]
  username: string
}

export default class UserRevoke extends BaseDbCommand {
  static aliases = ['u:revoke', 'u:rv']
  static description = '撤销用户的指定角色(不影响其他角色)'
  static examples = ['<%= config.bin %> <%= command.id %> app appUser \'[{"role": "readWrite", "db": "app"}]\'']

  static args = {
    database: Args.string({description: '用户所属的数据库(认证库), 省略时交互选择'}),
    username: Args.string({description: '用户名, 省略时交互选择'}),
    roles: Args.string({description: '要撤销的角色, JSON 数组, 省略时交互填写'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserRevoke)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const username = await this.resolveUsername(args.username, database, flags.uri)
    const rolesText = await this.resolveRequiredArg(args.roles, {
      argName: 'roles',
      description: '要撤销的角色 (JSON 数组, 如 [{"role": "readWrite", "db": "app"}])',
      isJson: true,
    })

    const roles = parseRolesArg(rolesText, 'roles 角色列表')

    return this.withClient(flags.uri, async (client) => {
      await client.db(database).command({revokeRolesFromUser: username, roles})

      this.log(`已撤销用户 ${username}@${database} 的角色: ${rolesText}`)

      return {database, roles, username}
    })
  }
}
