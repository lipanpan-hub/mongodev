import {Command} from '@oclif/core'
import {type Bindings, type Logger} from 'pino'

import {ToolConfigManager} from './config/index.js'
import {InteractivePicker} from './interactive/index.js'
import {LoggerManager} from './logger/index.js'
import {MongoNameCatalog, resolveMongoUri} from './mongo/index.js'

// run() 的返回值会成为 --json 模式下信封的 data 字段;
// oclif 只在返回值为真值时才输出, 所以无数据的命令也要返回 {}, 由类型强制
export type CommandResult = object

// --json 成功信封
export interface JsonSuccessEnvelope {
  command: string | undefined
  data: CommandResult
  // 命令执行耗时(毫秒), 从 init 完成到生成信封, 不含 oclif 启动和 logger 关闭
  durationMs: number
  ok: true
}

// --json 失败信封(stdout 输出, 退出码非 0)
export interface JsonErrorEnvelope {
  command: string | undefined
  durationMs: number
  error: {code: string | undefined; exitCode: number | string | undefined; message: string}
  ok: false
}

export abstract class BaseCommand extends Command {
  // 所有命令统一支持 --json: 结果走 stdout 信封, this.log/this.warn 自动静默
  static enableJsonFlag = true

  // 子类直接用 this.logger 记日志, scope 自动带上命令 id
  protected logger!: Logger

  // init 完成时刻(performance.now 毫秒), 用于计算命令执行耗时
  private startedAtMs = 0

  // 交互式补全器按需创建, 非交互路径(含 --json)完全不加载
  private interactivePicker?: InteractivePicker

  protected async catch(error: Error & {exitCode?: number}): Promise<unknown> {
    // this.logger?.error({err: error}, `命令执行失败: ${error.message}`)
    return super.catch(error)
  }

  // 命令内部需要更细粒度的 scope 时用它派生, 例如 this.createLogger('downloader')
  protected createLogger(scope: string, bindings: Bindings = {}): Logger {
    return LoggerManager.instance.createChildLogger(`${this.id ?? this.constructor.name}:${scope}`, bindings)
  }

  protected async finally(error: Error | undefined): Promise<unknown> {
    // 命令执行耗时写入文件日志, 不区分是否 --json
    // this.logger?.info({durationMs: this.getDurationMs(), isFailed: error !== undefined}, '命令结束')
    // 退出前必须等 transport worker 落盘, 否则短命进程会丢日志
    await LoggerManager.instance.shutdown()
    return super.finally(error)
  }

  // JSON 模式面向程序调用, 不能弹交互菜单; 需要交互时直接报错, 提示调用方补哪个参数
  protected rejectInteractionInJsonMode(requiredHint: string): void {
    if (this.jsonEnabled()) {
      this.error(`--json 模式下不能交互, 请显式传入: ${requiredHint}`)
    }
  }

  // 命令本身必须交互且没有参数可规避时用它, reason 说明交互点, 如 '起止时间只能交互输入'
  protected rejectInteractiveOnlyInJsonMode(reason: string): void {
    if (this.jsonEnabled()) {
      this.error(`该命令不支持 --json: ${reason}`)
    }
  }

  // #region 交互式参数补全

  // 用户既没给位置参数也没给开关时视为"引导模式", 除必填项外还会依次询问常用可选项
  protected get isGuidedInteraction(): boolean {
    return !this.jsonEnabled() && this.argv.length === 0
  }

  protected get picker(): InteractivePicker {
    this.interactivePicker ??= new InteractivePicker()
    return this.interactivePicker
  }

  // 必填位置参数: 显式提供则直接使用, 缺失时交互填写;
  // options 里的 argName 用于 --json 报错, description 用于提示语, defaultValue 是回车默认值, isJson 表示按 JSON 校验
  protected async resolveRequiredArg(
    value: string | undefined,
    options: {argName: string; defaultValue?: string; description: string; isJson?: boolean},
  ): Promise<string> {
    if (value) return value

    this.ensureInteractiveArg(options.argName, options.description)

    const defaultHint = options.defaultValue === undefined ? '' : ` (回车使用 ${options.defaultValue})`
    const message = `请输入${options.description}${defaultHint}:`
    return options.isJson
      ? this.picker.askJson(message, options.defaultValue)
      : this.picker.askText(message, options.defaultValue)
  }

  // 常用可选参数: 仅在引导模式下询问, 其余情况直接返回默认值;
  // defaultValue 为空串表示"未设置", options.isJson 为真时交互中即时校验 JSON 语法
  protected async resolveGuidedArg(
    message: string,
    value: string | undefined,
    defaultValue: string,
    options: {isJson?: boolean} = {},
  ): Promise<string> {
    if (value !== undefined) return value
    if (!this.isGuidedInteraction) return defaultValue

    return options.isJson ? this.picker.askJson(message, defaultValue) : this.picker.askText(message, defaultValue)
  }

  // 布尔开关: 引导模式下询问, 已显式开启(--flag)时不再打扰
  protected async resolveGuidedConfirm(message: string, value: boolean): Promise<boolean> {
    if (value || !this.isGuidedInteraction) return value
    return this.picker.askConfirm(message)
  }

