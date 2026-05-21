import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ITransactionRepository } from '../../../domain/interfaces/repositories/ITransactionRepository.js'
import type { TransactionEntity } from '../../../domain/entities/Transaction.entity.js'
import type { CreateTransactionDto } from '../../dtos/finance.dto.js'
import type { ICreateTransactionUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class CreateTransactionUseCase implements ICreateTransactionUseCase {
  constructor(
    @inject(TYPES.ITransactionRepository)
    private readonly _transactionRepository: ITransactionRepository
  ) {}

  async execute(input: CreateTransactionDto): Promise<TransactionEntity> {
    return this._transactionRepository.create({
      userId: input.userId,
      date: input.date,
      amount: input.amount,
      categoryId: input.categoryId,
      description: input.description,
      type: input.type,
      account: input.account ?? 'Savings',
    })
  }
}
