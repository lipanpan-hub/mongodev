// 配置文件类型定义

import type {ConfigFile, NamedProfile} from './config-manager.js'

// 单个配置档案: 在通用 NamedProfile 之上扩展本项目的工作参数(工作目录、MongoDB 连接串)
export interface Profile extends NamedProfile {
  documentsPath?: string
  // MongoDB 连接串, 供 db 系列命令作为默认连接目标
  uri?: string
}

// 顶层配置: 通用多档案结构在本项目档案上的特化
export type Config = ConfigFile<Profile>
