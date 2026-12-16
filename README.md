@lppx/mongodev
=================

面向日常开发调试的 MongoDB 命令行工具。把「连一下、看一眼、改一条」这类高频操作收进统一的 `mg` 命令，
配合交互式参数补全、EJSON 输入输出和 `--json` 机器可读结果，省掉反复打开 shell 客户端和手写连接串的麻烦。

[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/@lppx/mongodev.svg)](https://npmjs.org/package/@lppx/mongodev)
[![Downloads/week](https://img.shields.io/npm/dw/@lppx/mongodev.svg)](https://npmjs.org/package/@lppx/mongodev)
[![License](https://img.shields.io/npm/l/@lppx/mongodev.svg)](https://npmjs.org/package/@lppx/mongodev)

<!-- toc -->
* [特性](#特性)
* [环境要求](#环境要求)
* [安装](#安装)
* [快速开始](#快速开始)
* [连接与配置](#连接与配置)
* [命令总览](#命令总览)
* [通用能力](#通用能力)
* [命令参考](#命令参考)
* [开发](#开发)
* [许可](#许可)
<!-- tocstop -->

# 特性

- **连接串统一解析**：优先级为 `--uri` 参数 > 当前配置档案的 `uri` > `mongodb://localhost:27017`，也支持环境变量 `MG_MONGODB_URI`
- **交互式参数补全**：省略库名、集合名、用户名、索引名时，从服务端真实清单里模糊搜索选择；完全不带参数运行则进入逐项引导
- **EJSON 输入输出**：`ObjectId("...")`、`ISODate(...)` 等类型可直接粘贴，查询结果同样按 EJSON 打印，无需手工转义
- **全命令支持 `--json`**：stdout 只输出 `{command, ok, data, durationMs}` 信封，便于脚本与 CI 消费，日志不会混进结果
- **危险操作显式确认**：`db drop`、`collection drop`、`user drop` 必须加 `--force` 才会执行
- **中文提示与可读输出**：字段对齐、命中条数、耗时提示，连接串中的密码自动打码

# 环境要求

- Node.js 18 及以上
- MongoDB 4.x 及以上；`db watch`、`collection watch` 需要副本集或分片集群，`--sample-rate` 需要 MongoDB 5.0 及以上
- `backup dump`、`backup restore` 依赖本机已安装的 MongoDB Database Tools（`mongodump`、`mongorestore`）

# 安装

<!-- usage -->
```sh-session
$ npm install -g @lppx/mongodev
$ mg COMMAND
running command...
$ mg (--version)
@lppx/mongodev/2.0.1 linux-x64 node-v24.22.3
$ mg --help [COMMAND]
USAGE
  $ mg COMMAND
...
```
<!-- usagestop -->

首次执行任意命令时会自动创建配置文件（位置见「连接与配置」），之后即可直接使用。

# 快速开始

```sh
mg db ping                                   # 连通性检查：服务端版本与往返延迟
mg db databases                              # 列出数据库及其磁盘占用
mg db collections app                        # 列出 app 库下的集合

mg collection insert app users '{"name": "foo", "age": 20}'                # 写入一条文档
mg collection find app users --filter '{"age": {"$gt": 18}}' --limit 5     # 按条件查询，EJSON 输出
mg collection explain app users --filter '{"age": 20}'                     # 看查询是否走索引
```

省略参数时命令会自动进入引导模式，逐个询问缺失项，例如 `mg collection find` 会依次询问数据库、
集合、过滤条件、条数、排序与投影。

# 连接与配置

配置文件为 YAML，首次运行时自动生成：

- Windows：`%LOCALAPPDATA%\mongodev\config.yml`
- macOS / Linux：`~/.config/mongodev/config.yml`

可以维护多个配置档案，用 `mg config switch` 在环境之间切换：

```yaml
current: default
profiles:
  - name: default
    uri: mongodb://localhost:27017
    documentsPath: /Users/me/Documents/tool
  - name: staging
    uri: mongodb://user:pass@staging.example.com:27017/app
    documentsPath: /Users/me/Documents/tool
```

```sh
mg config show               # 打印配置文件路径与原文
mg config edit               # 用内置 TUI 编辑；加 --editor 改用系统编辑器
mg config switch staging     # 切换当前激活的配置档案（省略参数则交互选择）
```

临时连接其他环境时不必改配置，直接传 `--uri` 即可：`mg db ping --uri mongodb://other:27017`。

# 命令总览

每个命令都提供了简短别名，例如 `mg c:f` 等价于 `mg collection find`。完整的参数与开关说明见下方「命令参考」。

## 连接与库浏览

- `mg db ping`（`d:pg`）：测试连接可用性，返回服务端版本与往返延迟
- `mg db status`（`d:st`）：服务端运行状态，含版本、运行时长、连接数、内存与读写计数
- `mg db databases`（`d:ls`）：列出所有数据库及其磁盘占用
- `mg db collections [database]`（`d:cls`）：列出指定库下的集合
- `mg db watch [database]`（`d:w`）：实时监听整个库的变更
- `mg db drop [database] --force`（`d:dp`）：删除整个数据库

## 集合与文档

- `mg collection find`（`c:f`）：按条件查询，支持 `--filter`、`--sort`、`--projection`、`--limit`
- `mg collection aggregate`（`c:agg`）：执行聚合管道
- `mg collection count`（`c:n`）：统计匹配文档数
- `mg collection distinct`（`c:dist`）：取某字段的去重值，支持点号路径
- `mg collection insert`（`c:i`）：传对象插入一条，传对象数组批量插入
- `mg collection update`（`c:u`）：按条件更新，`--many` 更新全部匹配，`--upsert` 无匹配时插入
- `mg collection delete`（`c:rm`）：按条件删除，`--many` 删除全部匹配
- `mg collection create`（`c:c`）：显式创建集合，`--capped` 创建固定容量集合
- `mg collection drop`（`c:dp`）：删除整个集合，必须加 `--force`
- `mg collection explain`（`c:ex`）：查看查询执行计划，判断索引是否生效
- `mg collection schema`（`c:s`）：查看 validator 与采样推断出的字段类型、出现率
- `mg collection watch`（`c:w`）：实时监听单个集合的变更

## 索引

- `mg collection index`（`c:idx`）：列出集合的全部索引
- `mg collection index create`：创建索引，支持 `--unique`、`--sparse`、`--ttl`、`--name`
- `mg collection index drop`：删除指定索引

## 集合校验器

- `mg collection validator`（`c:val`）：查看 validator 与 validationLevel、validationAction
- `mg collection validator set`（`c:vs`）：设置 validator，支持 `--file` 从文件读取、`--level`、`--action`
- `mg collection validator unset`：移除 validator

## Profiler

- `mg profiler enable`（`p:on`）：开启 profiler，可指定 `--level`、`--slow-ms`、`--sample-rate`、`--filter`
- `mg profiler disable`（`p:off`）：关闭 profiler，保留历史记录
- `mg profiler status`（`p:st`）：查看级别、慢操作阈值与采样率
- `mg profiler slow`（`p:s`）：查看慢操作，支持 `--min-millis`、`--op`、`--since`、`--collection`、`--limit`
- `mg profiler clear`（`p:cl`）：清空 `system.profile`（需先关闭 profiler）

## 用户与权限

- `mg user create`（`u:c`）：创建用户，省略 `--password` 时交互输入密码
- `mg user list`（`u:ls`）：列出用户，加 `--all` 列出所有库的用户
- `mg user grant`（`u:g`）：追加角色，不覆盖已有角色
- `mg user revoke`（`u:rv`）：撤销指定角色
- `mg user drop`（`u:rm`）：删除用户，必须加 `--force`

角色参数为 JSON 数组，既可用内置角色名，也可写成 `[{"role": "readWrite", "db": "app"}]`。

## 备份与恢复

- `mg backup dump`（`bk:d`）：用 `mongodump` 备份数据库，默认输出到 `<工作目录>/backups/<库名>-<时间戳>`，支持 `--collection`、`--gzip`、`--out`
- `mg backup restore`（`bk:r`）：用 `mongorestore` 恢复备份目录，支持 `--drop`、`--gzip`

# 通用能力

所有命令共享以下行为，适合脚本化调用：

```sh
mg db ping --json                        # stdout 只有 JSON 信封，可直接交给 jq 等工具处理
mg collection count app users --json

mg collection find --json                # 缺少参数时直接报错，不会卡在交互上（适合 CI）
```

- `--json` 成功时输出 `{"command": "...", "ok": true, "data": {...}, "durationMs": 12}`
- `--json` 失败时同样输出 JSON（`ok` 为 `false`，含 `error.code`、`error.message`），退出码非 0
- `mg --help` 查看全部主题，`mg help COMMAND` 查看单个命令的详细说明

# 命令参考

<!-- commands -->
* [`mg autocomplete [SHELL]`](#mg-autocomplete-shell)
* [`mg help [COMMAND]`](#mg-help-command)
* [`mg version`](#mg-version)

## `mg autocomplete [SHELL]`

Display autocomplete installation instructions.

```
USAGE
  $ mg autocomplete [SHELL] [-r]

ARGUMENTS
  [SHELL]  (zsh|bash|powershell) Shell type

FLAGS
  -r, --refresh-cache  Refresh cache (ignores displaying instructions)

DESCRIPTION
  Display autocomplete installation instructions.

EXAMPLES
  $ mg autocomplete

  $ mg autocomplete bash

  $ mg autocomplete zsh

  $ mg autocomplete powershell

  $ mg autocomplete --refresh-cache
```

_See code: [@oclif/plugin-autocomplete](https://github.com/oclif/plugin-autocomplete/blob/v4.0.6/src/commands/autocomplete/index.ts)_

## `mg help [COMMAND]`

Display help for mg.

```
USAGE
  $ mg help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for mg.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/6.3.0/src/commands/help.ts)_

## `mg version`

```
USAGE
  $ mg version [--json] [--verbose]

FLAGS
  --verbose  Show additional information about the CLI.

GLOBAL FLAGS
  --json  Format output as json.

FLAG DESCRIPTIONS
  --verbose  Show additional information about the CLI.

    Additionally shows the architecture, node version, operating system, and versions of plugins that the CLI is using.
```

_See code: [@oclif/plugin-version](https://github.com/oclif/plugin-version/blob/3.0.14/src/commands/version.ts)_
<!-- commandsstop -->

# 开发

```sh
npm install
npm run build     # tsc 编译并生成 oclif manifest
npm test          # mocha 单测，结束后自动跑 eslint
npm run lint
```

「安装」与「命令参考」章节由 `npm run prepack`（`oclif manifest && oclif readme --no-aliases`）自动生成，
请只修改标签之外的内容，避免手工维护的命令文档与实际实现脱节。

# 许可

本项目采用 BSL（Business Source License）许可。
