import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IRecurringRepository } from '../../../domain/interfaces/repositories/IRecurringRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { RecurringEntity } from '../../../domain/entities/Recurring.entity.js'
import type { IToggleRecurringUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class ToggleRecurringUseCase implements IToggleRecurringUseCase {
  constructor(
    @inject(TYPES.IRecurringRepository)
    private readonly _recurringRepository: IRecurringRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<RecurringEntity> {
    const updated = await this._recurringRepository.toggle(input.userId, input.id)
    if (!updated) throw new NotFoundError('Recurring item not found')
    return updated
  }
}
