import {existsSync} from 'node:fs'

import {Args, Flags} from '@oclif/core'

import {BaseCommand, type CommandResult} from '../../lib/base-command.js'
import {MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {ToolConfigManager} from '../../lib/config/index.js'
import {maskUri, MongoToolsRunner, resolveMongoUri} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface BackupRestoreResult {
  inputPath: string
  isDropped: boolean
  isGzipped: boolean
  uri: string
}

export default class BackupRestore extends BaseCommand {
  static description = '用 mongorestore 从 mongodump 产出的目录恢复数据(需要 MongoDB Database Tools)'
  static examples = [
    '<%= config.bin %> <%= command.id %> ./backups/app-20261215-101500',
    '<%= config.bin %> <%= command.id %> ./backups/app-20261215-101500 --drop --gzip',
  ]

  static args = {
    path: Args.string({description: 'mongodump 产出的备份目录', required: true}),
  }

  static flags = {
    drop: Flags.boolean({description: '恢复前先删除目标库中已存在的集合'}),
    gzip: Flags.boolean({description: '备份目录是 gzip 压缩的, 需要与备份时的设置一致'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(BackupRestore)

    if (!existsSync(args.path)) {
      this.error(`备份目录不存在: ${args.path}`)
    }

    const profile = ToolConfigManager.fromConfigDir(this.config.configDir).getCurrentProfile()
    const uri = resolveMongoUri(flags.uri, profile?.uri)

    const toolArgs = [`--uri=${uri}`]
    if (flags.drop) toolArgs.push('--drop')
    if (flags.gzip) toolArgs.push('--gzip')
    toolArgs.push(args.path)

    this.log(`开始从 ${args.path} 恢复数据`)
    await MongoToolsRunner.locate('mongorestore').run(toolArgs, this.jsonEnabled())
    this.log('恢复完成')

    return {inputPath: args.path, isDropped: flags.drop, isGzipped: flags.gzip, uri: maskUri(uri)}
  }
}
