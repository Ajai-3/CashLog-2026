import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface ILoanPaymentDocument extends Document {
  _id: Types.ObjectId
  userId: string
  loanId: string
  amount: number
  paidAt: string
  note?: string
}

const loanPaymentSchema = new Schema<ILoanPaymentDocument>(
  {
    userId: { type: String, required: true, index: true },
    loanId: { type: String, required: true, index: true },
    amount: { type: Number, required: true },
    paidAt: { type: String, required: true },
    note: { type: String },
  },
  { timestamps: true }
)

export const LoanPaymentModel = mongoose.model<ILoanPaymentDocument>(
  'LoanPayment',
  loanPaymentSchema
)
