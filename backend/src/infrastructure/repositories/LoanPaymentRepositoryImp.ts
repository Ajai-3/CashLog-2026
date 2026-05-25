import { injectable } from 'inversify'
import { LoanPaymentEntity } from '../../domain/entities/LoanPayment.entity.js'
import type {
  CreateLoanPaymentData,
  ILoanPaymentRepository,
} from '../../domain/interfaces/repositories/ILoanPaymentRepository.js'
import { LoanPaymentModel } from '../database/models/loan-payment.model.js'
import type { ILoanPaymentDocument } from '../database/models/loan-payment.model.js'

@injectable()
export class LoanPaymentRepositoryImp implements ILoanPaymentRepository {
  private _toEntity(doc: ILoanPaymentDocument): LoanPaymentEntity {
    return new LoanPaymentEntity(
      doc._id.toString(),
      doc.userId,
      doc.loanId,
      doc.amount,
      doc.paidAt,
      doc.note
    )
  }

  async findByUserId(userId: string): Promise<LoanPaymentEntity[]> {
    const docs = await LoanPaymentModel.find({ userId }).sort({ createdAt: -1 }).lean()
    return docs.map((d) => this._toEntity(d))
  }

  async findByLoanId(userId: string, loanId: string): Promise<LoanPaymentEntity[]> {
    const docs = await LoanPaymentModel.find({ userId, loanId }).sort({ createdAt: -1 }).lean()
    return docs.map((d) => this._toEntity(d))
  }

  async create(data: CreateLoanPaymentData): Promise<LoanPaymentEntity> {
    const doc = await LoanPaymentModel.create(data)
    const lean = await LoanPaymentModel.findById(doc._id).lean()
    if (!lean) throw new Error('Failed to load payment')
    return this._toEntity(lean)
  }
}
