import { RecurringEntity } from '../../../domain/entities/Recurring.entity.js'
import type { RecurringFrequencyValue } from '../../../domain/types/recurring-frequency.const.js'
import type { TransactionTypeValue } from '../../../domain/types/transaction-type.const.js'
import type { IRecurringDocument } from '../models/recurring.model.js'

type RecurringLean = Pick<
  IRecurringDocument,
  '_id' | 'userId' | 'title' | 'categoryId' | 'amount' | 'type' | 'frequency' | 'nextDate' | 'enabled'
>

export class RecurringMapper {
  static toEntity(doc: RecurringLean): RecurringEntity {
    return new RecurringEntity(
      doc._id.toString(),
      doc.userId,
      doc.title,
      doc.categoryId,
      doc.amount,
      doc.type as TransactionTypeValue,
      doc.frequency as RecurringFrequencyValue,
      doc.nextDate,
      doc.enabled
    )
  }
}
