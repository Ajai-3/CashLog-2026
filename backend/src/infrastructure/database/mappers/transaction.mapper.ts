import { TransactionEntity } from '../../../domain/entities/Transaction.entity.js'
import type { TransactionTypeValue } from '../../../domain/types/transaction-type.const.js'
import type { ITransactionDocument } from '../models/transaction.model.js'

type TransactionLean = Pick<
  ITransactionDocument,
  '_id' | 'userId' | 'date' | 'amount' | 'categoryId' | 'description' | 'type' | 'account'
>

export class TransactionMapper {
  static toEntity(doc: TransactionLean): TransactionEntity {
    return new TransactionEntity(
      doc._id.toString(),
      doc.userId,
      doc.date,
      doc.amount,
      doc.categoryId,
      doc.description,
      doc.type as TransactionTypeValue,
      doc.account
    )
  }
}
