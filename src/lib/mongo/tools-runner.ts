import {execFileSync, spawn} from 'node:child_process'
import {existsSync, readdirSync} from 'node:fs'
import {join} from 'node:path'

// mongodump / mongorestore 属于 MongoDB Database Tools, 不随驱动一起安装
export type MongoToolName = 'mongodump' | 'mongorestore'

// Windows 上 Database Tools 的默认安装根目录(装了也常不在 PATH 里)
const WINDOWS_TOOLS_ROOT = String.raw`C:\Program Files\MongoDB\Tools`

/**
 * mongodump / mongorestore 命令行工具的定位与执行封装。
 *
 * 定位顺序: PATH -> Windows 默认安装目录(按版本号倒序); 都找不到时抛出带安装提示的错误。
 */
export class MongoToolsRunner {
  private readonly executable: string

  private constructor(executable: string) {
    this.executable = executable
  }

  /**
   * 定位工具可执行文件。
   *
   * @param tool - 工具名
   * @returns 可直接 spawn 的 runner
   * @throws 工具未安装或不在查找范围内时抛错
   */
  static locate(tool: MongoToolName): MongoToolsRunner {
    const executable = findInPath(tool) ?? findInWindowsToolsDir(tool)
    if (!executable) {
      throw new Error(
        `未找到 ${tool}: 请安装 MongoDB Database Tools 并加入 PATH (Windows 默认安装目录 ${WINDOWS_TOOLS_ROOT})`,
      )
    }

    return new MongoToolsRunner(executable)
  }

  /**
   * 执行工具并等待结束。
   *
   * @param args - 传给工具的命令行参数
   * @param isOutputMuted - 是否静默工具输出(--json 模式下必须静默, 否则污染 stdout)
   * @throws 进程无法启动或退出码非 0 时抛错
   */
  async run(args: string[], isOutputMuted: boolean): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      const child = spawn(this.executable, args, {stdio: isOutputMuted ? 'ignore' : 'inherit'})

      child.on('error', (error) => reject(new Error(`启动 ${this.executable} 失败: ${error.message}`, {cause: error})))
      child.on('close', (code) => {
        if (code === 0) resolve()
        else reject(new Error(`${this.executable} 执行失败, 退出码 ${code}`))
      })
    })
  }
}

// 从 PATH 里查工具位置, 查不到返回 undefined
function findInPath(tool: MongoToolName): string | undefined {
  const lookupCommand = process.platform === 'win32' ? 'where' : 'which'
  try {
    const output = execFileSync(lookupCommand, [tool], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']})
    const firstMatch = output.split(/\r?\n/u).find((line) => line.trim().length > 0)
    return firstMatch?.trim()
  } catch {
    return undefined
  }
}

// Windows 兜底: 扫 C:\Program Files\MongoDB\Tools\<版本>\bin\<tool>.exe
function findInWindowsToolsDir(tool: MongoToolName): string | undefined {
  if (process.platform !== 'win32' || !existsSync(WINDOWS_TOOLS_ROOT)) return undefined

  const versionDirNames = readdirSync(WINDOWS_TOOLS_ROOT, {withFileTypes: true})
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((left, right) => right.localeCompare(left))

  for (const versionDirName of versionDirNames) {
    const candidate = join(WINDOWS_TOOLS_ROOT, versionDirName, 'bin', `${tool}.exe`)
    if (existsSync(candidate)) return candidate
  }

  return undefined
}
