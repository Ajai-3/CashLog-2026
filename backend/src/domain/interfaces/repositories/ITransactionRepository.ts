import type { TransactionEntity } from '../../entities/Transaction.entity.js'
import type { IUserScopedRepository } from './IGenericRepository.js'

export type CreateTransactionData = Omit<TransactionEntity, 'id'>

export interface ITransactionRepository
  extends IUserScopedRepository<TransactionEntity, CreateTransactionData> {}
