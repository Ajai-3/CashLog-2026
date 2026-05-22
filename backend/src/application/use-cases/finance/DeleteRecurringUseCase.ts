import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IRecurringRepository } from '../../../domain/interfaces/repositories/IRecurringRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteRecurringUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteRecurringUseCase implements IDeleteRecurringUseCase {
  constructor(
    @inject(TYPES.IRecurringRepository)
    private readonly _recurringRepository: IRecurringRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._recurringRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Recurring item not found')
  }
}
