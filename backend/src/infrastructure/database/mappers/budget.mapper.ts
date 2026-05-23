import { BudgetLimitEntity } from '../../../domain/entities/Budget.entity.js'
import type { IBudgetDocument } from '../models/budget.model.js'

type BudgetLean = Pick<IBudgetDocument, '_id' | 'userId' | 'categoryId' | 'limit'>

export class BudgetMapper {
  static toEntity(doc: BudgetLean): BudgetLimitEntity {
    return new BudgetLimitEntity(
      doc._id.toString(),
      doc.userId,
      doc.categoryId,
      doc.limit
    )
  }
}
