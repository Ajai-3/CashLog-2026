import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { IBillRepository } from '../../../domain/interfaces/repositories/IBillRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteBillUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteBillUseCase implements IDeleteBillUseCase {
  constructor(
    @inject(TYPES.IBillRepository) private readonly _billRepository: IBillRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._billRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Bill not found')
  }
}
