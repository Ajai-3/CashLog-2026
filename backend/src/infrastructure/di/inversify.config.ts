import 'reflect-metadata'
import { Container } from 'inversify'
import { TYPES } from './types.js'

import type { IJwtService } from '../../domain/interfaces/services/IJwtService.js'
import type { IPasswordService } from '../../domain/interfaces/services/IPasswordService.js'
import type { IFinanceAnalyticsService } from '../../domain/interfaces/services/IFinanceAnalyticsService.js'
import type { IUserSeedService } from '../../domain/interfaces/services/IUserSeedService.js'

import type { IUserRepository } from '../../domain/interfaces/repositories/IUserRepository.js'
import type { ITransactionRepository } from '../../domain/interfaces/repositories/ITransactionRepository.js'
import type { ICategoryRepository } from '../../domain/interfaces/repositories/ICategoryRepository.js'
import type { IRecurringRepository } from '../../domain/interfaces/repositories/IRecurringRepository.js'
import type { IBillRepository } from '../../domain/interfaces/repositories/IBillRepository.js'
import type { IGoalRepository } from '../../domain/interfaces/repositories/IGoalRepository.js'
import type { ILoanRepository } from '../../domain/interfaces/repositories/ILoanRepository.js'
import type { IBudgetRepository } from '../../domain/interfaces/repositories/IBudgetRepository.js'

import type {
  IRegisterUseCase,
  ILoginUseCase,
  IGetCurrentUserUseCase,
  IUpdateNameUseCase,
  IUpdateEmailUseCase,
  IUpdatePasswordUseCase,
  IDeleteAccountUseCase,
} from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type {
  IGetFinanceWorkspaceUseCase,
  ICreateTransactionUseCase,
  IDeleteTransactionUseCase,
  ICreateCategoryUseCase,
  IDeleteCategoryUseCase,
  ICreateRecurringUseCase,
  IDeleteRecurringUseCase,
  IToggleRecurringUseCase,
  ICreateBillUseCase,
  IDeleteBillUseCase,
  IUpdateBillUseCase,
  ICreateGoalUseCase,
  IDeleteGoalUseCase,
  IUpdateGoalAmountUseCase,
  ICreateLoanUseCase,
  IDeleteLoanUseCase,
  ICreateBudgetUseCase,
  IDeleteBudgetUseCase,
} from '../../application/interfaces/use-cases/finance.use-case.interface.js'

import type { IAuthController } from '../../presentation/interfaces/IAuthController.js'
import type { IFinanceController } from '../../presentation/interfaces/IFinanceController.js'
import type { ITransactionController } from '../../presentation/interfaces/ITransactionController.js'
import type {
  ICategoryController,
  IRecurringController,
  IBillController,
  IGoalController,
  ILoanController,
  IBudgetController,
} from '../../presentation/interfaces/IResourceControllers.js'

import { JwtService } from '../services/JwtService.js'
import { BcryptPasswordService } from '../services/BcryptPasswordService.js'
import { FinanceAnalyticsService } from '../../application/services/FinanceAnalyticsService.js'
import { UserSeedService } from '../services/UserSeedService.js'
import { UserDataDeletionService } from '../services/UserDataDeletionService.js'
import { EditLogService } from '../services/EditLogService.js'

import { UserRepositoryImp } from '../repositories/UserRepositoryImp.js'
import { TransactionRepositoryImp } from '../repositories/TransactionRepositoryImp.js'
import { CategoryRepositoryImp } from '../repositories/CategoryRepositoryImp.js'
import { RecurringRepositoryImp } from '../repositories/RecurringRepositoryImp.js'
import { BillRepositoryImp } from '../repositories/BillRepositoryImp.js'
import { GoalRepositoryImp } from '../repositories/GoalRepositoryImp.js'
import { LoanRepositoryImp } from '../repositories/LoanRepositoryImp.js'
import { LoanPaymentRepositoryImp } from '../repositories/LoanPaymentRepositoryImp.js'
import { NotificationRepositoryImp } from '../repositories/NotificationRepositoryImp.js'
import { BudgetRepositoryImp } from '../repositories/BudgetRepositoryImp.js'

import { RegisterUseCase } from '../../application/use-cases/auth/RegisterUseCase.js'
import { LoginUseCase } from '../../application/use-cases/auth/LoginUseCase.js'
import { GetCurrentUserUseCase } from '../../application/use-cases/auth/GetCurrentUserUseCase.js'
import { UpdateNameUseCase } from '../../application/use-cases/auth/UpdateNameUseCase.js'
import { UpdateEmailUseCase } from '../../application/use-cases/auth/UpdateEmailUseCase.js'
import { UpdatePasswordUseCase } from '../../application/use-cases/auth/UpdatePasswordUseCase.js'
import { DeleteAccountUseCase } from '../../application/use-cases/auth/DeleteAccountUseCase.js'

