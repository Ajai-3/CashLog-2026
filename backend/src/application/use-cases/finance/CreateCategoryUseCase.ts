import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ICategoryRepository } from '../../../domain/interfaces/repositories/ICategoryRepository.js'
import type { CategoryEntity } from '../../../domain/entities/Category.entity.js'
import type { CreateCategoryDto } from '../../dtos/finance.dto.js'
import type { ICreateCategoryUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateCategoryUseCase implements ICreateCategoryUseCase {
  constructor(
    @inject(TYPES.ICategoryRepository)
    private readonly _categoryRepository: ICategoryRepository
  ) {}

  async execute(input: CreateCategoryDto): Promise<CategoryEntity> {
    return this._categoryRepository.create({
      userId: input.userId,
      name: input.name,
      type: input.type,
      color: input.color,
      icon: input.icon?.trim() || 'Tag',
    })
  }
}
