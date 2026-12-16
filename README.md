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
@lppx/mongodev/2.0.0 win32-x64 node-v24.22.2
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
* [`mg backup dump [DATABASE]`](#mg-backup-dump-database)
* [`mg backup restore [PATH]`](#mg-backup-restore-path)
* [`mg collection aggregate [DATABASE] [COLLECTION] [PIPELINE]`](#mg-collection-aggregate-database-collection-pipeline)
* [`mg collection count [DATABASE] [COLLECTION]`](#mg-collection-count-database-collection)
* [`mg collection create [DATABASE] [COLLECTION]`](#mg-collection-create-database-collection)
* [`mg collection delete [DATABASE] [COLLECTION] [FILTER]`](#mg-collection-delete-database-collection-filter)
* [`mg collection distinct [DATABASE] [COLLECTION] [FIELD]`](#mg-collection-distinct-database-collection-field)
* [`mg collection drop [DATABASE] [COLLECTION]`](#mg-collection-drop-database-collection)
* [`mg collection explain [DATABASE] [COLLECTION]`](#mg-collection-explain-database-collection)
* [`mg collection find [DATABASE] [COLLECTION]`](#mg-collection-find-database-collection)
* [`mg collection index [DATABASE] [COLLECTION]`](#mg-collection-index-database-collection)
* [`mg collection index create [DATABASE] [COLLECTION] [KEYS]`](#mg-collection-index-create-database-collection-keys)
* [`mg collection index drop [DATABASE] [COLLECTION] [NAME]`](#mg-collection-index-drop-database-collection-name)
* [`mg collection insert [DATABASE] [COLLECTION] [DOCUMENT]`](#mg-collection-insert-database-collection-document)
* [`mg collection schema [DATABASE] [COLLECTION]`](#mg-collection-schema-database-collection)
* [`mg collection update [DATABASE] [COLLECTION] [FILTER] [UPDATE]`](#mg-collection-update-database-collection-filter-update)
* [`mg collection validator [DATABASE] [COLLECTION]`](#mg-collection-validator-database-collection)
* [`mg collection validator set [DATABASE] [COLLECTION] [SCHEMA]`](#mg-collection-validator-set-database-collection-schema)
* [`mg collection validator unset [DATABASE] [COLLECTION]`](#mg-collection-validator-unset-database-collection)
* [`mg collection watch [DATABASE] [COLLECTION]`](#mg-collection-watch-database-collection)
* [`mg config edit`](#mg-config-edit)
* [`mg config show`](#mg-config-show)
* [`mg config switch [NAME]`](#mg-config-switch-name)
* [`mg db collections [DATABASE]`](#mg-db-collections-database)
* [`mg db databases`](#mg-db-databases)
* [`mg db drop [DATABASE]`](#mg-db-drop-database)
* [`mg db ping`](#mg-db-ping)
* [`mg db status`](#mg-db-status)
* [`mg db watch [DATABASE]`](#mg-db-watch-database)
* [`mg help [COMMAND]`](#mg-help-command)
* [`mg profiler clear [DATABASE]`](#mg-profiler-clear-database)
* [`mg profiler disable [DATABASE]`](#mg-profiler-disable-database)
* [`mg profiler enable [DATABASE]`](#mg-profiler-enable-database)
* [`mg profiler slow [DATABASE]`](#mg-profiler-slow-database)
* [`mg profiler status [DATABASE]`](#mg-profiler-status-database)
* [`mg user create [DATABASE] [USERNAME]`](#mg-user-create-database-username)
* [`mg user drop [DATABASE] [USERNAME]`](#mg-user-drop-database-username)
* [`mg user grant [DATABASE] [USERNAME] [ROLES]`](#mg-user-grant-database-username-roles)
* [`mg user list [DATABASE]`](#mg-user-list-database)
* [`mg user revoke [DATABASE] [USERNAME] [ROLES]`](#mg-user-revoke-database-username-roles)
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

## `mg backup dump [DATABASE]`

用 mongodump 备份指定数据库(需要 MongoDB Database Tools)

```
USAGE
  $ mg backup dump [DATABASE] [--json] [-c <value>] [--gzip] [-o <value>] [-u <value>]

ARGUMENTS
  [DATABASE]  要备份的数据库名, 省略时交互选择

FLAGS
  -c, --collection=<value>  只备份指定集合
  -o, --out=<value>         输出目录, 默认 <工作目录>/backups/<库名>-<时间戳>
  -u, --uri=<value>         [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --gzip                启用 gzip 压缩, 恢复时需带同样的 --gzip

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  用 mongodump 备份指定数据库(需要 MongoDB Database Tools)

ALIASES
  $ mg bk dump
  $ mg bk d

EXAMPLES
  $ mg backup dump app

  $ mg backup dump app --collection users --gzip

  $ mg backup dump app --out D:/backup/app
```

_See code: [src/commands/backup/dump.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/backup/dump.ts)_

## `mg backup restore [PATH]`

用 mongorestore 从 mongodump 产出的目录恢复数据(需要 MongoDB Database Tools)

```
USAGE
  $ mg backup restore [PATH] [--json] [--drop] [--gzip] [-u <value>]

ARGUMENTS
  [PATH]  mongodump 产出的备份目录, 省略时交互填写

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --drop         恢复前先删除目标库中已存在的集合
      --gzip         备份目录是 gzip 压缩的, 需要与备份时的设置一致

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  用 mongorestore 从 mongodump 产出的目录恢复数据(需要 MongoDB Database Tools)

ALIASES
  $ mg bk restore
  $ mg bk r

EXAMPLES
  $ mg backup restore ./backups/app-20261215-101500

  $ mg backup restore ./backups/app-20261215-101500 --drop --gzip
```

_See code: [src/commands/backup/restore.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/backup/restore.ts)_

## `mg collection aggregate [DATABASE] [COLLECTION] [PIPELINE]`

执行聚合管道, 结果以 EJSON 输出

```
USAGE
  $ mg collection aggregate [DATABASE] [COLLECTION] [PIPELINE] [--json] [-l <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [PIPELINE]    聚合管道, JSON 数组, 每个元素是一个 stage, 省略时交互填写

FLAGS
  -l, --limit=<value>  [default: 20] 最多返回的文档数, 0 表示不限制
  -u, --uri=<value>    [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  执行聚合管道, 结果以 EJSON 输出

ALIASES
  $ mg c aggregate
  $ mg c agg

EXAMPLES
  $ mg collection aggregate app users '[{"$match": {"age": {"$gt": 18}}}, {"$group": {"_id": "$city", "total": {"$sum": 1}}}]'

  $ mg collection aggregate app users '[{"$sort": {"age": -1}}]' --limit 5
```

_See code: [src/commands/collection/aggregate.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/aggregate.ts)_

## `mg collection count [DATABASE] [COLLECTION]`

统计集合中匹配过滤条件的文档数量

```
USAGE
  $ mg collection count [DATABASE] [COLLECTION] [--json] [--filter <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>     [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --filter=<value>  [default: {}] 过滤条件, JSON/EJSON 对象

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  统计集合中匹配过滤条件的文档数量

ALIASES
  $ mg c count
  $ mg c n

EXAMPLES
  $ mg collection count app users

  $ mg collection count app users --filter '{"age": {"$gte": 18}}'
```

_See code: [src/commands/collection/count.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/count.ts)_

## `mg collection create [DATABASE] [COLLECTION]`

显式创建集合, 可创建 capped(固定容量)集合

```
USAGE
  $ mg collection create [DATABASE] [COLLECTION] [--json] [--capped] [--max <value>] [--size <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择或输入新名称

FLAGS
  -u, --uri=<value>   [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --capped        创建固定容量集合, 写满后自动覆盖最旧文档
      --max=<value>   capped 集合的最大文档数, 仅配合 --capped 使用
      --size=<value>  capped 集合的容量上限(字节), 默认 1 MB

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  显式创建集合, 可创建 capped(固定容量)集合

ALIASES
  $ mg c create
  $ mg c c

EXAMPLES
  $ mg collection create app users

  $ mg collection create app logs --capped --size 1048576 --max 10000
```

_See code: [src/commands/collection/create.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/create.ts)_

## `mg collection delete [DATABASE] [COLLECTION] [FILTER]`

按条件删除文档, 默认只删除第一条, 加 --many 删除全部匹配项

```
USAGE
  $ mg collection delete [DATABASE] [COLLECTION] [FILTER] [--json] [--force] [-m] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [FILTER]      过滤条件, JSON/EJSON 对象, 省略时交互填写

FLAGS
  -m, --many         删除所有匹配的文档(默认只删除第一条)
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --force        确认清空集合(配合空过滤条件和 --many 使用)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  按条件删除文档, 默认只删除第一条, 加 --many 删除全部匹配项

ALIASES
  $ mg c delete
  $ mg c rm

EXAMPLES
  $ mg collection delete app users '{"name": "foo"}'

  $ mg collection delete app users '{"age": {"$lt": 18}}' --many

  $ mg collection delete app users '{}' --many --force
```

_See code: [src/commands/collection/delete.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/delete.ts)_

## `mg collection distinct [DATABASE] [COLLECTION] [FIELD]`

取出某个字段的去重值列表

```
USAGE
  $ mg collection distinct [DATABASE] [COLLECTION] [FIELD] [--json] [--filter <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [FIELD]       要去重的字段名, 支持点号路径如 address.city, 省略时交互填写

FLAGS
  -u, --uri=<value>     [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --filter=<value>  [default: {}] 过滤条件, JSON/EJSON 对象

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  取出某个字段的去重值列表

ALIASES
  $ mg c distinct
  $ mg c dist

EXAMPLES
  $ mg collection distinct app users city

  $ mg collection distinct app users city --filter '{"age": {"$gte": 18}}'
```

_See code: [src/commands/collection/distinct.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/distinct.ts)_

## `mg collection drop [DATABASE] [COLLECTION]`

删除整个集合(含全部文档与索引), 必须显式加 --force

```
USAGE
  $ mg collection drop [DATABASE] [COLLECTION] [--json] [--force] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --force        确认删除整个集合

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  删除整个集合(含全部文档与索引), 必须显式加 --force

ALIASES
  $ mg c drop
  $ mg c dp

EXAMPLES
  $ mg collection drop app users --force
```

_See code: [src/commands/collection/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/drop.ts)_

## `mg collection explain [DATABASE] [COLLECTION]`

查看查询的执行计划(executionStats), 用于判断是否走了索引

```
USAGE
  $ mg collection explain [DATABASE] [COLLECTION] [--json] [--filter <value>] [--sort <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>     [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --filter=<value>  [default: {}] 过滤条件, JSON/EJSON 对象
      --sort=<value>    排序条件, JSON 对象, 如 {"age": -1}

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查看查询的执行计划(executionStats), 用于判断是否走了索引

ALIASES
  $ mg c explain
  $ mg c ex

EXAMPLES
  $ mg collection explain app users --filter '{"age": {"$gte": 18}}'

  $ mg collection explain app users --filter '{"city": "sh"}' --sort '{"age": -1}'
```

_See code: [src/commands/collection/explain.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/explain.ts)_

## `mg collection find [DATABASE] [COLLECTION]`

按条件查询集合中的文档, 结果以 EJSON 输出

```
USAGE
  $ mg collection find [DATABASE] [COLLECTION] [--json] [--filter <value>] [-l <value>] [--projection <value>]
    [--sort <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -l, --limit=<value>       [default: 10] 最多返回的文档数, 0 表示不限制
  -u, --uri=<value>         [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --filter=<value>      [default: {}] 过滤条件, JSON/EJSON 对象, 如 {"age": {"$gt": 18}}
      --projection=<value>  字段投影, JSON 对象, 如 {"name": 1, "_id": 0}
      --sort=<value>        排序条件, JSON 对象, 如 {"createdAt": -1}

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  按条件查询集合中的文档, 结果以 EJSON 输出

ALIASES
  $ mg c find
  $ mg c f

EXAMPLES
  $ mg collection find app users

  $ mg collection find app users --filter '{"name": "foo"}' --limit 5

  $ mg collection find app users --sort '{"createdAt": -1}' --projection '{"name": 1}'
```

_See code: [src/commands/collection/find.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/find.ts)_

## `mg collection index [DATABASE] [COLLECTION]`

列出指定集合的所有索引

```
USAGE
  $ mg collection index [DATABASE] [COLLECTION] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出指定集合的所有索引

ALIASES
  $ mg collection indexes
  $ mg c indexes
  $ mg c idx

EXAMPLES
  $ mg collection index app users
```

_See code: [src/commands/collection/index/index.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/index/index.ts)_

## `mg collection index create [DATABASE] [COLLECTION] [KEYS]`

为集合创建索引

```
USAGE
  $ mg collection index create [DATABASE] [COLLECTION] [KEYS] [--json] [-n <value>] [--sparse] [--ttl <value>] [--unique] [-u
    <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [KEYS]        索引键, JSON 对象, 1 升序 -1 降序, 省略时交互填写

FLAGS
  -n, --name=<value>  索引名, 省略时由 MongoDB 按字段名生成
  -u, --uri=<value>   [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --sparse        稀疏索引, 只索引包含该字段的文档
      --ttl=<value>   TTL 索引的过期秒数, 仅用于日期类型字段
      --unique        唯一索引, 禁止重复值

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  为集合创建索引

ALIASES
  $ mg c index create
  $ mg c ic

EXAMPLES
  $ mg collection index create app users '{"name": 1}'

  $ mg collection index create app users '{"email": 1}' --unique --name uniq_email

  $ mg collection index create app users '{"createdAt": 1}' --ttl 3600
```

_See code: [src/commands/collection/index/create.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/index/create.ts)_

## `mg collection index drop [DATABASE] [COLLECTION] [NAME]`

删除集合上的指定索引(索引可重建, 不要求 --force)

```
USAGE
  $ mg collection index drop [DATABASE] [COLLECTION] [NAME] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [NAME]        要删除的索引名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  删除集合上的指定索引(索引可重建, 不要求 --force)

ALIASES
  $ mg c index drop
  $ mg c id

EXAMPLES
  $ mg collection index drop app users name_1
```

_See code: [src/commands/collection/index/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/index/drop.ts)_

## `mg collection insert [DATABASE] [COLLECTION] [DOCUMENT]`

向集合插入文档, 传对象插入一条, 传对象数组批量插入

```
USAGE
  $ mg collection insert [DATABASE] [COLLECTION] [DOCUMENT] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [DOCUMENT]    要插入的文档, JSON/EJSON; 传数组表示批量插入, 省略时交互填写

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  向集合插入文档, 传对象插入一条, 传对象数组批量插入

ALIASES
  $ mg c insert
  $ mg c i

EXAMPLES
  $ mg collection insert app users '{"name": "foo", "age": 20}'

  $ mg collection insert app users '[{"name": "foo"}, {"name": "bar"}]'
```

_See code: [src/commands/collection/insert.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/insert.ts)_

## `mg collection schema [DATABASE] [COLLECTION]`

查看集合结构: 已配置的 validator(JSON Schema) 与采样文档推断的字段类型、出现率

```
USAGE
  $ mg collection schema [DATABASE] [COLLECTION] [--json] [-s <value>] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -s, --sample=<value>  [default: 1000] 采样文档数, 用于推断字段结构, 0 表示不采样
  -u, --uri=<value>     [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查看集合结构: 已配置的 validator(JSON Schema) 与采样文档推断的字段类型、出现率

ALIASES
  $ mg c schema
  $ mg c s

EXAMPLES
  $ mg collection schema app users

  $ mg collection schema app users --sample 500
```

_See code: [src/commands/collection/schema.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/schema.ts)_

## `mg collection update [DATABASE] [COLLECTION] [FILTER] [UPDATE]`

按条件更新文档, 默认只更新第一条, 加 --many 更新全部匹配项

```
USAGE
  $ mg collection update [DATABASE] [COLLECTION] [FILTER] [UPDATE] [--json] [-m] [--upsert] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [FILTER]      过滤条件, JSON/EJSON 对象, 省略时交互填写
  [UPDATE]      更新文档, 需使用 $set/$inc 等更新操作符, 省略时交互填写

FLAGS
  -m, --many         更新所有匹配的文档(默认只更新第一条)
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --upsert       没有匹配文档时插入一条新文档

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  按条件更新文档, 默认只更新第一条, 加 --many 更新全部匹配项

ALIASES
  $ mg c update
  $ mg c u

EXAMPLES
  $ mg collection update app users '{"name": "foo"}' '{"$set": {"age": 21}}'

  $ mg collection update app users '{"age": {"$lt": 18}}' '{"$set": {"minor": true}}' --many
```

_See code: [src/commands/collection/update.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/update.ts)_

## `mg collection validator [DATABASE] [COLLECTION]`

查看集合的 validator(JSON Schema 或查询校验器) 以及 validationLevel、validationAction

```
USAGE
  $ mg collection validator [DATABASE] [COLLECTION] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查看集合的 validator(JSON Schema 或查询校验器) 以及 validationLevel、validationAction

ALIASES
  $ mg c validator
  $ mg c val

EXAMPLES
  $ mg collection validator app users

  $ mg collection validator app users --uri mongodb://localhost:27017
```

_See code: [src/commands/collection/validator/index.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/validator/index.ts)_

## `mg collection validator set [DATABASE] [COLLECTION] [SCHEMA]`

设置集合的 validator, 用 JSON Schema 或查询表达式校验写入的文档

```
USAGE
  $ mg collection validator set [DATABASE] [COLLECTION] [SCHEMA] [--json] [-a error|warn] [-f <value>] [-l strict|moderate]
    [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择
  [SCHEMA]      校验器 JSON/EJSON, 省略时交互填写或用 --file 指定文件

FLAGS
  -a, --action=<option>  校验不通过时的动作: error 拒绝写入, warn 记日志后放行(省略时沿用服务端当前值)
                         <options: error|warn>
  -f, --file=<value>     从文件读取校验器 JSON, 与位置参数 <schema> 二选一
  -l, --level=<option>   校验级别: strict 校验所有写入, moderate 只校验原本合规的文档(省略时沿用服务端当前值)
                         <options: strict|moderate>
  -u, --uri=<value>      [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  设置集合的 validator, 用 JSON Schema 或查询表达式校验写入的文档

ALIASES
  $ mg c validator set
  $ mg c vs

EXAMPLES
  $ mg collection validator set app users '{"$jsonSchema": {"bsonType": "object", "required": ["name"]}}'

  $ mg collection validator set app users --file schema.json --level moderate --action warn
```

_See code: [src/commands/collection/validator/set.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/validator/set.ts)_

## `mg collection validator unset [DATABASE] [COLLECTION]`

清除集合的 validator, 之后写入不再受校验规则约束(校验器可随时用 set 重新加回)

```
USAGE
  $ mg collection validator unset [DATABASE] [COLLECTION] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  清除集合的 validator, 之后写入不再受校验规则约束(校验器可随时用 set 重新加回)

ALIASES
  $ mg c validator unset
  $ mg c vu

EXAMPLES
  $ mg collection validator unset app users
```

_See code: [src/commands/collection/validator/unset.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/validator/unset.ts)_

## `mg collection watch [DATABASE] [COLLECTION]`

实时监听单个集合的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

```
USAGE
  $ mg collection watch [DATABASE] [COLLECTION] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]    数据库名, 省略时交互选择
  [COLLECTION]  集合名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  实时监听单个集合的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

ALIASES
  $ mg c watch
  $ mg c w

EXAMPLES
  $ mg collection watch app users
```

_See code: [src/commands/collection/watch.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/collection/watch.ts)_

## `mg config edit`

编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

```
USAGE
  $ mg config edit [--json] [-e]

FLAGS
  -e, --editor  交互式选择系统中可用的外部编辑器进行编辑

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

ALIASES
  $ mg cf edit
  $ mg cf e

EXAMPLES
  $ mg config edit

  $ mg config edit --editor
```

_See code: [src/commands/config/edit.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/config/edit.ts)_

## `mg config show`

列出所有的配置

```
USAGE
  $ mg config show [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ mg cf ls
  $ mg cf show
  $ mg cf cat

EXAMPLES
  $ mg config show
```

_See code: [src/commands/config/show.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/config/show.ts)_

## `mg config switch [NAME]`

切换配置文件中的默认(当前激活)配置档案

```
USAGE
  $ mg config switch [NAME] [--json]

ARGUMENTS
  [NAME]  要切换到的配置档案名, 省略时进入交互式选择

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  切换配置文件中的默认(当前激活)配置档案

ALIASES
  $ mg cf sw
  $ mg cf use

EXAMPLES
  $ mg config switch work

  $ mg config switch
```

_See code: [src/commands/config/switch.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/config/switch.ts)_

## `mg db collections [DATABASE]`

列出指定数据库下的所有集合

```
USAGE
  $ mg db collections [DATABASE] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  要查看的数据库名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出指定数据库下的所有集合

ALIASES
  $ mg db collections ls
  $ mg d collections
  $ mg d cls

EXAMPLES
  $ mg db collections app

  $ mg db collections app --uri mongodb://localhost:27017
```

_See code: [src/commands/db/collections.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/db/collections.ts)_

## `mg db databases`

列出当前连接下所有数据库及其占用的磁盘空间

```
USAGE
  $ mg db databases [--json] [-u <value>]

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出当前连接下所有数据库及其占用的磁盘空间

ALIASES
  $ mg db ls
  $ mg d databases
  $ mg d ls

EXAMPLES
  $ mg db databases

  $ mg db databases --uri mongodb://localhost:27017
```

_See code: [src/commands/db/databases.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/db/databases.ts)_

## `mg db drop [DATABASE]`

删除整个数据库(含全部集合), 必须显式加 --force

```
USAGE
  $ mg db drop [DATABASE] [--json] [--force] [-u <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --force        确认删除整个数据库

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  删除整个数据库(含全部集合), 必须显式加 --force

ALIASES
  $ mg d drop
  $ mg d dp

EXAMPLES
  $ mg db drop app --force
```

_See code: [src/commands/db/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/db/drop.ts)_

## `mg db ping`

测试 MongoDB 连接是否可用, 并返回服务端版本与往返延迟

```
USAGE
  $ mg db ping [--json] [-u <value>]

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  测试 MongoDB 连接是否可用, 并返回服务端版本与往返延迟

ALIASES
  $ mg d ping
  $ mg d pg

EXAMPLES
  $ mg db ping

  $ mg db ping --uri mongodb://localhost:27017
```

_See code: [src/commands/db/ping.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/db/ping.ts)_

## `mg db status`

查看 MongoDB 服务端运行状态: 版本、运行时长、连接数、内存与读写计数

```
USAGE
  $ mg db status [--json] [-u <value>]

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查看 MongoDB 服务端运行状态: 版本、运行时长、连接数、内存与读写计数

ALIASES
  $ mg d status
  $ mg d st

EXAMPLES
  $ mg db status
```

_See code: [src/commands/db/status.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/db/status.ts)_

## `mg db watch [DATABASE]`

实时监听整个数据库的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

```
USAGE
  $ mg db watch [DATABASE] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  实时监听整个数据库的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

ALIASES
  $ mg d watch
  $ mg d w

EXAMPLES
  $ mg db watch app
```

_See code: [src/commands/db/watch.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/db/watch.ts)_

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

## `mg profiler clear [DATABASE]`

清空 system.profile 中的历史记录(需先关闭 profiler)

```
USAGE
  $ mg profiler clear [DATABASE] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  清空 system.profile 中的历史记录(需先关闭 profiler)

ALIASES
  $ mg p clear
  $ mg p cl

EXAMPLES
  $ mg profiler clear app
```

_See code: [src/commands/profiler/clear.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/profiler/clear.ts)_

## `mg profiler disable [DATABASE]`

关闭数据库 profiler(级别归零), 保留已有的 system.profile 记录

```
USAGE
  $ mg profiler disable [DATABASE] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  关闭数据库 profiler(级别归零), 保留已有的 system.profile 记录

ALIASES
  $ mg p disable
  $ mg p off

EXAMPLES
  $ mg profiler disable app
```

_See code: [src/commands/profiler/disable.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/profiler/disable.ts)_

## `mg profiler enable [DATABASE]`

开启数据库 profiler, 可指定级别、慢操作阈值与采样率

```
USAGE
  $ mg profiler enable [DATABASE] [--json] [--filter <value>] [-l <value>] [--sample-rate <value>] [-s <value>] [-u
    <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -l, --level=<value>        [default: 1] 1 只记录慢操作, 2 记录所有操作
  -s, --slow-ms=<value>      慢操作阈值(毫秒), 省略时沿用服务端当前值
  -u, --uri=<value>          [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --filter=<value>       只记录匹配该条件的操作, JSON/EJSON 对象
      --sample-rate=<value>  采样率 0~1, 1 表示全量记录(默认沿用服务端当前值)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  开启数据库 profiler, 可指定级别、慢操作阈值与采样率

ALIASES
  $ mg p enable
  $ mg p on

EXAMPLES
  $ mg profiler enable app

  $ mg profiler enable app --level 2

  $ mg profiler enable app --slow-ms 50 --sample-rate 0.5
```

_See code: [src/commands/profiler/enable.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/profiler/enable.ts)_

## `mg profiler slow [DATABASE]`

查看 system.profile 记录的慢操作, 按时间倒序

```
USAGE
  $ mg profiler slow [DATABASE] [--json] [--collection <value>] [-l <value>] [--min-millis <value>] [--op <value>]
    [--since <value>] [-u <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -l, --limit=<value>       [default: 20] 最多返回条数, 0 表示不限制
  -u, --uri=<value>         [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --collection=<value>  只看指定集合上的操作
      --min-millis=<value>  只看耗时不低于该毫秒数的操作
      --op=<value>          只看指定操作类型, 如 query/insert/update/remove/command
      --since=<value>       只看最近多少分钟内产生的记录

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查看 system.profile 记录的慢操作, 按时间倒序

ALIASES
  $ mg p slow
  $ mg p s

EXAMPLES
  $ mg profiler slow app

  $ mg profiler slow app --min-millis 100 --limit 50

  $ mg profiler slow app --collection users --since 30 --op query
```

_See code: [src/commands/profiler/slow.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/profiler/slow.ts)_

## `mg profiler status [DATABASE]`

查看数据库 profiler 状态: 级别、慢操作阈值与采样率

```
USAGE
  $ mg profiler status [DATABASE] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  数据库名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查看数据库 profiler 状态: 级别、慢操作阈值与采样率

ALIASES
  $ mg p status
  $ mg p st

EXAMPLES
  $ mg profiler status app
```

_See code: [src/commands/profiler/status.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/profiler/status.ts)_

## `mg user create [DATABASE] [USERNAME]`

在指定数据库上创建用户, 省略 --password 时交互输入密码

```
USAGE
  $ mg user create [DATABASE] [USERNAME] [--json] [-p <value>] [--roles <value>] [-u <value>]

ARGUMENTS
  [DATABASE]  用户所属的数据库(认证库), 省略时交互选择
  [USERNAME]  用户名, 省略时交互填写

FLAGS
  -p, --password=<value>  用户密码, 省略时交互输入
  -u, --uri=<value>       [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --roles=<value>     [default: ["readWrite"]] 角色列表, JSON 数组; 省略时授予当前库 readWrite

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  在指定数据库上创建用户, 省略 --password 时交互输入密码

ALIASES
  $ mg u create
  $ mg u c

EXAMPLES
  $ mg user create app appUser

  $ mg user create app appUser --roles '[{"role": "readWrite", "db": "app"}]'
```

_See code: [src/commands/user/create.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/user/create.ts)_

## `mg user drop [DATABASE] [USERNAME]`

删除指定数据库上的用户, 必须显式加 --force

```
USAGE
  $ mg user drop [DATABASE] [USERNAME] [--json] [--force] [-u <value>]

ARGUMENTS
  [DATABASE]  用户所属的数据库(认证库), 省略时交互选择
  [USERNAME]  要删除的用户名, 省略时交互选择

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)
      --force        确认删除该用户

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  删除指定数据库上的用户, 必须显式加 --force

ALIASES
  $ mg u drop
  $ mg u rm

EXAMPLES
  $ mg user drop app appUser --force
```

_See code: [src/commands/user/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/user/drop.ts)_

## `mg user grant [DATABASE] [USERNAME] [ROLES]`

给用户追加角色(不会覆盖已有角色)

```
USAGE
  $ mg user grant [DATABASE] [USERNAME] [ROLES] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  用户所属的数据库(认证库), 省略时交互选择
  [USERNAME]  用户名, 省略时交互选择
  [ROLES]     要追加的角色, JSON 数组, 省略时交互填写

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  给用户追加角色(不会覆盖已有角色)

ALIASES
  $ mg u grant
  $ mg u g

EXAMPLES
  $ mg user grant app appUser '["read"]'

  $ mg user grant app appUser '[{"role": "readWrite", "db": "other"}]'
```

_See code: [src/commands/user/grant.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/user/grant.ts)_

## `mg user list [DATABASE]`

列出指定数据库的用户, 加 --all 列出所有数据库的用户

```
USAGE
  $ mg user list [DATABASE] [--json] [-a] [-u <value>]

ARGUMENTS
  [DATABASE]  要查询的数据库名, 省略时交互选择

FLAGS
  -a, --all          列出所有数据库上的用户
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出指定数据库的用户, 加 --all 列出所有数据库的用户

ALIASES
  $ mg user ls
  $ mg u list
  $ mg u ls

EXAMPLES
  $ mg user list app

  $ mg user list admin --all
```

_See code: [src/commands/user/list.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/user/list.ts)_

## `mg user revoke [DATABASE] [USERNAME] [ROLES]`

撤销用户的指定角色(不影响其他角色)

```
USAGE
  $ mg user revoke [DATABASE] [USERNAME] [ROLES] [--json] [-u <value>]

ARGUMENTS
  [DATABASE]  用户所属的数据库(认证库), 省略时交互选择
  [USERNAME]  用户名, 省略时交互选择
  [ROLES]     要撤销的角色, JSON 数组, 省略时交互填写

FLAGS
  -u, --uri=<value>  [env: MG_MONGODB_URI] MongoDB 连接串, 省略时取当前配置档案的 uri (可用 mg config edit 维护)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  撤销用户的指定角色(不影响其他角色)

ALIASES
  $ mg u revoke
  $ mg u rv

EXAMPLES
  $ mg user revoke app appUser '[{"role": "readWrite", "db": "app"}]'
```

_See code: [src/commands/user/revoke.ts](https://github.com/lipanpan-hub/mongodev/blob/v2.0.0/src/commands/user/revoke.ts)_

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