  // 数值型可选参数: 引导模式下询问, 其余情况取默认值
  protected async resolveGuidedNumber(message: string, value: number | undefined, defaultValue: number): Promise<number>
  protected async resolveGuidedNumber(message: string, value: number | undefined): Promise<number | undefined>
  protected async resolveGuidedNumber(message: string, value: number | undefined, defaultValue?: number): Promise<number | undefined> {
    if (value !== undefined) return value
    if (!this.isGuidedInteraction) return defaultValue
    return this.picker.askNumber(message, defaultValue)
  }

  // 名称类参数: 从服务端真实清单里模糊搜索选择, 也接受手动输入
  protected async resolveDatabaseName(value: string | undefined, uriFlag: string | undefined): Promise<string> {
    if (value) return value
    this.ensureInteractiveArg('database', '数据库名')

    const names = await this.loadNames('数据库', uriFlag, (catalog) => catalog.listDatabases())
    return this.picker.chooseName('请选择数据库 (支持模糊搜索, 也可直接输入名称):', names)
  }

  protected async resolveCollectionName(
    value: string | undefined,
    database: string,
    uriFlag: string | undefined,
  ): Promise<string> {
    if (value) return value
    this.ensureInteractiveArg('collection', '集合名')

    const names = await this.loadNames('集合', uriFlag, (catalog) => catalog.listCollections(database))
    return this.picker.chooseName(`请选择 ${database} 下的集合 (支持模糊搜索, 也可直接输入名称):`, names)
  }

  protected async resolveUsername(
    value: string | undefined,
    database: string,
    uriFlag: string | undefined,
  ): Promise<string> {
    if (value) return value
    this.ensureInteractiveArg('username', '用户名')

    const names = await this.loadNames('用户', uriFlag, (catalog) => catalog.listUsernames(database))
    return this.picker.chooseName(`请选择 ${database} 上的用户 (支持模糊搜索, 也可直接输入用户名):`, names)
  }

  protected async resolveIndexName(
    value: string | undefined,
    database: string,
    collection: string,
    uriFlag: string | undefined,
  ): Promise<string> {
    if (value) return value
    this.ensureInteractiveArg('name', '索引名')

    const names = await this.loadNames('索引', uriFlag, (catalog) => catalog.listIndexNames(database, collection))
    return this.picker.chooseName(
      `请选择 ${database}.${collection} 上的索引 (支持模糊搜索, 也可直接输入索引名):`,
      names,
    )
  }

  // 缺参且处于 --json 模式时无法交互, 直接提示调用方补哪个参数
  protected ensureInteractiveArg(argName: string, description: string): void {
    if (this.jsonEnabled()) {
      this.error(`--json 模式下不能交互, 请显式传入 <${argName}> 参数(${description})`)
    }
  }

  // 拉取候选名称: 连不上或无权限时不该卡住交互, 告警后退化为手动输入
  private async loadNames(
    label: string,
    uriFlag: string | undefined,
    load: (catalog: MongoNameCatalog) => Promise<string[]>,
  ): Promise<string[]> {
    try {
      return await load(new MongoNameCatalog(this.resolveMongoUri(uriFlag)))
    } catch (error) {
      this.warn(`获取${label}列表失败, 改为手动输入: ${(error as Error).message}`)
      return []
    }
  }

  // 连接串优先级: --uri 参数 > 当前配置档案的 uri > 本机默认连接串
  protected resolveMongoUri(uriFlag: string | undefined): string {
    const profile = ToolConfigManager.fromConfigDir(this.config.configDir).getCurrentProfile()
    return resolveMongoUri(uriFlag, profile?.uri)
  }

  // #endregion

  // 只挑 message/code/exitCode, 不展开整个 err, 避免带出体积大或有循环引用的内部字段
  protected toErrorJson(err: unknown): JsonErrorEnvelope {
    const error = err as {code?: string; exitCode?: number; message?: string}
    return {
      command: this.id,
      durationMs: this.getDurationMs(),
      error: {
        code: error.code,
        // oclif 的 catch 在调用本方法前已设置 process.exitCode
        exitCode: process.exitCode,
        message: error.message ?? String(err),
      },
      ok: false,
    }
  }

  protected toSuccessJson(result: unknown): JsonSuccessEnvelope {
    return {command: this.id, data: result as CommandResult, durationMs: this.getDurationMs(), ok: true}
  }

  async init(): Promise<void> {
    await super.init()

    // 第二道License校验(业务命令层): 即使 init hook 被删改, 所有继承 BaseCommand 的命令仍会拦截
    // 暂时取消License校验 需要的时候再加上

    // JSON 模式下关掉控制台 transport, 否则 pino-pretty 的日志会混进 stdout
    LoggerManager.instance.init(this.config.configDir, {isConsoleMuted: this.jsonEnabled()})
    this.logger = LoggerManager.instance.createChildLogger(this.id ?? this.constructor.name)
    // this.logger.debug({argv: this.argv}, '命令开始执行')
    this.startedAtMs = performance.now()
  }

  // 取整到毫秒, 避免 JSON 里出现一长串小数
  private getDurationMs(): number {
    return Math.round(performance.now() - this.startedAtMs)
  }

  abstract run(): Promise<CommandResult>
}
