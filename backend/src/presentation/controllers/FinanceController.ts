import { inject, injectable } from 'inversify'
import type { Request, Response, NextFunction } from 'express'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IFinanceController } from '../interfaces/IFinanceController.js'
import type { IGetFinanceWorkspaceUseCase } from '../../application/interfaces/use-cases/finance.use-case.interface.js'
import { respondOk } from '../utils/http-response.util.js'
import type { AuthRequest } from '../middlewares/authMiddleware.js'

@injectable()
export class FinanceController implements IFinanceController {
  constructor(
    @inject(TYPES.IGetFinanceWorkspaceUseCase)
    private readonly _getWorkspaceUseCase: IGetFinanceWorkspaceUseCase
  ) {}

  getWorkspace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req as AuthRequest
      const workspace = await this._getWorkspaceUseCase.execute({ userId })
      respondOk(res, workspace)
    } catch (e) {
      next(e)
    }
  }
}
