import { injectable } from 'inversify'
import type { ITransactionRepository } from '../../domain/interfaces/repositories/ITransactionRepository.js'
import type { TransactionEntity } from '../../domain/entities/Transaction.entity.js'
import type { CreateTransactionData } from '../../domain/interfaces/repositories/ITransactionRepository.js'
import { TransactionModel } from '../database/models/transaction.model.js'
import type { ITransactionDocument } from '../database/models/transaction.model.js'
import { TransactionMapper } from '../database/mappers/transaction.mapper.js'
import { BaseUserScopedRepositoryImp } from './BaseUserScopedRepositoryImp.js'

@injectable()
export class TransactionRepositoryImp
  extends BaseUserScopedRepositoryImp<
    TransactionEntity,
    CreateTransactionData,
    ITransactionDocument
  >
  implements ITransactionRepository
{
  constructor() {
    super(TransactionModel)
  }

  protected _toEntity(doc: ITransactionDocument): TransactionEntity {
    return TransactionMapper.toEntity(doc)
  }

  override async findByUserId(userId: string): Promise<TransactionEntity[]> {
    const docs = await TransactionModel.find({ userId }).sort({ createdAt: -1 }).lean()
    return docs.map((doc) => TransactionMapper.toEntity(doc))
  }
}
