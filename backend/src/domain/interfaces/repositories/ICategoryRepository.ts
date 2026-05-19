import type { CategoryEntity } from '../../entities/Category.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateCategoryData = Omit<CategoryEntity, 'id'>

export interface ICategoryRepository
  extends IUserScopedRepository<CategoryEntity, CreateCategoryData> {}
