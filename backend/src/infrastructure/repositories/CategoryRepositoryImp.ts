import { injectable } from 'inversify'
import mongoose from 'mongoose'
import type { ICategoryRepository } from '../../domain/interfaces/repositories/ICategoryRepository.js'
import type { CreateCategoryData } from '../../domain/interfaces/repositories/ICategoryRepository.js'
import type { CategoryEntity } from '../../domain/entities/Category.entity.js'
import { CategoryModel } from '../database/models/category.model.js'
import type { ICategoryDocument } from '../database/models/category.model.js'
import { CategoryMapper } from '../database/mappers/category.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

function isMongoObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id) && /^[a-fA-F0-9]{24}$/.test(id)
}

function categoryIdFilter(userId: string, id: string) {
  if (isMongoObjectId(id)) {
    return { userId, $or: [{ _id: id }, { customId: id }] }
  }
  return { userId, customId: id }
}

@injectable()
export class CategoryRepositoryImp
  extends BaseUserScopedRepositoryImp<CategoryEntity, CreateCategoryData, ICategoryDocument>
  implements ICategoryRepository
{
  constructor() {
    super(CategoryModel)
  }

  protected _toEntity(doc: ICategoryDocument): CategoryEntity {
    return CategoryMapper.toEntity(doc)
  }

  override async create(data: CreateCategoryData): Promise<CategoryEntity> {
    const customId = data.name.toLowerCase().replace(/\s+/g, '-')
    const doc = await CategoryModel.create({ ...data, customId })
    const lean = await CategoryModel.findById(doc._id).lean()
    if (!lean) throw new Error('Failed to load created category')
    return CategoryMapper.toEntity(lean)
  }

  override async findById(userId: string, id: string): Promise<CategoryEntity | null> {
    const doc = await CategoryModel.findOne(categoryIdFilter(userId, id) as never).lean<ICategoryDocument>()
    return doc ? this._toEntity(doc) : null
  }

  override async update(
    userId: string,
    id: string,
    patch: Partial<Omit<CreateCategoryData, 'userId'>>
  ): Promise<CategoryEntity | null> {
    const doc = await CategoryModel.findOneAndUpdate(
      categoryIdFilter(userId, id) as never,
      { $set: patch } as never,
      { new: true }
    ).lean<ICategoryDocument>()
    return doc ? this._toEntity(doc) : null
  }

  override async delete(userId: string, id: string): Promise<boolean> {
    const result = await CategoryModel.deleteOne(categoryIdFilter(userId, id) as never)
    return (result.deletedCount ?? 0) > 0
  }
}