import { GetFinanceWorkspaceUseCase } from '../../application/use-cases/finance/GetFinanceWorkspaceUseCase.js'
import { CreateTransactionUseCase } from '../../application/use-cases/finance/CreateTransactionUseCase.js'
import { DeleteTransactionUseCase } from '../../application/use-cases/finance/DeleteTransactionUseCase.js'
import { CreateCategoryUseCase } from '../../application/use-cases/finance/CreateCategoryUseCase.js'
import { DeleteCategoryUseCase } from '../../application/use-cases/finance/DeleteCategoryUseCase.js'
import { CreateRecurringUseCase } from '../../application/use-cases/finance/CreateRecurringUseCase.js'
import { DeleteRecurringUseCase } from '../../application/use-cases/finance/DeleteRecurringUseCase.js'
import { ToggleRecurringUseCase } from '../../application/use-cases/finance/ToggleRecurringUseCase.js'
import { CreateBillUseCase } from '../../application/use-cases/finance/CreateBillUseCase.js'
import { DeleteBillUseCase } from '../../application/use-cases/finance/DeleteBillUseCase.js'
import { UpdateBillUseCase } from '../../application/use-cases/finance/UpdateBillUseCase.js'
import { CreateGoalUseCase } from '../../application/use-cases/finance/CreateGoalUseCase.js'
import { DeleteGoalUseCase } from '../../application/use-cases/finance/DeleteGoalUseCase.js'
import { UpdateGoalAmountUseCase } from '../../application/use-cases/finance/UpdateGoalAmountUseCase.js'
import { UpdateGoalUseCase } from '../../application/use-cases/finance/UpdateGoalUseCase.js'
import { CreateLoanUseCase } from '../../application/use-cases/finance/CreateLoanUseCase.js'
import { DeleteLoanUseCase } from '../../application/use-cases/finance/DeleteLoanUseCase.js'
import { UpdateLoanUseCase } from '../../application/use-cases/finance/UpdateLoanUseCase.js'
import { RecordLoanPaymentUseCase } from '../../application/use-cases/finance/RecordLoanPaymentUseCase.js'
import { CreateBudgetUseCase } from '../../application/use-cases/finance/CreateBudgetUseCase.js'
import { NotificationController } from '../../presentation/controllers/NotificationController.js'
import { DeleteBudgetUseCase } from '../../application/use-cases/finance/DeleteBudgetUseCase.js'

import { AuthController } from '../../presentation/controllers/AuthController.js'
import { FinanceController } from '../../presentation/controllers/FinanceController.js'
import {
  TransactionController,
  CategoryController,
  RecurringController,
  BillController,
  GoalController,
  LoanController,
  BudgetController,
} from '../../presentation/controllers/ResourceControllers.js'

export const container = new Container()

container.bind<IJwtService>(TYPES.IJwtService).to(JwtService).inSingletonScope()
container.bind<IPasswordService>(TYPES.IPasswordService).to(BcryptPasswordService).inSingletonScope()
container
  .bind<IFinanceAnalyticsService>(TYPES.IFinanceAnalyticsService)
  .to(FinanceAnalyticsService)
  .inSingletonScope()
container.bind<IUserSeedService>(TYPES.IUserSeedService).to(UserSeedService).inSingletonScope()
container
  .bind(TYPES.IUserDataDeletionService)
  .to(UserDataDeletionService)
  .inSingletonScope()
container.bind(TYPES.IEditLogService).to(EditLogService).inSingletonScope()

container.bind<IUserRepository>(TYPES.IUserRepository).to(UserRepositoryImp).inSingletonScope()
container
  .bind<ITransactionRepository>(TYPES.ITransactionRepository)
  .to(TransactionRepositoryImp)
  .inSingletonScope()
container.bind<ICategoryRepository>(TYPES.ICategoryRepository).to(CategoryRepositoryImp).inSingletonScope()
container.bind<IRecurringRepository>(TYPES.IRecurringRepository).to(RecurringRepositoryImp).inSingletonScope()
container.bind<IBillRepository>(TYPES.IBillRepository).to(BillRepositoryImp).inSingletonScope()
container.bind<IGoalRepository>(TYPES.IGoalRepository).to(GoalRepositoryImp).inSingletonScope()
container.bind<ILoanRepository>(TYPES.ILoanRepository).to(LoanRepositoryImp).inSingletonScope()
container
  .bind(TYPES.ILoanPaymentRepository)
  .to(LoanPaymentRepositoryImp)
  .inSingletonScope()
