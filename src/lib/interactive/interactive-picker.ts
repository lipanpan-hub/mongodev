import * as inquirer from '@inquirer/prompts'
import Fuse from 'fuse.js'

import {parseEjsonText} from '../mongo/ejson.js'

/**
 * 交互式参数补全器(门面 Facade)。
 *
 * 把 @inquirer/prompts 的各个组件收敛成命令层直接可用的几个动作: 文本填写、JSON 填写、
 * 名称模糊搜索、数值填写与确认。命令层只需描述"缺哪个参数、候选有哪些", 不必关心具体用哪个 prompt。
 */
export class InteractivePicker {
  /**
   * 文本填写。
   *
   * @param message - 提示语
   * @param defaultValue - 直接回车时的取值; 省略时不允许留空
   * @returns 用户输入(已去除首尾空白)
   */
  async askText(message: string, defaultValue?: string): Promise<string> {
    const answer = await inquirer.input({
      default: defaultValue,
      message,
      validate: (text) => (text.trim() !== '' || defaultValue !== undefined ? true : '该项不能为空'),
    })

    const trimmed = answer.trim()
    return trimmed === '' ? (defaultValue ?? '') : trimmed
  }

  /**
   * JSON/EJSON 填写: 输入过程中即时校验语法, 避免带着坏 JSON 去连库。
   *
   * @param message - 提示语
   * @param defaultValue - 直接回车时的取值; 省略时必须输入合法 JSON
   * @returns 用户输入的 JSON 文本(已去除首尾空白)
   */
  async askJson(message: string, defaultValue?: string): Promise<string> {
    const answer = await inquirer.input({
      default: defaultValue,
      message,
      validate: (text) => {
        const candidate = text.trim()
        if (candidate === '') return defaultValue === undefined ? '该项必须是合法的 JSON/EJSON' : true

        try {
          parseEjsonText(candidate, '输入内容')
          return true
        } catch (error) {
          return (error as Error).message
        }
      },
    })

    const trimmed = answer.trim()
    return trimmed === '' ? (defaultValue ?? '') : trimmed
  }

  /**
   * 数值填写, 用于条数、毫秒数等可选参数。
   *
   * @param message - 提示语
   * @param defaultValue - 直接回车时的取值; 省略时必须输入数字
   * @returns 用户输入的数字
   */
  async askNumber(message: string, defaultValue?: number): Promise<number> {
    const answer = await inquirer.input({
      default: defaultValue === undefined ? undefined : String(defaultValue),
      message,
      validate: (text) => {
        const candidate = text.trim()
        if (candidate === '') return defaultValue === undefined ? '该项必须是数字' : true
        return Number.isFinite(Number(candidate)) ? true : '请输入数字'
      },
    })

    return Number(answer.trim())
  }

  // 密码填写: 终端不回显
  async askPassword(message: string): Promise<string> {
    return inquirer.password({message, validate: (text) => (text.trim() === '' ? '密码不能为空' : true)})
  }

  // 是/否确认, defaultValue 决定直接回车的结果
  async askConfirm(message: string, defaultValue = false): Promise<boolean> {
    return inquirer.confirm({default: defaultValue, message})
  }

  // 有限选项单选, 返回选项的 value
  async selectOne<T>(message: string, choices: {description?: string; name: string; value: T}[]): Promise<T> {
    return inquirer.select({choices, message})
  }

  /**
   * 从候选名称中模糊搜索选择一个, 也允许直接输入候选之外的名称。
   * 候选为空(连接失败、目标库还没有集合等)时退化为纯文本填写。
   *
   * @param message - 提示语
   * @param candidates - 服务端返回的候选名称
   * @returns 选中的名称或用户直接输入的名称
   */
  async chooseName(message: string, candidates: string[]): Promise<string> {
    if (candidates.length === 0) return this.askText(message)

    const nameFuse = new Fuse(candidates)
    return inquirer.search({
      message,
      source: (term = '') => {
        const keyword = term.trim()
        // 空关键字展示全部候选, 非空关键字按模糊匹配排序
        const matchedNames = keyword ? nameFuse.search(keyword).map((result) => result.item) : candidates
        const choices = matchedNames.map((name) => ({name, value: name}))
        // 输入的名称不在候选中时, 追加"使用输入值"选项, 支持尚未创建的名称
        if (keyword && !candidates.includes(keyword)) {
          choices.unshift({name: `使用输入的名称: ${keyword}`, value: keyword})
        }

        return choices
      },
    })
  }
}
