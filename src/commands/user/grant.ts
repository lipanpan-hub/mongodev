import {Args} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {type MongoRoleInput, parseRolesArg} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface UserGrantResult {
  database: string
  roles: MongoRoleInput[]
  username: string
}

export default class UserGrant extends BaseDbCommand {
  static aliases = ['u:grant', 'u:g']
  static description = '给用户追加角色(不会覆盖已有角色)'
  static examples = [
    '<%= config.bin %> <%= command.id %> app appUser \'["read"]\'',
    '<%= config.bin %> <%= command.id %> app appUser \'[{"role": "readWrite", "db": "other"}]\'',
  ]

  static args = {
    database: Args.string({description: '用户所属的数据库(认证库), 省略时交互选择'}),
    username: Args.string({description: '用户名, 省略时交互选择'}),
    roles: Args.string({description: '要追加的角色, JSON 数组, 省略时交互填写'}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserGrant)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const username = await this.resolveUsername(args.username, database, flags.uri)
    const rolesText = await this.resolveRequiredArg(args.roles, {
      argName: 'roles',
      description: '要追加的角色 (JSON 数组, 如 ["read"])',
      isJson: true,
    })

    const roles = parseRolesArg(rolesText, 'roles 角色列表')

    return this.withClient(flags.uri, async (client) => {
      await client.db(database).command({grantRolesToUser: username, roles})

      this.log(`已为用户 ${username}@${database} 追加角色: ${rolesText}`)

      return {database, roles, username}
    })
  }
}
