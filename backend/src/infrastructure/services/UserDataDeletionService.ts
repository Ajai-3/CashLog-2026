import { injectable } from 'inversify'
import { TransactionModel } from '../database/models/transaction.model.js'
import { CategoryModel } from '../database/models/category.model.js'
import { RecurringModel } from '../database/models/recurring.model.js'
import { BillModel } from '../database/models/bill.model.js'
import { GoalModel } from '../database/models/goal.model.js'
import { LoanModel } from '../database/models/loan.model.js'
import { LoanPaymentModel } from '../database/models/loan-payment.model.js'
import { BudgetModel } from '../database/models/budget.model.js'
import { NotificationModel } from '../database/models/notification.model.js'
import { EditLogModel } from '../database/models/edit-log.model.js'
import { UserModel } from '../database/models/user.model.js'

@injectable()
export class UserDataDeletionService {
  async deleteAllUserData(userId: string): Promise<void> {
    await Promise.all([
      TransactionModel.deleteMany({ userId }),
      CategoryModel.deleteMany({ userId }),
      RecurringModel.deleteMany({ userId }),
      BillModel.deleteMany({ userId }),
      GoalModel.deleteMany({ userId }),
      LoanPaymentModel.deleteMany({ userId }),
      LoanModel.deleteMany({ userId }),
      BudgetModel.deleteMany({ userId }),
      NotificationModel.deleteMany({ userId }),
      EditLogModel.deleteMany({ userId }),
    ])
    await UserModel.findByIdAndDelete(userId)
  }
}
