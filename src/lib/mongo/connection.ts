import {MongoClient} from 'mongodb'

// 建连超时: 目标不可达时尽快失败, 而不是让 CLI 一直挂着
const SERVER_SELECTION_TIMEOUT_MS = 5000

// 配置档案没有 uri 时使用的默认连接串(本机默认端口)
export const DEFAULT_MONGO_URI = 'mongodb://localhost:27017'

/**
 * 隐藏连接串中的密码, 用于打印与日志, 避免凭据泄露。
 *
 * @param uri - 原始 MongoDB 连接串
 * @returns 密码被替换为 `****` 的连接串; 无凭据时原样返回
 */
export function maskUri(uri: string): string {
  const credentialsMatch = /\/\/([^@/]+)@/.exec(uri)
  const credentials = credentialsMatch?.[1]
  if (!credentials) return uri

  const separatorIndex = credentials.indexOf(':')
  const userName = separatorIndex === -1 ? credentials : credentials.slice(0, separatorIndex)
  return uri.replace(`//${credentials}@`, `//${userName}:****@`)
}

/**
 * 按优先级解析连接串: --uri 参数 > 配置档案的 uri > 本机默认连接串。
 *
 * @param uriFlag - 命令行 --uri 参数值
 * @param profileUri - 当前配置档案里的 uri
 * @returns 最终使用的连接串
 */
export function resolveMongoUri(uriFlag: string | undefined, profileUri: string | undefined): string {
  return uriFlag || profileUri || DEFAULT_MONGO_URI
}

/**
 * MongoDB 连接门面(Facade)。
 *
 * 封装驱动 MongoClient 的建连/关闭生命周期与连接串校验, 命令层只需关心"拿到 client 做什么",
 * 不必重复写 try/finally 关闭逻辑, 也避免漏关连接导致进程不退出。
 */
export class MongoConnection {
  private readonly uri: string

  private constructor(uri: string) {
    this.uri = uri
  }

  /**
   * 校验并包装连接串。
   *
   * @param uri - MongoDB 连接串, 必须以 `mongodb://` 或 `mongodb+srv://` 开头
   * @returns 连接对象
   * @throws 连接串协议不合法时抛错
   */
  static fromUri(uri: string): MongoConnection {
    if (!/^mongodb(\+srv)?:\/\//i.test(uri)) {
      throw new Error('MongoDB 连接串必须以 mongodb:// 或 mongodb+srv:// 开头')
    }

    return new MongoConnection(uri)
  }

  // 已隐藏密码的连接串
  get maskedUri(): string {
    return maskUri(this.uri)
  }

  /**
   * 建连 -> 执行操作 -> 关闭连接。
   *
   * @param work - 拿到已连接的 client 后要执行的数据库操作
   * @returns 操作的返回值
   */
  async run<T>(work: (client: MongoClient) => Promise<T>): Promise<T> {
    const client = new MongoClient(this.uri, {serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS})

    try {
      await client.connect()
    } catch (error) {
      throw new Error(`连接 MongoDB 失败 (${this.maskedUri}): ${(error as Error).message}`, {cause: error})
    }

    try {
      return await work(client)
    } finally {
      await client.close()
    }
  }
}
