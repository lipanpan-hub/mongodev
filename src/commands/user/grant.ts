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
  static description = '给用户追加角色(不会覆盖已有角色)'
  static examples = [
    '<%= config.bin %> <%= command.id %> app appUser \'["read"]\'',
    '<%= config.bin %> <%= command.id %> app appUser \'[{"role": "readWrite", "db": "other"}]\'',
  ]

  static args = {
    database: Args.string({description: '用户所属的数据库(认证库)', required: true}),
    username: Args.string({description: '用户名', required: true}),
    roles: Args.string({description: '要追加的角色, JSON 数组', required: true}),
  }

  static flags = {
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserGrant)

    const roles = parseRolesArg(args.roles, 'roles 角色列表')

    return this.withClient(flags.uri, async (client) => {
      await client.db(args.database).command({grantRolesToUser: args.username, roles})

      this.log(`已为用户 ${args.username}@${args.database} 追加角色: ${args.roles}`)

      return {database: args.database, roles, username: args.username}
    })
  }
}
