import {readFile} from 'node:fs/promises'

import {Args, Flags} from '@oclif/core'

import {BaseDbCommand, MONGO_URI_FLAG} from '../../../lib/base-db-command.js'
import {type CommandResult} from '../../../lib/base-command.js'
import {
  type CollectionValidation,
  parseEjsonObject,
  readCollectionValidation,
  setCollectionValidation,
  stringifyEjson,
  type ValidationAction,
  type ValidationLevel,
} from '../../../lib/mongo/index.js'

// --json 模式下 data 字段的结构
export interface CollectionValidatorSetResult extends CollectionValidation {
  collection: string
  database: string
}

export default class CollectionValidatorSet extends BaseDbCommand {
  static aliases = ['c:validator:set', 'c:vs']
  static description = '设置集合的 validator, 用 JSON Schema 或查询表达式校验写入的文档'
  static examples = [
    '<%= config.bin %> <%= command.id %> app users \'{"$jsonSchema": {"bsonType": "object", "required": ["name"]}}\'',
    '<%= config.bin %> <%= command.id %> app users --file schema.json --level moderate --action warn',
  ]

  static args = {
    database: Args.string({description: '数据库名, 省略时交互选择'}),
    collection: Args.string({description: '集合名, 省略时交互选择'}),
    schema: Args.string({description: '校验器 JSON/EJSON, 省略时交互填写或用 --file 指定文件'}),
  }

  static flags = {
    action: Flags.string({
      char: 'a',
      options: ['error', 'warn'],
      description: '校验不通过时的动作: error 拒绝写入, warn 记日志后放行(省略时沿用服务端当前值)',
    }),
    file: Flags.string({
      char: 'f',
      exists: true,
      description: '从文件读取校验器 JSON, 与位置参数 <schema> 二选一',
    }),
    level: Flags.string({
      char: 'l',
      options: ['strict', 'moderate'],
      description: '校验级别: strict 校验所有写入, moderate 只校验原本合规的文档(省略时沿用服务端当前值)',
    }),
    uri: MONGO_URI_FLAG,
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(CollectionValidatorSet)

    const database = await this.resolveDatabaseName(args.database, flags.uri)
    const collection = await this.resolveCollectionName(args.collection, database, flags.uri)
    const schemaText = await this.resolveSchemaText(args.schema, flags.file)
    const validationLevel = await this.resolveValidationLevel(flags.level as ValidationLevel | undefined)
    const validationAction = await this.resolveValidationAction(flags.action as ValidationAction | undefined)

    const validator = parseEjsonObject(schemaText, 'schema 校验器')

    return this.withClient(flags.uri, async (client) => {
      const targetDb = client.db(database)
      await setCollectionValidation(targetDb, collection, {validationAction, validationLevel, validator})

      const validation = await readCollectionValidation(targetDb, collection)
      this.log(`已设置 ${database}.${collection} 的 validator:`)
      this.log(stringifyEjson(validation.validator))
      this.log(`validationLevel: ${validation.validationLevel}, validationAction: ${validation.validationAction}`)

      return {collection, database, ...validation}
    })
  }

  // 校验器可以来自位置参数, 也可以来自文件; 两者同时给出时无法判断以哪个为准
  private async resolveSchemaText(schemaArg: string | undefined, filePath: string | undefined): Promise<string> {
    if (filePath) {
      if (schemaArg) this.error('<schema> 与 --file 只能二选一')
      return readFile(filePath, 'utf8')
    }

    return this.resolveRequiredArg(schemaArg, {
      argName: 'schema',
      description: '校验器 (JSON/EJSON, 如 {"$jsonSchema": {"bsonType": "object"}})',
      isJson: true,
    })
  }

  // 引导模式下询问校验级别, 非引导模式直接用 --level, 未给则沿用服务端当前值
  private async resolveValidationLevel(value: ValidationLevel | undefined): Promise<ValidationLevel | undefined> {
    if (!this.isGuidedInteraction) return value

    return this.picker.selectOne<ValidationLevel>('请选择校验级别:', [
      {description: '校验所有插入与更新', name: 'strict - 校验所有写入', value: 'strict'},
      {description: '只校验原本就合规的文档, 适合存量数据灰度接入', name: 'moderate - 只校验原本合规的文档', value: 'moderate'},
    ])
  }

  // 引导模式下询问校验动作, 非引导模式直接用 --action, 未给则沿用服务端当前值
  private async resolveValidationAction(value: ValidationAction | undefined): Promise<ValidationAction | undefined> {
    if (!this.isGuidedInteraction) return value

    return this.picker.selectOne<ValidationAction>('请选择校验不通过时的动作:', [
      {description: '不合规的写入直接失败', name: 'error - 拒绝写入', value: 'error'},
      {description: '不合规的写入记入日志后放行', name: 'warn - 记日志后放行', value: 'warn'},
    ])
  }
}
