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
@lppx/mongodev/1.0.0 linux-x64 node-v24.22.3
$ mg --help [COMMAND]
USAGE
  $ mg COMMAND
...
```
<!-- usagestop -->
# Commands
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
