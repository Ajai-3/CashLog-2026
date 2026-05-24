import mongoose, { Schema, type Document, type Types } from 'mongoose'

export interface ILoanDocument extends Document {
  _id: Types.ObjectId
  userId: string
  name: string
  loanAmount: number
  remainingBalance: number
  interestRate: number
  monthlyPayment: number
  payoffDate: string
  status: string
  paymentDueDay: number
}

const loanSchema = new Schema<ILoanDocument>(
  {
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    loanAmount: { type: Number, required: true },
    remainingBalance: { type: Number, required: true },
    interestRate: { type: Number, required: true },
    monthlyPayment: { type: Number, required: true },
    payoffDate: { type: String, required: true },
    status: { type: String, required: true },
    paymentDueDay: { type: Number, required: true, default: 1, min: 1, max: 28 },
  },
  { timestamps: true }
)

export const LoanModel = mongoose.model<ILoanDocument>('Loan', loanSchema)
