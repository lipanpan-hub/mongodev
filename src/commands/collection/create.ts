import {Args, Flags} from '@oclif/core'
import {type CreateCollectionOptions} from 'mongodb'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../lib/base-db-command.js'
import {type CommandResult} from '../../lib/base-command.js'

// capped 集合未指定大小时的默认容量: 1 MB
const DEFAULT_CAPPED_SIZE_BYTES = 1024 * 1024

// --json 模式下 data 字段的结构
export interface CollectionCreateResult {
  collection: string
  database: string
  isCapped: boolean
}

export default class CollectionCreate extends BaseDbCommand {
  static aliases = ['c:create', 'c:c']
  static description = '显式创建集合, 可创建 capped(固定容量)集合'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users',
    '<%= config.bin %> <%= command.id %> app logs --capped --size 1048576 --max 10000',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择或输入新名称'}),
  }

  static flags = {
    capped: Flags.boolean({description: '创建固定容量集合, 写满后自动覆盖最旧文档'}),
    max: Flags.integer({description: 'capped 集合的最大文档数, 仅配合 --capped 使用'}),
    size: Flags.integer({description: 'capped 集合的容量上限(字节), 默认 1 MB'}),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionCreate)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const isCapped = await this.resolveGuidedConfirm('是否创建 capped(固定容量)集合?', flags.capped)
    const size = isCapped
      ? await this.resolveGuidedNumber('容量上限(字节), 回车使用 1 MB:', flags.size, DEFAULT_CAPPED_SIZE_BYTES)
      : flags.size
    const max = isCapped ? await this.resolveGuidedNumber('最大文档数 (回车不限制):', flags.max) : flags.max

    if (!isCapped && (size !== undefined || max !== undefined)) {
      this.error('--size / --max 只能用于 capped 集合, 请同时加上 --capped')
    }

    const createOptions: CreateCollectionOptions = {}
    if (isCapped) {
      createOptions.capped = true
      createOptions.size = size ?? DEFAULT_CAPPED_SIZE_BYTES
      if (max !== undefined) createOptions.max = max
    }

    return this.withClient(flags.uri, async (client) => {
      await client.db(database).createCollection(collection, createOptions)

      const cappedHint = isCapped ? ' (capped)' : ''
      this.log(`已创建集合 ${database}.${collection}${cappedHint}`)

      return {collection, database, isCapped}
    })
  }
}
