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
  static aliases = ['u:create', 'u:c']
  static description = '在指定数据库上创建用户, 省略 --password 时交互输入密码'
  static examples = [
    '<%= config.bin %> <%= command.id %> app appUser',
    '<%= config.bin %> <%= command.id %> app appUser --roles \'[{"role": "readWrite", "db": "app"}]\'',
  ]

  static args = {
    database: Args.string({description: '用户所属的数据库(认证库), 省略时交互选择'}),
    username: Args.string({description: '用户名, 省略时交互填写'}),
  }

  static flags = {
    password: Flags.string({char: 'p', description: '用户密码, 省略时交互输入'}),
    roles: Flags.string({default: '["readWrite"]', description: '角色列表, JSON 数组; 省略时授予当前库 readWrite'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(UserCreate)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const username = await this.resolveRequiredArg(args.username, {argName: 'username', description: '用户名'})
    if (!flags.password) {
      this.ensureInteractiveArg('password', '用户密码, 也可改用 --password 传入')
    }

    const password = flags.password ?? (await this.picker.askPassword(`请输入用户 ${username} 的密码:`))
    const rolesText = await this.resolveGuidedArg(
      '角色列表, JSON 数组 (回车授予当前库 readWrite):',
      flags.roles,
      '["readWrite"]',
      {isJson: true},
    )
    const roles = parseRolesArg(rolesText, 'roles 角色列表')

    return this.withClient(flags.uri, async (client) => {
      await client.db(database).command({createUser: username, pwd: password, roles})

      this.log(`已在数据库 ${database} 创建用户 ${username}, 角色: ${rolesText}`)

      return {database, roles, username}
    })
  }
}
