import { inject, injectable } from 'inversify'
import { TYPES } from '../../../infrastructure/di/types.js'
import type { ITransactionRepository } from '../../../domain/interfaces/repositories/ITransactionRepository.js'
import type { ICategoryRepository } from '../../../domain/interfaces/repositories/ICategoryRepository.js'
import type { IRecurringRepository } from '../../../domain/interfaces/repositories/IRecurringRepository.js'
import type { IBillRepository } from '../../../domain/interfaces/repositories/IBillRepository.js'
import type { IGoalRepository } from '../../../domain/interfaces/repositories/IGoalRepository.js'
import type { ILoanRepository } from '../../../domain/interfaces/repositories/ILoanRepository.js'
import type { IBudgetRepository } from '../../../domain/interfaces/repositories/IBudgetRepository.js'
import type { ILoanPaymentRepository } from '../../../domain/interfaces/repositories/ILoanPaymentRepository.js'
import type { IFinanceAnalyticsService } from '../../../domain/interfaces/services/IFinanceAnalyticsService.js'
import { FinanceWorkspaceEntity } from '../../../domain/entities/FinanceAnalytics.entity.js'
import { EditLogEntity } from '../../../domain/entities/EditLog.entity.js'
import { EditLogService } from '../../../infrastructure/services/EditLogService.js'
import type { NotificationRepositoryImp } from '../../../infrastructure/repositories/NotificationRepositoryImp.js'
import type { UserScopedDto } from '../../dtos/finance.dto.js'
import type { IGetFinanceWorkspaceUseCase } from '../../interfaces/use-cases/finance.use-case.interface.js'

@injectable()
export class GetFinanceWorkspaceUseCase implements IGetFinanceWorkspaceUseCase {
  constructor(
    @inject(TYPES.ITransactionRepository)
    private readonly _transactionRepository: ITransactionRepository,
    @inject(TYPES.ICategoryRepository)
    private readonly _categoryRepository: ICategoryRepository,
    @inject(TYPES.IRecurringRepository)
    private readonly _recurringRepository: IRecurringRepository,
    @inject(TYPES.IBillRepository) private readonly _billRepository: IBillRepository,
    @inject(TYPES.IGoalRepository) private readonly _goalRepository: IGoalRepository,
    @inject(TYPES.ILoanRepository) private readonly _loanRepository: ILoanRepository,
    @inject(TYPES.IBudgetRepository) private readonly _budgetRepository: IBudgetRepository,
    @inject(TYPES.ILoanPaymentRepository)
    private readonly _loanPaymentRepository: ILoanPaymentRepository,
    @inject(TYPES.IFinanceAnalyticsService)
    private readonly _financeAnalyticsService: IFinanceAnalyticsService,
    @inject(TYPES.IEditLogService) private readonly _editLogService: EditLogService,
    @inject(TYPES.INotificationRepository)
    private readonly _notificationRepository: NotificationRepositoryImp
  ) {}

  async execute(input: UserScopedDto): Promise<FinanceWorkspaceEntity> {
    const { userId } = input
    const [
      categories,
      transactions,
      recurring,
      bills,
      goals,
      loans,
      budgetLimits,
      loanPayments,
      editLogRows,
      notifications,
    ] = await Promise.all([
      this._categoryRepository.findByUserId(userId),
      this._transactionRepository.findByUserId(userId),
      this._recurringRepository.findByUserId(userId),
      this._billRepository.findByUserId(userId),
      this._goalRepository.findByUserId(userId),
      this._loanRepository.findByUserId(userId),
      this._budgetRepository.findByUserId(userId),
      this._loanPaymentRepository.findByUserId(userId),
      this._editLogService.findByUser(userId),
      this._notificationRepository.findByUserId(userId),
    ])

    const editLogs = editLogRows.map(
      (row) =>
        new EditLogEntity(
          row.id,
          userId,
          row.entityType,
          row.entityId,
          row.entityLabel,
          row.changes,
          row.createdAt
        )
    )

    const analytics = this._financeAnalyticsService.compute(
      transactions,
      categories,
      budgetLimits,
      goals
    )

    return new FinanceWorkspaceEntity(
      categories,
      transactions,
      recurring,
      bills,
      goals,
      loans,
      budgetLimits,
      analytics,
      loanPayments,
      editLogs,
      notifications
    )
  }
}
