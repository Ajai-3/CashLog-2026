import { inject, injectable } from 'inversify'
import type { Request, Response, NextFunction } from 'express'
import { TYPES } from '../../infrastructure/di/types.js'
import { respondCreated, respondOk } from '../utils/http-response.util.js'
import type { AuthRequest } from '../middlewares/authMiddleware.js'
import type { ITransactionController } from '../interfaces/ITransactionController.js'
import type {
  ICategoryController,
  IRecurringController,
  IBillController,
  IGoalController,
  ILoanController,
  IBudgetController,
} from '../interfaces/IResourceControllers.js'
import type { ICreateTransactionUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteTransactionUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { ICreateCategoryUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteCategoryUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { ICreateRecurringUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteRecurringUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IToggleRecurringUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { ICreateBillUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteBillUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IUpdateBillUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { ICreateGoalUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteGoalUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IUpdateGoalAmountUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import { UpdateGoalUseCase } from '../../application/use-cases/finance/UpdateGoalUseCase.js'
import type { ICreateLoanUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteLoanUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import { UpdateLoanUseCase } from '../../application/use-cases/finance/UpdateLoanUseCase.js'
import { RecordLoanPaymentUseCase } from '../../application/use-cases/finance/RecordLoanPaymentUseCase.js'
import type { ICreateBudgetUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import type { IDeleteBudgetUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'

function _uid(req: Request) {
  return (req as AuthRequest).userId
}

function _paramId(req: Request): string {
  const id = req.params.id
  return Array.isArray(id) ? id[0] : id
}

@injectable()
export class TransactionController implements ITransactionController {
  constructor(
    @inject(TYPES.ICreateTransactionUseCase)
    private readonly _createTransactionUseCase: ICreateTransactionUseCase,
    @inject(TYPES.IDeleteTransactionUseCase)
    private readonly _deleteTransactionUseCase: IDeleteTransactionUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createTransactionUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Transaction created')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteTransactionUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Transaction deleted')
    } catch (e) {
      next(e)
    }
  }
}

@injectable()
export class CategoryController implements ICategoryController {
  constructor(
    @inject(TYPES.ICreateCategoryUseCase) private readonly _createCategoryUseCase: ICreateCategoryUseCase,
    @inject(TYPES.IDeleteCategoryUseCase) private readonly _deleteCategoryUseCase: IDeleteCategoryUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createCategoryUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Category created')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteCategoryUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Category deleted')
    } catch (e) {
      next(e)
    }
  }
}

@injectable()
export class RecurringController implements IRecurringController {
  constructor(
    @inject(TYPES.ICreateRecurringUseCase) private readonly _createRecurringUseCase: ICreateRecurringUseCase,
    @inject(TYPES.IDeleteRecurringUseCase) private readonly _deleteRecurringUseCase: IDeleteRecurringUseCase,
    @inject(TYPES.IToggleRecurringUseCase) private readonly _toggleRecurringUseCase: IToggleRecurringUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createRecurringUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Recurring created')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteRecurringUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Recurring deleted')
    } catch (e) {
      next(e)
    }
  }

  toggleOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._toggleRecurringUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, data, 'Recurring updated')
    } catch (e) {
      next(e)
    }
  }
}

@injectable()
export class BillController implements IBillController {
  constructor(
    @inject(TYPES.ICreateBillUseCase) private readonly _createBillUseCase: ICreateBillUseCase,
    @inject(TYPES.IUpdateBillUseCase) private readonly _updateBillUseCase: IUpdateBillUseCase,
    @inject(TYPES.IDeleteBillUseCase) private readonly _deleteBillUseCase: IDeleteBillUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createBillUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Bill created')
    } catch (e) {
      next(e)
    }
  }

  updateOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._updateBillUseCase.execute({
        userId: _uid(req),
        id: _paramId(req),
        ...req.body,
      })
      respondOk(res, data, 'Bill updated')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteBillUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Bill deleted')
    } catch (e) {
      next(e)
    }
  }
}

@injectable()
export class GoalController implements IGoalController {
  constructor(
    @inject(TYPES.ICreateGoalUseCase) private readonly _createGoalUseCase: ICreateGoalUseCase,
    @inject(TYPES.IUpdateGoalUseCase) private readonly _updateGoalUseCase: UpdateGoalUseCase,
    @inject(TYPES.IDeleteGoalUseCase) private readonly _deleteGoalUseCase: IDeleteGoalUseCase,
    @inject(TYPES.IUpdateGoalAmountUseCase)
    private readonly _updateGoalAmountUseCase: IUpdateGoalAmountUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createGoalUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Goal created')
    } catch (e) {
      next(e)
    }
  }

  updateOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._updateGoalUseCase.execute({
        userId: _uid(req),
        id: _paramId(req),
        ...req.body,
      })
      respondOk(res, data, 'Goal updated')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteGoalUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Goal deleted')
    } catch (e) {
      next(e)
    }
  }

  updateAmount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._updateGoalAmountUseCase.execute({
        userId: _uid(req),
        id: _paramId(req),
        currentAmount: req.body.currentAmount,
      })
      respondOk(res, data, 'Goal updated')
    } catch (e) {
      next(e)
    }
  }
}

@injectable()
export class LoanController implements ILoanController {
  constructor(
    @inject(TYPES.ICreateLoanUseCase) private readonly _createLoanUseCase: ICreateLoanUseCase,
    @inject(TYPES.IUpdateLoanUseCase) private readonly _updateLoanUseCase: UpdateLoanUseCase,
    @inject(TYPES.IRecordLoanPaymentUseCase)
    private readonly _recordLoanPaymentUseCase: RecordLoanPaymentUseCase,
    @inject(TYPES.IDeleteLoanUseCase) private readonly _deleteLoanUseCase: IDeleteLoanUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createLoanUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Loan created')
    } catch (e) {
      next(e)
    }
  }

  updateOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._updateLoanUseCase.execute({
        userId: _uid(req),
        id: _paramId(req),
        ...req.body,
      })
      respondOk(res, data, 'Loan updated')
    } catch (e) {
      next(e)
    }
  }

  recordPayment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._recordLoanPaymentUseCase.execute({
        userId: _uid(req),
        loanId: _paramId(req),
        amount: req.body.amount,
        paidAt: req.body.paidAt,
        note: req.body.note,
      })
      respondCreated(res, data, 'Payment recorded')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteLoanUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Loan deleted')
    } catch (e) {
      next(e)
    }
  }
}

@injectable()
export class BudgetController implements IBudgetController {
  constructor(
    @inject(TYPES.ICreateBudgetUseCase) private readonly _createBudgetUseCase: ICreateBudgetUseCase,
    @inject(TYPES.IDeleteBudgetUseCase) private readonly _deleteBudgetUseCase: IDeleteBudgetUseCase
  ) {}

  createOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._createBudgetUseCase.execute({ userId: _uid(req), ...req.body })
      respondCreated(res, data, 'Budget created')
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._deleteBudgetUseCase.execute({ userId: _uid(req), id: _paramId(req) })
      respondOk(res, null, 'Budget deleted')
    } catch (e) {
      next(e)
    }
  }
}
