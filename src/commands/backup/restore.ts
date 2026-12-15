import {existsSync} from 'node:fs'

import {Args, Flags} from '@oclif/core'

import {BaseCommand, type CommandResult} from '../../lib/base-command.js'
import {MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {maskUri, MongoToolsRunner} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface BackupRestoreResult {
  inputPath: string
  isDropped: boolean
  isGzipped: boolean
  uri: string
}

export default class BackupRestore extends BaseCommand {
  static aliases = ['bk:restore', 'bk:r']
  static description = '用 mongorestore 从 mongodump 产出的目录恢复数据(需要 MongoDB Database Tools)'
  static examples = [
    '<%= config.bin %> <%= command.id %> ./backups/app-20261215-101500',
    '<%= config.bin %> <%= command.id %> ./backups/app-20261215-101500 --drop --gzip',
  ]

  static args = {
    path: Args.string({description: 'mongodump 产出的备份目录, 省略时交互填写'}),
  }

  static flags = {
    drop: Flags.boolean({description: '恢复前先删除目标库中已存在的集合'}),
    gzip: Flags.boolean({description: '备份目录是 gzip 压缩的, 需要与备份时的设置一致'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(BackupRestore)

    const inputPath = await this.resolveRequiredArg(args.path, {
      argName: 'path',
      description: 'mongodump 产出的备份目录',
    })
    const isDropped = await this.resolveGuidedConfirm('恢复前是否先删除目标库中已存在的集合?', flags.drop)
    const isGzipped = await this.resolveGuidedConfirm('备份目录是否为 gzip 压缩?', flags.gzip)

    if (!existsSync(inputPath)) {
      this.error(`备份目录不存在: ${inputPath}`)
    }

    const uri = this.resolveMongoUri(flags.uri)

    const toolArgs = [`--uri=${uri}`]
    if (isDropped) toolArgs.push('--drop')
    if (isGzipped) toolArgs.push('--gzip')
    toolArgs.push(inputPath)

    this.log(`开始从 ${inputPath} 恢复数据`)
    await MongoToolsRunner.locate('mongorestore').run(toolArgs, this.jsonEnabled())
    this.log('恢复完成')

    return {inputPath, isDropped, isGzipped, uri: maskUri(uri)}
  }
}
