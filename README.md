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
@lppx/mongodev/0.0.0 win32-x64 node-v24.22.2
$ mg --help [COMMAND]
USAGE
  $ mg COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`mg hello PERSON`](#mg-hello-person)
* [`mg hello world`](#mg-hello-world)
* [`mg help [COMMAND]`](#mg-help-command)
* [`mg plugins`](#mg-plugins)
* [`mg plugins add PLUGIN`](#mg-plugins-add-plugin)
* [`mg plugins:inspect PLUGIN...`](#mg-pluginsinspect-plugin)
* [`mg plugins install PLUGIN`](#mg-plugins-install-plugin)
* [`mg plugins link PATH`](#mg-plugins-link-path)
* [`mg plugins remove [PLUGIN]`](#mg-plugins-remove-plugin)
* [`mg plugins reset`](#mg-plugins-reset)
* [`mg plugins uninstall [PLUGIN]`](#mg-plugins-uninstall-plugin)
* [`mg plugins unlink [PLUGIN]`](#mg-plugins-unlink-plugin)
* [`mg plugins update`](#mg-plugins-update)

## `mg hello PERSON`

Say hello

```
USAGE
  $ mg hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ mg hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/lipanpan-hub/mongodev/blob/v0.0.0/src/commands/hello/index.ts)_

## `mg hello world`

Say hello world

```
USAGE
  $ mg hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ mg hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/lipanpan-hub/mongodev/blob/v0.0.0/src/commands/hello/world.ts)_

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

## `mg plugins`

List installed plugins.

```
USAGE
  $ mg plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ mg plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/index.ts)_

## `mg plugins add PLUGIN`

Installs a plugin into mg.

```
USAGE
  $ mg plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into mg.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the MG_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the MG_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ mg plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ mg plugins add myplugin

  Install a plugin from a github url.

    $ mg plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ mg plugins add someuser/someplugin
```

## `mg plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ mg plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ mg plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/inspect.ts)_

## `mg plugins install PLUGIN`

Installs a plugin into mg.

```
USAGE
  $ mg plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into mg.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the MG_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the MG_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ mg plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ mg plugins install myplugin

  Install a plugin from a github url.

    $ mg plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ mg plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/install.ts)_

## `mg plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ mg plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ mg plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/link.ts)_

## `mg plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ mg plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ mg plugins unlink
  $ mg plugins remove

EXAMPLES
  $ mg plugins remove myplugin
```

## `mg plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ mg plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/reset.ts)_

## `mg plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ mg plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ mg plugins unlink
  $ mg plugins remove

EXAMPLES
  $ mg plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/uninstall.ts)_

## `mg plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ mg plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ mg plugins unlink
  $ mg plugins remove

EXAMPLES
  $ mg plugins unlink myplugin
```

## `mg plugins update`

Update installed plugins.

```
USAGE
  $ mg plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/update.ts)_
<!-- commandsstop -->
