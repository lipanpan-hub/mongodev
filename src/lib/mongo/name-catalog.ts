import {MongoConnection} from './connection.js'

/**
 * 名称目录(Repository)。
 *
 * 只读地拉取数据库 / 集合 / 用户 / 索引的名称清单, 供交互式选择使用。
 * 每次调用走一次短连接, 取完即关, 不与命令自身的业务连接共享。
 */
export class MongoNameCatalog {
  private readonly connection: MongoConnection

  constructor(uri: string) {
    this.connection = MongoConnection.fromUri(uri)
  }

  async listDatabases(): Promise<string[]> {
    return this.connection.run(async (client) => {
      const {databases} = await client.db('admin').admin().listDatabases()
      return databases.map((database) => database.name).sort((left, right) => left.localeCompare(right))
    })
  }

  async listCollections(database: string): Promise<string[]> {
    return this.connection.run(async (client) => {
      const collections = await client.db(database).listCollections({}, {nameOnly: true}).toArray()
      return collections.map((collection) => collection.name).sort((left, right) => left.localeCompare(right))
    })
  }

  async listUsernames(database: string): Promise<string[]> {
    return this.connection.run(async (client) => {
      const result = (await client.db(database).command({usersInfo: 1})) as {users?: {user: string}[]}
      return (result.users ?? []).map((user) => user.user).sort((left, right) => left.localeCompare(right))
    })
  }

  async listIndexNames(database: string, collection: string): Promise<string[]> {
    return this.connection.run(async (client) => {
      const indexes = await client.db(database).collection(collection).indexes()
      return indexes.map((index) => String(index.name))
    })
  }
}
