import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ICategoryRepository } from '../../../domain/interfaces/repositories/ICategoryRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteCategoryUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteCategoryUseCase implements IDeleteCategoryUseCase {
  constructor(
    @inject(TYPES.ICategoryRepository)
    private readonly _categoryRepository: ICategoryRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._categoryRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Category not found')
  }
}
