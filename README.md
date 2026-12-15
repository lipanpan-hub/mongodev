@lppx/mongodev
=================

a cli tool for mongodb dev


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/@lppx/mongodev.svg)](https://npmjs.org/package/@lppx/mongodev)
[![Downloads/week](https://img.shields.io/npm/dw/@lppx/mongodev.svg)](https://npmjs.org/package/@lppx/mongodev)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g @lppx/mongodev
$ mg COMMAND
running command...
$ mg (--version)
@lppx/mongodev/1.0.0 win32-x64 node-v24.22.2
$ mg --help [COMMAND]
USAGE
  $ mg COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`mg autocomplete [SHELL]`](#mg-autocomplete-shell)
* [`mg backup dump [DATABASE]`](#mg-backup-dump-database)
* [`mg backup restore [PATH]`](#mg-backup-restore-path)
* [`mg bk d [DATABASE]`](#mg-bk-d-database)
* [`mg bk dump [DATABASE]`](#mg-bk-dump-database)
* [`mg bk r [PATH]`](#mg-bk-r-path)
* [`mg bk restore [PATH]`](#mg-bk-restore-path)
* [`mg c agg [DATABASE] [COLLECTION] [PIPELINE]`](#mg-c-agg-database-collection-pipeline)
* [`mg c aggregate [DATABASE] [COLLECTION] [PIPELINE]`](#mg-c-aggregate-database-collection-pipeline)
* [`mg c c [DATABASE] [COLLECTION]`](#mg-c-c-database-collection)
* [`mg c count [DATABASE] [COLLECTION]`](#mg-c-count-database-collection)
* [`mg c create [DATABASE] [COLLECTION]`](#mg-c-create-database-collection)
* [`mg c delete [DATABASE] [COLLECTION] [FILTER]`](#mg-c-delete-database-collection-filter)
* [`mg c dist [DATABASE] [COLLECTION] [FIELD]`](#mg-c-dist-database-collection-field)
* [`mg c distinct [DATABASE] [COLLECTION] [FIELD]`](#mg-c-distinct-database-collection-field)
* [`mg c dp [DATABASE] [COLLECTION]`](#mg-c-dp-database-collection)
* [`mg c drop [DATABASE] [COLLECTION]`](#mg-c-drop-database-collection)
* [`mg c ex [DATABASE] [COLLECTION]`](#mg-c-ex-database-collection)
* [`mg c explain [DATABASE] [COLLECTION]`](#mg-c-explain-database-collection)
* [`mg c f [DATABASE] [COLLECTION]`](#mg-c-f-database-collection)
* [`mg c find [DATABASE] [COLLECTION]`](#mg-c-find-database-collection)
* [`mg c i [DATABASE] [COLLECTION] [DOCUMENT]`](#mg-c-i-database-collection-document)
* [`mg c ic [DATABASE] [COLLECTION] [KEYS]`](#mg-c-ic-database-collection-keys)
* [`mg c id [DATABASE] [COLLECTION] [NAME]`](#mg-c-id-database-collection-name)
* [`mg c idx [DATABASE] [COLLECTION]`](#mg-c-idx-database-collection)
* [`mg c index create [DATABASE] [COLLECTION] [KEYS]`](#mg-c-index-create-database-collection-keys)
* [`mg c index drop [DATABASE] [COLLECTION] [NAME]`](#mg-c-index-drop-database-collection-name)
* [`mg c indexes [DATABASE] [COLLECTION]`](#mg-c-indexes-database-collection)
* [`mg c insert [DATABASE] [COLLECTION] [DOCUMENT]`](#mg-c-insert-database-collection-document)
* [`mg c n [DATABASE] [COLLECTION]`](#mg-c-n-database-collection)
* [`mg c rm [DATABASE] [COLLECTION] [FILTER]`](#mg-c-rm-database-collection-filter)
* [`mg c u [DATABASE] [COLLECTION] [FILTER] [UPDATE]`](#mg-c-u-database-collection-filter-update)
* [`mg c update [DATABASE] [COLLECTION] [FILTER] [UPDATE]`](#mg-c-update-database-collection-filter-update)
* [`mg c w [DATABASE] [COLLECTION]`](#mg-c-w-database-collection)
* [`mg c watch [DATABASE] [COLLECTION]`](#mg-c-watch-database-collection)
* [`mg cf cat`](#mg-cf-cat)
* [`mg cf e`](#mg-cf-e)
* [`mg cf edit`](#mg-cf-edit)
* [`mg cf ls`](#mg-cf-ls)
* [`mg cf show`](#mg-cf-show)
* [`mg cf sw [NAME]`](#mg-cf-sw-name)
* [`mg cf use [NAME]`](#mg-cf-use-name)
* [`mg collection aggregate [DATABASE] [COLLECTION] [PIPELINE]`](#mg-collection-aggregate-database-collection-pipeline)
* [`mg collection count [DATABASE] [COLLECTION]`](#mg-collection-count-database-collection)
* [`mg collection create [DATABASE] [COLLECTION]`](#mg-collection-create-database-collection)
* [`mg collection delete [DATABASE] [COLLECTION] [FILTER]`](#mg-collection-delete-database-collection-filter)
* [`mg collection distinct [DATABASE] [COLLECTION] [FIELD]`](#mg-collection-distinct-database-collection-field)
* [`mg collection drop [DATABASE] [COLLECTION]`](#mg-collection-drop-database-collection)
* [`mg collection explain [DATABASE] [COLLECTION]`](#mg-collection-explain-database-collection)
* [`mg collection find [DATABASE] [COLLECTION]`](#mg-collection-find-database-collection)
* [`mg collection index create [DATABASE] [COLLECTION] [KEYS]`](#mg-collection-index-create-database-collection-keys)
* [`mg collection index drop [DATABASE] [COLLECTION] [NAME]`](#mg-collection-index-drop-database-collection-name)
* [`mg collection indexes [DATABASE] [COLLECTION]`](#mg-collection-indexes-database-collection)
* [`mg collection insert [DATABASE] [COLLECTION] [DOCUMENT]`](#mg-collection-insert-database-collection-document)
* [`mg collection update [DATABASE] [COLLECTION] [FILTER] [UPDATE]`](#mg-collection-update-database-collection-filter-update)
* [`mg collection watch [DATABASE] [COLLECTION]`](#mg-collection-watch-database-collection)
* [`mg config edit`](#mg-config-edit)
* [`mg config show`](#mg-config-show)
* [`mg config switch [NAME]`](#mg-config-switch-name)
* [`mg d cls [DATABASE]`](#mg-d-cls-database)
* [`mg d collections [DATABASE]`](#mg-d-collections-database)
* [`mg d databases`](#mg-d-databases)
* [`mg d dp [DATABASE]`](#mg-d-dp-database)
* [`mg d drop [DATABASE]`](#mg-d-drop-database)
* [`mg d ls`](#mg-d-ls)
* [`mg d pg`](#mg-d-pg)
* [`mg d ping`](#mg-d-ping)
* [`mg d st`](#mg-d-st)
* [`mg d status`](#mg-d-status)
* [`mg d w [DATABASE]`](#mg-d-w-database)
* [`mg d watch [DATABASE]`](#mg-d-watch-database)
* [`mg db collections [DATABASE]`](#mg-db-collections-database)
* [`mg db collections ls [DATABASE]`](#mg-db-collections-ls-database)
* [`mg db databases`](#mg-db-databases)
* [`mg db drop [DATABASE]`](#mg-db-drop-database)
* [`mg db ls`](#mg-db-ls)
* [`mg db ping`](#mg-db-ping)
* [`mg db status`](#mg-db-status)
* [`mg db watch [DATABASE]`](#mg-db-watch-database)
* [`mg help [COMMAND]`](#mg-help-command)
* [`mg p cl [DATABASE]`](#mg-p-cl-database)
* [`mg p clear [DATABASE]`](#mg-p-clear-database)
* [`mg p disable [DATABASE]`](#mg-p-disable-database)
* [`mg p enable [DATABASE]`](#mg-p-enable-database)
* [`mg p off [DATABASE]`](#mg-p-off-database)
* [`mg p on [DATABASE]`](#mg-p-on-database)
* [`mg p s [DATABASE]`](#mg-p-s-database)
* [`mg p slow [DATABASE]`](#mg-p-slow-database)
* [`mg p st [DATABASE]`](#mg-p-st-database)
* [`mg p status [DATABASE]`](#mg-p-status-database)
* [`mg profiler clear [DATABASE]`](#mg-profiler-clear-database)
* [`mg profiler disable [DATABASE]`](#mg-profiler-disable-database)
* [`mg profiler enable [DATABASE]`](#mg-profiler-enable-database)
* [`mg profiler slow [DATABASE]`](#mg-profiler-slow-database)
* [`mg profiler status [DATABASE]`](#mg-profiler-status-database)
* [`mg u c [DATABASE] [USERNAME]`](#mg-u-c-database-username)
* [`mg u create [DATABASE] [USERNAME]`](#mg-u-create-database-username)
* [`mg u drop [DATABASE] [USERNAME]`](#mg-u-drop-database-username)
* [`mg u g [DATABASE] [USERNAME] [ROLES]`](#mg-u-g-database-username-roles)
* [`mg u grant [DATABASE] [USERNAME] [ROLES]`](#mg-u-grant-database-username-roles)
* [`mg u list [DATABASE]`](#mg-u-list-database)
* [`mg u ls [DATABASE]`](#mg-u-ls-database)
* [`mg u revoke [DATABASE] [USERNAME] [ROLES]`](#mg-u-revoke-database-username-roles)
* [`mg u rm [DATABASE] [USERNAME]`](#mg-u-rm-database-username)
* [`mg u rv [DATABASE] [USERNAME] [ROLES]`](#mg-u-rv-database-username-roles)
* [`mg user create [DATABASE] [USERNAME]`](#mg-user-create-database-username)
* [`mg user drop [DATABASE] [USERNAME]`](#mg-user-drop-database-username)
* [`mg user grant [DATABASE] [USERNAME] [ROLES]`](#mg-user-grant-database-username-roles)
* [`mg user list [DATABASE]`](#mg-user-list-database)
* [`mg user ls [DATABASE]`](#mg-user-ls-database)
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

_See code: [src/commands/backup/dump.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/backup/dump.ts)_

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

_See code: [src/commands/backup/restore.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/backup/restore.ts)_

## `mg bk d [DATABASE]`

用 mongodump 备份指定数据库(需要 MongoDB Database Tools)

```
USAGE
  $ mg bk d [DATABASE] [--json] [-c <value>] [--gzip] [-o <value>] [-u <value>]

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
  $ mg bk d app

  $ mg bk d app --collection users --gzip

  $ mg bk d app --out D:/backup/app
```

## `mg bk dump [DATABASE]`

用 mongodump 备份指定数据库(需要 MongoDB Database Tools)

```
USAGE
  $ mg bk dump [DATABASE] [--json] [-c <value>] [--gzip] [-o <value>] [-u <value>]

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
  $ mg bk dump app

  $ mg bk dump app --collection users --gzip

  $ mg bk dump app --out D:/backup/app
```

## `mg bk r [PATH]`

用 mongorestore 从 mongodump 产出的目录恢复数据(需要 MongoDB Database Tools)

```
USAGE
  $ mg bk r [PATH] [--json] [--drop] [--gzip] [-u <value>]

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
  $ mg bk r ./backups/app-20261215-101500

  $ mg bk r ./backups/app-20261215-101500 --drop --gzip
```

## `mg bk restore [PATH]`

用 mongorestore 从 mongodump 产出的目录恢复数据(需要 MongoDB Database Tools)

```
USAGE
  $ mg bk restore [PATH] [--json] [--drop] [--gzip] [-u <value>]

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
  $ mg bk restore ./backups/app-20261215-101500

  $ mg bk restore ./backups/app-20261215-101500 --drop --gzip
```

## `mg c agg [DATABASE] [COLLECTION] [PIPELINE]`

执行聚合管道, 结果以 EJSON 输出

```
USAGE
  $ mg c agg [DATABASE] [COLLECTION] [PIPELINE] [--json] [-l <value>] [-u <value>]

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
  $ mg c agg app users '[{"$match": {"age": {"$gt": 18}}}, {"$group": {"_id": "$city", "total": {"$sum": 1}}}]'

  $ mg c agg app users '[{"$sort": {"age": -1}}]' --limit 5
```

## `mg c aggregate [DATABASE] [COLLECTION] [PIPELINE]`

执行聚合管道, 结果以 EJSON 输出

```
USAGE
  $ mg c aggregate [DATABASE] [COLLECTION] [PIPELINE] [--json] [-l <value>] [-u <value>]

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
  $ mg c aggregate app users '[{"$match": {"age": {"$gt": 18}}}, {"$group": {"_id": "$city", "total": {"$sum": 1}}}]'

  $ mg c aggregate app users '[{"$sort": {"age": -1}}]' --limit 5
```

## `mg c c [DATABASE] [COLLECTION]`

显式创建集合, 可创建 capped(固定容量)集合

```
USAGE
  $ mg c c [DATABASE] [COLLECTION] [--json] [--capped] [--max <value>] [--size <value>] [-u <value>]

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
  $ mg c c app users

  $ mg c c app logs --capped --size 1048576 --max 10000
```

## `mg c count [DATABASE] [COLLECTION]`

统计集合中匹配过滤条件的文档数量

```
USAGE
  $ mg c count [DATABASE] [COLLECTION] [--json] [--filter <value>] [-u <value>]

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
  $ mg c count app users

  $ mg c count app users --filter '{"age": {"$gte": 18}}'
```

## `mg c create [DATABASE] [COLLECTION]`

显式创建集合, 可创建 capped(固定容量)集合

```
USAGE
  $ mg c create [DATABASE] [COLLECTION] [--json] [--capped] [--max <value>] [--size <value>] [-u <value>]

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
  $ mg c create app users

  $ mg c create app logs --capped --size 1048576 --max 10000
```

## `mg c delete [DATABASE] [COLLECTION] [FILTER]`

按条件删除文档, 默认只删除第一条, 加 --many 删除全部匹配项

```
USAGE
  $ mg c delete [DATABASE] [COLLECTION] [FILTER] [--json] [--force] [-m] [-u <value>]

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
  $ mg c delete app users '{"name": "foo"}'

  $ mg c delete app users '{"age": {"$lt": 18}}' --many

  $ mg c delete app users '{}' --many --force
```

## `mg c dist [DATABASE] [COLLECTION] [FIELD]`

取出某个字段的去重值列表

```
USAGE
  $ mg c dist [DATABASE] [COLLECTION] [FIELD] [--json] [--filter <value>] [-u <value>]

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
  $ mg c dist app users city

  $ mg c dist app users city --filter '{"age": {"$gte": 18}}'
```

## `mg c distinct [DATABASE] [COLLECTION] [FIELD]`

取出某个字段的去重值列表

```
USAGE
  $ mg c distinct [DATABASE] [COLLECTION] [FIELD] [--json] [--filter <value>] [-u <value>]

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
  $ mg c distinct app users city

  $ mg c distinct app users city --filter '{"age": {"$gte": 18}}'
```

## `mg c dp [DATABASE] [COLLECTION]`

删除整个集合(含全部文档与索引), 必须显式加 --force

```
USAGE
  $ mg c dp [DATABASE] [COLLECTION] [--json] [--force] [-u <value>]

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
  $ mg c dp app users --force
```

## `mg c drop [DATABASE] [COLLECTION]`

删除整个集合(含全部文档与索引), 必须显式加 --force

```
USAGE
  $ mg c drop [DATABASE] [COLLECTION] [--json] [--force] [-u <value>]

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
  $ mg c drop app users --force
```

## `mg c ex [DATABASE] [COLLECTION]`

查看查询的执行计划(executionStats), 用于判断是否走了索引

```
USAGE
  $ mg c ex [DATABASE] [COLLECTION] [--json] [--filter <value>] [--sort <value>] [-u <value>]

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
  $ mg c ex app users --filter '{"age": {"$gte": 18}}'

  $ mg c ex app users --filter '{"city": "sh"}' --sort '{"age": -1}'
```

## `mg c explain [DATABASE] [COLLECTION]`

查看查询的执行计划(executionStats), 用于判断是否走了索引

```
USAGE
  $ mg c explain [DATABASE] [COLLECTION] [--json] [--filter <value>] [--sort <value>] [-u <value>]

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
  $ mg c explain app users --filter '{"age": {"$gte": 18}}'

  $ mg c explain app users --filter '{"city": "sh"}' --sort '{"age": -1}'
```

## `mg c f [DATABASE] [COLLECTION]`

按条件查询集合中的文档, 结果以 EJSON 输出

```
USAGE
  $ mg c f [DATABASE] [COLLECTION] [--json] [--filter <value>] [-l <value>] [--projection <value>]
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
  $ mg c f app users

  $ mg c f app users --filter '{"name": "foo"}' --limit 5

  $ mg c f app users --sort '{"createdAt": -1}' --projection '{"name": 1}'
```

## `mg c find [DATABASE] [COLLECTION]`

按条件查询集合中的文档, 结果以 EJSON 输出

```
USAGE
  $ mg c find [DATABASE] [COLLECTION] [--json] [--filter <value>] [-l <value>] [--projection <value>]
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
  $ mg c find app users

  $ mg c find app users --filter '{"name": "foo"}' --limit 5

  $ mg c find app users --sort '{"createdAt": -1}' --projection '{"name": 1}'
```

## `mg c i [DATABASE] [COLLECTION] [DOCUMENT]`

向集合插入文档, 传对象插入一条, 传对象数组批量插入

```
USAGE
  $ mg c i [DATABASE] [COLLECTION] [DOCUMENT] [--json] [-u <value>]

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
  $ mg c i app users '{"name": "foo", "age": 20}'

  $ mg c i app users '[{"name": "foo"}, {"name": "bar"}]'
```

## `mg c ic [DATABASE] [COLLECTION] [KEYS]`

为集合创建索引

```
USAGE
  $ mg c ic [DATABASE] [COLLECTION] [KEYS] [--json] [-n <value>] [--sparse] [--ttl <value>] [--unique] [-u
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
  $ mg c ic app users '{"name": 1}'

  $ mg c ic app users '{"email": 1}' --unique --name uniq_email

  $ mg c ic app users '{"createdAt": 1}' --ttl 3600
```

## `mg c id [DATABASE] [COLLECTION] [NAME]`

删除集合上的指定索引(索引可重建, 不要求 --force)

```
USAGE
  $ mg c id [DATABASE] [COLLECTION] [NAME] [--json] [-u <value>]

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
  $ mg c id app users name_1
```

## `mg c idx [DATABASE] [COLLECTION]`

列出指定集合的所有索引

```
USAGE
  $ mg c idx [DATABASE] [COLLECTION] [--json] [-u <value>]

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
  $ mg c indexes
  $ mg c idx

EXAMPLES
  $ mg c idx app users
```

## `mg c index create [DATABASE] [COLLECTION] [KEYS]`

为集合创建索引

```
USAGE
  $ mg c index create [DATABASE] [COLLECTION] [KEYS] [--json] [-n <value>] [--sparse] [--ttl <value>] [--unique] [-u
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
  $ mg c index create app users '{"name": 1}'

  $ mg c index create app users '{"email": 1}' --unique --name uniq_email

  $ mg c index create app users '{"createdAt": 1}' --ttl 3600
```

## `mg c index drop [DATABASE] [COLLECTION] [NAME]`

删除集合上的指定索引(索引可重建, 不要求 --force)

```
USAGE
  $ mg c index drop [DATABASE] [COLLECTION] [NAME] [--json] [-u <value>]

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
  $ mg c index drop app users name_1
```

## `mg c indexes [DATABASE] [COLLECTION]`

列出指定集合的所有索引

```
USAGE
  $ mg c indexes [DATABASE] [COLLECTION] [--json] [-u <value>]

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
  $ mg c indexes
  $ mg c idx

EXAMPLES
  $ mg c indexes app users
```

## `mg c insert [DATABASE] [COLLECTION] [DOCUMENT]`

向集合插入文档, 传对象插入一条, 传对象数组批量插入

```
USAGE
  $ mg c insert [DATABASE] [COLLECTION] [DOCUMENT] [--json] [-u <value>]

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
  $ mg c insert app users '{"name": "foo", "age": 20}'

  $ mg c insert app users '[{"name": "foo"}, {"name": "bar"}]'
```

## `mg c n [DATABASE] [COLLECTION]`

统计集合中匹配过滤条件的文档数量

```
USAGE
  $ mg c n [DATABASE] [COLLECTION] [--json] [--filter <value>] [-u <value>]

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
  $ mg c n app users

  $ mg c n app users --filter '{"age": {"$gte": 18}}'
```

## `mg c rm [DATABASE] [COLLECTION] [FILTER]`

按条件删除文档, 默认只删除第一条, 加 --many 删除全部匹配项

```
USAGE
  $ mg c rm [DATABASE] [COLLECTION] [FILTER] [--json] [--force] [-m] [-u <value>]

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
  $ mg c rm app users '{"name": "foo"}'

  $ mg c rm app users '{"age": {"$lt": 18}}' --many

  $ mg c rm app users '{}' --many --force
```

## `mg c u [DATABASE] [COLLECTION] [FILTER] [UPDATE]`

按条件更新文档, 默认只更新第一条, 加 --many 更新全部匹配项

```
USAGE
  $ mg c u [DATABASE] [COLLECTION] [FILTER] [UPDATE] [--json] [-m] [--upsert] [-u <value>]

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
  $ mg c u app users '{"name": "foo"}' '{"$set": {"age": 21}}'

  $ mg c u app users '{"age": {"$lt": 18}}' '{"$set": {"minor": true}}' --many
```

## `mg c update [DATABASE] [COLLECTION] [FILTER] [UPDATE]`

按条件更新文档, 默认只更新第一条, 加 --many 更新全部匹配项

```
USAGE
  $ mg c update [DATABASE] [COLLECTION] [FILTER] [UPDATE] [--json] [-m] [--upsert] [-u <value>]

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
  $ mg c update app users '{"name": "foo"}' '{"$set": {"age": 21}}'

  $ mg c update app users '{"age": {"$lt": 18}}' '{"$set": {"minor": true}}' --many
```

## `mg c w [DATABASE] [COLLECTION]`

实时监听单个集合的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

```
USAGE
  $ mg c w [DATABASE] [COLLECTION] [--json] [-u <value>]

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
  $ mg c w app users
```

## `mg c watch [DATABASE] [COLLECTION]`

实时监听单个集合的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

```
USAGE
  $ mg c watch [DATABASE] [COLLECTION] [--json] [-u <value>]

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
  $ mg c watch app users
```

## `mg cf cat`

列出所有的配置

```
USAGE
  $ mg cf cat [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ mg cf ls
  $ mg cf show
  $ mg cf cat

EXAMPLES
  $ mg cf cat
```

## `mg cf e`

编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

```
USAGE
  $ mg cf e [--json] [-e]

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
  $ mg cf e

  $ mg cf e --editor
```

## `mg cf edit`

编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

```
USAGE
  $ mg cf edit [--json] [-e]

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
  $ mg cf edit

  $ mg cf edit --editor
```

## `mg cf ls`

列出所有的配置

```
USAGE
  $ mg cf ls [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ mg cf ls
  $ mg cf show
  $ mg cf cat

EXAMPLES
  $ mg cf ls
```

## `mg cf show`

列出所有的配置

```
USAGE
  $ mg cf show [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ mg cf ls
  $ mg cf show
  $ mg cf cat

EXAMPLES
  $ mg cf show
```

## `mg cf sw [NAME]`

切换配置文件中的默认(当前激活)配置档案

```
USAGE
  $ mg cf sw [NAME] [--json]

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
  $ mg cf sw work

  $ mg cf sw
```

## `mg cf use [NAME]`

切换配置文件中的默认(当前激活)配置档案

```
USAGE
  $ mg cf use [NAME] [--json]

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
  $ mg cf use work

  $ mg cf use
```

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

_See code: [src/commands/collection/aggregate.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/aggregate.ts)_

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

_See code: [src/commands/collection/count.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/count.ts)_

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

_See code: [src/commands/collection/create.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/create.ts)_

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

_See code: [src/commands/collection/delete.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/delete.ts)_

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

_See code: [src/commands/collection/distinct.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/distinct.ts)_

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

_See code: [src/commands/collection/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/drop.ts)_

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

_See code: [src/commands/collection/explain.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/explain.ts)_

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

_See code: [src/commands/collection/find.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/find.ts)_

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

_See code: [src/commands/collection/index/create.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/index/create.ts)_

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

_See code: [src/commands/collection/index/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/index/drop.ts)_

## `mg collection indexes [DATABASE] [COLLECTION]`

列出指定集合的所有索引

```
USAGE
  $ mg collection indexes [DATABASE] [COLLECTION] [--json] [-u <value>]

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
  $ mg c indexes
  $ mg c idx

EXAMPLES
  $ mg collection indexes app users
```

_See code: [src/commands/collection/indexes.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/indexes.ts)_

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

_See code: [src/commands/collection/insert.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/insert.ts)_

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

_See code: [src/commands/collection/update.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/update.ts)_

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

_See code: [src/commands/collection/watch.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/collection/watch.ts)_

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

_See code: [src/commands/config/edit.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/config/edit.ts)_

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

_See code: [src/commands/config/show.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/config/show.ts)_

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

_See code: [src/commands/config/switch.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/config/switch.ts)_

## `mg d cls [DATABASE]`

列出指定数据库下的所有集合

```
USAGE
  $ mg d cls [DATABASE] [--json] [-u <value>]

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
  $ mg d cls app

  $ mg d cls app --uri mongodb://localhost:27017
```

## `mg d collections [DATABASE]`

列出指定数据库下的所有集合

```
USAGE
  $ mg d collections [DATABASE] [--json] [-u <value>]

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
  $ mg d collections app

  $ mg d collections app --uri mongodb://localhost:27017
```

## `mg d databases`

列出当前连接下所有数据库及其占用的磁盘空间

```
USAGE
  $ mg d databases [--json] [-u <value>]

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
  $ mg d databases

  $ mg d databases --uri mongodb://localhost:27017
```

## `mg d dp [DATABASE]`

删除整个数据库(含全部集合), 必须显式加 --force

```
USAGE
  $ mg d dp [DATABASE] [--json] [--force] [-u <value>]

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
  $ mg d dp app --force
```

## `mg d drop [DATABASE]`

删除整个数据库(含全部集合), 必须显式加 --force

```
USAGE
  $ mg d drop [DATABASE] [--json] [--force] [-u <value>]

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
  $ mg d drop app --force
```

## `mg d ls`

列出当前连接下所有数据库及其占用的磁盘空间

```
USAGE
  $ mg d ls [--json] [-u <value>]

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
  $ mg d ls

  $ mg d ls --uri mongodb://localhost:27017
```

## `mg d pg`

测试 MongoDB 连接是否可用, 并返回服务端版本与往返延迟

```
USAGE
  $ mg d pg [--json] [-u <value>]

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
  $ mg d pg

  $ mg d pg --uri mongodb://localhost:27017
```

## `mg d ping`

测试 MongoDB 连接是否可用, 并返回服务端版本与往返延迟

```
USAGE
  $ mg d ping [--json] [-u <value>]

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
  $ mg d ping

  $ mg d ping --uri mongodb://localhost:27017
```

## `mg d st`

查看 MongoDB 服务端运行状态: 版本、运行时长、连接数、内存与读写计数

```
USAGE
  $ mg d st [--json] [-u <value>]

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
  $ mg d st
```

## `mg d status`

查看 MongoDB 服务端运行状态: 版本、运行时长、连接数、内存与读写计数

```
USAGE
  $ mg d status [--json] [-u <value>]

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
  $ mg d status
```

## `mg d w [DATABASE]`

实时监听整个数据库的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

```
USAGE
  $ mg d w [DATABASE] [--json] [-u <value>]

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
  $ mg d w app
```

## `mg d watch [DATABASE]`

实时监听整个数据库的数据变更(需要副本集或分片集群), 按 Ctrl+C 结束

```
USAGE
  $ mg d watch [DATABASE] [--json] [-u <value>]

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
  $ mg d watch app
```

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

_See code: [src/commands/db/collections.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/db/collections.ts)_

## `mg db collections ls [DATABASE]`

列出指定数据库下的所有集合

```
USAGE
  $ mg db collections ls [DATABASE] [--json] [-u <value>]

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
  $ mg db collections ls app

  $ mg db collections ls app --uri mongodb://localhost:27017
```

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

_See code: [src/commands/db/databases.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/db/databases.ts)_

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

_See code: [src/commands/db/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/db/drop.ts)_

## `mg db ls`

列出当前连接下所有数据库及其占用的磁盘空间

```
USAGE
  $ mg db ls [--json] [-u <value>]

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
  $ mg db ls

  $ mg db ls --uri mongodb://localhost:27017
```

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

_See code: [src/commands/db/ping.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/db/ping.ts)_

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

_See code: [src/commands/db/status.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/db/status.ts)_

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

_See code: [src/commands/db/watch.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/db/watch.ts)_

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

## `mg p cl [DATABASE]`

清空 system.profile 中的历史记录(需先关闭 profiler)

```
USAGE
  $ mg p cl [DATABASE] [--json] [-u <value>]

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
  $ mg p cl app
```

## `mg p clear [DATABASE]`

清空 system.profile 中的历史记录(需先关闭 profiler)

```
USAGE
  $ mg p clear [DATABASE] [--json] [-u <value>]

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
  $ mg p clear app
```

## `mg p disable [DATABASE]`

关闭数据库 profiler(级别归零), 保留已有的 system.profile 记录

```
USAGE
  $ mg p disable [DATABASE] [--json] [-u <value>]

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
  $ mg p disable app
```

## `mg p enable [DATABASE]`

开启数据库 profiler, 可指定级别、慢操作阈值与采样率

```
USAGE
  $ mg p enable [DATABASE] [--json] [--filter <value>] [-l <value>] [--sample-rate <value>] [-s <value>] [-u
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
  $ mg p enable app

  $ mg p enable app --level 2

  $ mg p enable app --slow-ms 50 --sample-rate 0.5
```

## `mg p off [DATABASE]`

关闭数据库 profiler(级别归零), 保留已有的 system.profile 记录

```
USAGE
  $ mg p off [DATABASE] [--json] [-u <value>]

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
  $ mg p off app
```

## `mg p on [DATABASE]`

开启数据库 profiler, 可指定级别、慢操作阈值与采样率

```
USAGE
  $ mg p on [DATABASE] [--json] [--filter <value>] [-l <value>] [--sample-rate <value>] [-s <value>] [-u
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
  $ mg p on app

  $ mg p on app --level 2

  $ mg p on app --slow-ms 50 --sample-rate 0.5
```

## `mg p s [DATABASE]`

查看 system.profile 记录的慢操作, 按时间倒序

```
USAGE
  $ mg p s [DATABASE] [--json] [--collection <value>] [-l <value>] [--min-millis <value>] [--op <value>]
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
  $ mg p s app

  $ mg p s app --min-millis 100 --limit 50

  $ mg p s app --collection users --since 30 --op query
```

## `mg p slow [DATABASE]`

查看 system.profile 记录的慢操作, 按时间倒序

```
USAGE
  $ mg p slow [DATABASE] [--json] [--collection <value>] [-l <value>] [--min-millis <value>] [--op <value>]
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
  $ mg p slow app

  $ mg p slow app --min-millis 100 --limit 50

  $ mg p slow app --collection users --since 30 --op query
```

## `mg p st [DATABASE]`

查看数据库 profiler 状态: 级别、慢操作阈值与采样率

```
USAGE
  $ mg p st [DATABASE] [--json] [-u <value>]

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
  $ mg p st app
```

## `mg p status [DATABASE]`

查看数据库 profiler 状态: 级别、慢操作阈值与采样率

```
USAGE
  $ mg p status [DATABASE] [--json] [-u <value>]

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
  $ mg p status app
```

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

_See code: [src/commands/profiler/clear.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/profiler/clear.ts)_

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

_See code: [src/commands/profiler/disable.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/profiler/disable.ts)_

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

_See code: [src/commands/profiler/enable.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/profiler/enable.ts)_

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

_See code: [src/commands/profiler/slow.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/profiler/slow.ts)_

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

_See code: [src/commands/profiler/status.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/profiler/status.ts)_

## `mg u c [DATABASE] [USERNAME]`

在指定数据库上创建用户, 省略 --password 时交互输入密码

```
USAGE
  $ mg u c [DATABASE] [USERNAME] [--json] [-p <value>] [--roles <value>] [-u <value>]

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
  $ mg u c app appUser

  $ mg u c app appUser --roles '[{"role": "readWrite", "db": "app"}]'
```

## `mg u create [DATABASE] [USERNAME]`

在指定数据库上创建用户, 省略 --password 时交互输入密码

```
USAGE
  $ mg u create [DATABASE] [USERNAME] [--json] [-p <value>] [--roles <value>] [-u <value>]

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
  $ mg u create app appUser

  $ mg u create app appUser --roles '[{"role": "readWrite", "db": "app"}]'
```

## `mg u drop [DATABASE] [USERNAME]`

删除指定数据库上的用户, 必须显式加 --force

```
USAGE
  $ mg u drop [DATABASE] [USERNAME] [--json] [--force] [-u <value>]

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
  $ mg u drop app appUser --force
```

## `mg u g [DATABASE] [USERNAME] [ROLES]`

给用户追加角色(不会覆盖已有角色)

```
USAGE
  $ mg u g [DATABASE] [USERNAME] [ROLES] [--json] [-u <value>]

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
  $ mg u g app appUser '["read"]'

  $ mg u g app appUser '[{"role": "readWrite", "db": "other"}]'
```

## `mg u grant [DATABASE] [USERNAME] [ROLES]`

给用户追加角色(不会覆盖已有角色)

```
USAGE
  $ mg u grant [DATABASE] [USERNAME] [ROLES] [--json] [-u <value>]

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
  $ mg u grant app appUser '["read"]'

  $ mg u grant app appUser '[{"role": "readWrite", "db": "other"}]'
```

## `mg u list [DATABASE]`

列出指定数据库的用户, 加 --all 列出所有数据库的用户

```
USAGE
  $ mg u list [DATABASE] [--json] [-a] [-u <value>]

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
  $ mg u list app

  $ mg u list admin --all
```

## `mg u ls [DATABASE]`

列出指定数据库的用户, 加 --all 列出所有数据库的用户

```
USAGE
  $ mg u ls [DATABASE] [--json] [-a] [-u <value>]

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
  $ mg u ls app

  $ mg u ls admin --all
```

## `mg u revoke [DATABASE] [USERNAME] [ROLES]`

撤销用户的指定角色(不影响其他角色)

```
USAGE
  $ mg u revoke [DATABASE] [USERNAME] [ROLES] [--json] [-u <value>]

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
  $ mg u revoke app appUser '[{"role": "readWrite", "db": "app"}]'
```

## `mg u rm [DATABASE] [USERNAME]`

删除指定数据库上的用户, 必须显式加 --force

```
USAGE
  $ mg u rm [DATABASE] [USERNAME] [--json] [--force] [-u <value>]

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
  $ mg u rm app appUser --force
```

## `mg u rv [DATABASE] [USERNAME] [ROLES]`

撤销用户的指定角色(不影响其他角色)

```
USAGE
  $ mg u rv [DATABASE] [USERNAME] [ROLES] [--json] [-u <value>]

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
  $ mg u rv app appUser '[{"role": "readWrite", "db": "app"}]'
```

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

_See code: [src/commands/user/create.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/user/create.ts)_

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

_See code: [src/commands/user/drop.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/user/drop.ts)_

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

_See code: [src/commands/user/grant.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/user/grant.ts)_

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

_See code: [src/commands/user/list.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/user/list.ts)_

## `mg user ls [DATABASE]`

列出指定数据库的用户, 加 --all 列出所有数据库的用户

```
USAGE
  $ mg user ls [DATABASE] [--json] [-a] [-u <value>]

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
  $ mg user ls app

  $ mg user ls admin --all
```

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

_See code: [src/commands/user/revoke.ts](https://github.com/lipanpan-hub/mongodev/blob/v1.0.0/src/commands/user/revoke.ts)_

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