container
  .bind(TYPES.INotificationRepository)
  .to(NotificationRepositoryImp)
  .inSingletonScope()
container.bind<IBudgetRepository>(TYPES.IBudgetRepository).to(BudgetRepositoryImp).inSingletonScope()

container.bind<IRegisterUseCase>(TYPES.IRegisterUseCase).to(RegisterUseCase)
container.bind<ILoginUseCase>(TYPES.ILoginUseCase).to(LoginUseCase)
container.bind<IGetCurrentUserUseCase>(TYPES.IGetCurrentUserUseCase).to(GetCurrentUserUseCase)
container.bind<IUpdateNameUseCase>(TYPES.IUpdateNameUseCase).to(UpdateNameUseCase)
container.bind<IUpdateEmailUseCase>(TYPES.IUpdateEmailUseCase).to(UpdateEmailUseCase)
container.bind<IUpdatePasswordUseCase>(TYPES.IUpdatePasswordUseCase).to(UpdatePasswordUseCase)
container.bind<IDeleteAccountUseCase>(TYPES.IDeleteAccountUseCase).to(DeleteAccountUseCase)

container
  .bind<IGetFinanceWorkspaceUseCase>(TYPES.IGetFinanceWorkspaceUseCase)
  .to(GetFinanceWorkspaceUseCase)
container.bind<ICreateTransactionUseCase>(TYPES.ICreateTransactionUseCase).to(CreateTransactionUseCase)
container.bind<IDeleteTransactionUseCase>(TYPES.IDeleteTransactionUseCase).to(DeleteTransactionUseCase)
container.bind<ICreateCategoryUseCase>(TYPES.ICreateCategoryUseCase).to(CreateCategoryUseCase)
container.bind<IDeleteCategoryUseCase>(TYPES.IDeleteCategoryUseCase).to(DeleteCategoryUseCase)
container.bind<ICreateRecurringUseCase>(TYPES.ICreateRecurringUseCase).to(CreateRecurringUseCase)
container.bind<IDeleteRecurringUseCase>(TYPES.IDeleteRecurringUseCase).to(DeleteRecurringUseCase)
container.bind<IToggleRecurringUseCase>(TYPES.IToggleRecurringUseCase).to(ToggleRecurringUseCase)
container.bind<ICreateBillUseCase>(TYPES.ICreateBillUseCase).to(CreateBillUseCase)
container.bind<IDeleteBillUseCase>(TYPES.IDeleteBillUseCase).to(DeleteBillUseCase)
container.bind<IUpdateBillUseCase>(TYPES.IUpdateBillUseCase).to(UpdateBillUseCase)
container.bind<ICreateGoalUseCase>(TYPES.ICreateGoalUseCase).to(CreateGoalUseCase)
container.bind<IDeleteGoalUseCase>(TYPES.IDeleteGoalUseCase).to(DeleteGoalUseCase)
container.bind<IUpdateGoalAmountUseCase>(TYPES.IUpdateGoalAmountUseCase).to(UpdateGoalAmountUseCase)
container.bind(TYPES.IUpdateGoalUseCase).to(UpdateGoalUseCase)
container.bind<ICreateLoanUseCase>(TYPES.ICreateLoanUseCase).to(CreateLoanUseCase)
container.bind<IDeleteLoanUseCase>(TYPES.IDeleteLoanUseCase).to(DeleteLoanUseCase)
container.bind(TYPES.IUpdateLoanUseCase).to(UpdateLoanUseCase)
container.bind(TYPES.IRecordLoanPaymentUseCase).to(RecordLoanPaymentUseCase)
container.bind<ICreateBudgetUseCase>(TYPES.ICreateBudgetUseCase).to(CreateBudgetUseCase)
container.bind<IDeleteBudgetUseCase>(TYPES.IDeleteBudgetUseCase).to(DeleteBudgetUseCase)

container.bind<IAuthController>(TYPES.IAuthController).to(AuthController)
container.bind<IFinanceController>(TYPES.IFinanceController).to(FinanceController)
container.bind<ITransactionController>(TYPES.ITransactionController).to(TransactionController)
container.bind<ICategoryController>(TYPES.ICategoryController).to(CategoryController)
container.bind<IRecurringController>(TYPES.IRecurringController).to(RecurringController)
container.bind<IBillController>(TYPES.IBillController).to(BillController)
container.bind<IGoalController>(TYPES.IGoalController).to(GoalController)
container.bind<ILoanController>(TYPES.ILoanController).to(LoanController)
container.bind<IBudgetController>(TYPES.IBudgetController).to(BudgetController)
container.bind(TYPES.INotificationController).to(NotificationController)
