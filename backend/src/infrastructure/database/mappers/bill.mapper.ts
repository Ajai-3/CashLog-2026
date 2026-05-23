import { BillEntity } from '../../../domain/entities/Bill.entity.js'
import type { IBillDocument } from '../models/bill.model.js'

type BillLean = Pick<IBillDocument, '_id' | 'userId' | 'name' | 'amount' | 'dueDate' | 'icon'>

export class BillMapper {
  static toEntity(doc: BillLean): BillEntity {
    return new BillEntity(
      doc._id.toString(),
      doc.userId,
      doc.name,
      doc.amount,
      doc.dueDate,
      doc.icon?.trim() || 'Bell'
    )
  }
}
