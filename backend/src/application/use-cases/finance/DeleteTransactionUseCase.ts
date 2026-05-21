import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ITransactionRepository } from '../../../domain/interfaces/repositories/ITransactionRepository.js'
import { NotFoundError } from '../../../domain/errors/NotFoundError.js'
import type { DeleteByIdDto } from '../../dtos/finance.dto.js'
import type { IDeleteTransactionUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class DeleteTransactionUseCase implements IDeleteTransactionUseCase {
  constructor(
    @inject(TYPES.ITransactionRepository)
    private readonly _transactionRepository: ITransactionRepository
  ) {}

  async execute(input: DeleteByIdDto): Promise<void> {
    const ok = await this._transactionRepository.delete(input.userId, input.id)
    if (!ok) throw new NotFoundError('Transaction not found')
  }
}
