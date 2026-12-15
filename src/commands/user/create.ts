import * as inquirer from '@inquirer/prompts'
import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'
import {type MongoRoleInput, parseRolesArg} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构(不含密码)
export interface UserCreateResult {
  database: string
  roles: MongoRoleInput[]
  username: string
}

export default class UserCreate extends BaseDbCommand {
  static description = '在指定数据库上创建用户, 省略 --password 时交互输入密码'
  static examples = [
    '<%= config.bin %> <%= command.id %> app appUser',
    '<%= config.bin %> <%= command.id %> app appUser --roles \'[{"role": "readWrite", "db": "app"}]\'',
  ]

  static args = {
    database: Args.string({description: '用户所属的数据库(认证库)', required: true}),
    username: Args.string({description: '用户名', required: true}),
  }

  static flags = {
    password: Flags.string({char: 'p', description: '用户密码, 省略时交互输入'}),
    roles: Flags.string({default: '["readWrite"]', description: '角色列表, JSON 数组; 省略时授予当前库 readWrite'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserCreate)

    if (!flags.password) {
      this.rejectInteractionInJsonMode('<--password> 参数(--json 模式下不能交互输入密码)')
    }

    const password = flags.password ?? (await inquirer.password({message: `请输入用户 ${args.username} 的密码:`}))
    const roles = parseRolesArg(flags.roles, 'roles 角色列表')

    return this.withClient(flags.uri, async (client) => {
      await client.db(args.database).command({createUser: args.username, pwd: password, roles})

      this.log(`已在数据库 ${args.database} 创建用户 ${args.username}, 角色: ${flags.roles}`)

      return {database: args.database, roles, username: args.username}
    })
  }
}
