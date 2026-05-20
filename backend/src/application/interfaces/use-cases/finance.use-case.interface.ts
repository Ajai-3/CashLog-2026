import type { IUseCase } from '../../../domain/interfaces/IUseCase.js'
import type { FinanceWorkspaceEntity } from '../../../domain/entities/FinanceAnalytics.entity.js'
import type { BillEntity } from '../../../domain/entities/Bill.entity.js'
import type { BudgetLimitEntity } from '../../../domain/entities/Budget.entity.js'
import type { CategoryEntity } from '../../../domain/entities/Category.entity.js'
import type { GoalEntity } from '../../../domain/entities/Goal.entity.js'
import type { LoanEntity } from '../../../domain/entities/Loan.entity.js'
import type { RecurringEntity } from '../../../domain/entities/Recurring.entity.js'
import type { TransactionEntity } from '../../../domain/entities/Transaction.entity.js'
import type {
  CreateBillDto,
  CreateBudgetDto,
  CreateCategoryDto,
  CreateGoalDto,
  CreateLoanDto,
  CreateRecurringDto,
  CreateTransactionDto,
  DeleteByIdDto,
  UpdateBillDto,
  UpdateGoalAmountDto,
  UserScopedDto,
} from '../../dtos/finance.dto.js'

export interface IGetFinanceWorkspaceUseCase extends IUseCase<UserScopedDto, FinanceWorkspaceEntity> {}
export interface ICreateTransactionUseCase extends IUseCase<CreateTransactionDto, TransactionEntity> {}
export interface IDeleteTransactionUseCase extends IUseCase<DeleteByIdDto, void> {}
export interface ICreateCategoryUseCase extends IUseCase<CreateCategoryDto, CategoryEntity> {}
export interface IDeleteCategoryUseCase extends IUseCase<DeleteByIdDto, void> {}
export interface ICreateRecurringUseCase extends IUseCase<CreateRecurringDto, RecurringEntity> {}
export interface IDeleteRecurringUseCase extends IUseCase<DeleteByIdDto, void> {}
export interface IToggleRecurringUseCase extends IUseCase<DeleteByIdDto, RecurringEntity> {}
export interface ICreateBillUseCase extends IUseCase<CreateBillDto, BillEntity> {}
export interface IDeleteBillUseCase extends IUseCase<DeleteByIdDto, void> {}
export interface IUpdateBillUseCase extends IUseCase<UpdateBillDto, BillEntity> {}
export interface ICreateGoalUseCase extends IUseCase<CreateGoalDto, GoalEntity> {}
export interface IDeleteGoalUseCase extends IUseCase<DeleteByIdDto, void> {}
export interface IUpdateGoalAmountUseCase extends IUseCase<UpdateGoalAmountDto, GoalEntity> {}
export interface ICreateLoanUseCase extends IUseCase<CreateLoanDto, LoanEntity> {}
export interface IDeleteLoanUseCase extends IUseCase<DeleteByIdDto, void> {}
export interface ICreateBudgetUseCase extends IUseCase<CreateBudgetDto, BudgetLimitEntity> {}
export interface IDeleteBudgetUseCase extends IUseCase<DeleteByIdDto, void> {}
