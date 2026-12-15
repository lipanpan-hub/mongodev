import {Flags} from '@oclif/core'
import {type MongoClient} from 'mongodb'

import {BaseCommand} from './base-command.js'
import {ToolConfigManager} from './config/index.js'
import {DEFAULT_MONGO_URI, MongoConnection} from './mongo/index.js'

// 各 db 命令共用的连接串参数定义, 由子类放进自己的 static flags
export const MONGO_URI_FLAG = Flags.string({
  char: 'u',
  description: 'MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mgd config edit 维护)',
  env: 'MGD_MONGODB_URI',
})

/**
 * 所有 MongoDB 命令的公共基类(模板方法 Template Method)。
 *
 * 把"解析连接串 -> 建连 -> 执行操作 -> 关闭连接"的固定流程收敛到 withClient,
 * 子类只需在 run() 中描述自己要做的数据库操作, 不用关心连接从哪来、什么时候关。
 */
export abstract class BaseDbCommand extends BaseCommand {
  /**
   * 在一条 MongoDB 连接上执行操作, 结束后自动关闭连接。
   *
   * @param uriFlag - --uri 参数值, 省略时回退到当前配置档案的 uri
   * @param work - 拿到 client 后要执行的数据库操作
   * @returns 操作的返回值
   */
  protected async withClient<T>(
    uriFlag: string | undefined,
    work: (client: MongoClient, connection: MongoConnection) => Promise<T>,
  ): Promise<T> {
    const connection = this.resolveConnection(uriFlag)
    return connection.run((client) => work(client, connection))
  }

  // 连接串优先级: --uri 参数 > 当前配置档案的 uri > 本机默认连接串
  private resolveConnection(uriFlag: string | undefined): MongoConnection {
    const profile = ToolConfigManager.fromConfigDir(this.config.configDir).getCurrentProfile()
    const uri = uriFlag || profile?.uri || DEFAULT_MONGO_URI

    try {
      return MongoConnection.fromUri(uri)
    } catch (error) {
      this.error((error as Error).message)
    }
  }
}
