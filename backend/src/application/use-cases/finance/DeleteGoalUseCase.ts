import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IGoalRepository } from '../../../domain/interfaces/repositories/IGoalRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteGoalUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteGoalUseCase implements IDeleteGoalUseCase {
  constructor(
    @inject(TYPES.IGoalRepository) private readonly _goalRepository: IGoalRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._goalRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Goal not found')
  }
}
