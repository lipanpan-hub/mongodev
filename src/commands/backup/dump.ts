import {join} from 'node:path'

import {Args, Flags} from '@oclif/core'

import {BaseCommand, type CommandResult} from '../../lib/base-command.js'
import {MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {ToolConfigManager} from '../../lib/config/index.js'
import {maskUri, MongoToolsRunner} from '../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface BackupDumpResult {
  collection?: string
  database: string
  isGzipped: boolean
  outputPath: string
  uri: string
}

export default class BackupDump extends BaseCommand {
  static aliases = ['bk:dump', 'bk:d']
  static description = '用 mongodump 备份指定数据库(需要 MongoDB Database Tools)'
  static examples = [
    '<%= config.bin %> <%= command.id %> app',
    '<%= config.bin %> <%= command.id %> app --collection users --gzip',
    '<%= config.bin %> <%= command.id %> app --out D:/backup/app',
  ]

  static args = {
    database: Args.string({description: '要备份的数据库名, 省略时交互选择'}),
  }

  static flags = {
    collection: Flags.string({char: 'c', description: '只备份指定集合'}),
    gzip: Flags.boolean({description: '启用 gzip 压缩, 恢复时需带同样的 --gzip'}),
    out: Flags.string({char: 'o', description: '输出目录, 默认 <工作目录>/backups/<库名>-<时间戳>'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(BackupDump)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveGuidedArg('只备份指定集合 (回车备份整个库):', flags.collection, '')
    const isGzipped = await this.resolveGuidedConfirm('是否启用 gzip 压缩 (恢复时需带同样参数)?', flags.gzip)
    const out = await this.resolveGuidedArg('输出目录 (回车使用默认目录):', flags.out, '')

    const profile = ToolConfigManager.fromConfigDir(this.config.configDir).getCurrentProfile()
    const uri = this.resolveMongoUri(flags.uri)
    const outputPath =
      out ||
      join(
        profile?.documentsPath ?? ToolConfigManager.ensureDocumentsDir(),
        'backups',
        this.buildBackupDirName(database),
      )

    const toolArgs = [`--uri=${uri}`, `--db=${database}`, `--out=${outputPath}`]
    if (collection) toolArgs.push(`--collection=${collection}`)
    if (isGzipped) toolArgs.push('--gzip')

    this.log(`开始备份 ${database} 到 ${outputPath}`)
    await MongoToolsRunner.locate('mongodump').run(toolArgs, this.jsonEnabled())
    this.log(`备份完成: ${outputPath}`)

    return {
      collection: collection || undefined,
      database,
      isGzipped,
      outputPath,
      uri: maskUri(uri),
    }
  }

  // 生成 <库名>-<yyyyMMdd-HHmmss> 形式的目录名, 便于按时间排序
  private buildBackupDirName(database: string): string {
    const now = new Date()
    const pad = (value: number) => String(value).padStart(2, '0')
    const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
    const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`

    return `${database}-${datePart}-${timePart}`
  }
}
