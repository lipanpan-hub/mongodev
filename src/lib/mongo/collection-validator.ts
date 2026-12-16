import {type Db, type Document} from 'mongodb'

// 校验不通过时的动作: error 拒绝写入, warn 记日志后放行
export type ValidationAction = 'error' | 'warn'

// 校验级别: strict 校验所有写入, moderate 只校验原本就合规的文档
export type ValidationLevel = 'strict' | 'moderate'

// 集合当前的校验配置
export interface CollectionValidation {
  validationAction: ValidationAction
  validationLevel: ValidationLevel
  // 未配置校验器时为 null
  validator: Document | null
}

// 设置校验器时可选下发的附加参数, 省略则沿用服务端当前值
export interface SetValidationOptions {
  validationAction?: ValidationAction
  validationLevel?: ValidationLevel
  validator: Document
}

/**
 * 读取集合当前的校验器与校验级别/动作。
 *
 * validator 不通过 listCollections 的 options 直接取不到, 只能从集合元数据的 options 里读。
 *
 * @param db - 目标数据库
 * @param collection - 集合名
 * @returns 校验器(未配置为 null)与 validationLevel、validationAction
 */
export async function readCollectionValidation(db: Db, collection: string): Promise<CollectionValidation> {
  const [collectionInfo] = await db.listCollections({name: collection}, {nameOnly: false}).toArray()
  const options = collectionInfo?.options as Partial<CollectionValidation> | undefined

  return {
    validationAction: options?.validationAction ?? 'error',
    validationLevel: options?.validationLevel ?? 'strict',
    validator: options?.validator ?? null,
  }
}

/**
 * 设置集合的校验器, 通过 collMod 下发。
 *
 * @param db - 目标数据库
 * @param collection - 集合名
 * @param options - 校验器以及可选的 validationLevel / validationAction
 */
export async function setCollectionValidation(
  db: Db,
  collection: string,
  options: SetValidationOptions,
): Promise<void> {
  const command: Document = {collMod: collection, validator: options.validator}
  if (options.validationLevel !== undefined) command.validationLevel = options.validationLevel
  if (options.validationAction !== undefined) command.validationAction = options.validationAction

  await db.command(command)
}

/**
 * 清除集合的校验器, 传空文档即移除校验规则。
 *
 * @param db - 目标数据库
 * @param collection - 集合名
 */
export async function unsetCollectionValidation(db: Db, collection: string): Promise<void> {
  await db.command({collMod: collection, validator: {}})
}
