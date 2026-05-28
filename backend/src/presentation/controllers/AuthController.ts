import { inject, injectable } from 'inversify'
import type { Request, Response, NextFunction } from 'express'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IAuthController } from '../interfaces/IAuthController.js'
import type { IRegisterUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type { ILoginUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type { IGetCurrentUserUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type { IUpdateNameUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type { IUpdateEmailUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type { IUpdatePasswordUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import type { IDeleteAccountUseCase } from '../../application/interfaces/use-cases/auth.use-case.interface.js'
import { respondCreated, respondOk } from '../utils/http-response.util.js'
import type { AuthRequest } from '../middlewares/authMiddleware.js'

@injectable()
export class AuthController implements IAuthController {
  constructor(
    @inject(TYPES.IRegisterUseCase) private readonly _registerUseCase: IRegisterUseCase,
    @inject(TYPES.ILoginUseCase) private readonly _loginUseCase: ILoginUseCase,
    @inject(TYPES.IGetCurrentUserUseCase) private readonly _getCurrentUserUseCase: IGetCurrentUserUseCase,
    @inject(TYPES.IUpdateNameUseCase) private readonly _updateNameUseCase: IUpdateNameUseCase,
    @inject(TYPES.IUpdateEmailUseCase) private readonly _updateEmailUseCase: IUpdateEmailUseCase,
    @inject(TYPES.IUpdatePasswordUseCase) private readonly _updatePasswordUseCase: IUpdatePasswordUseCase,
    @inject(TYPES.IDeleteAccountUseCase) private readonly _deleteAccountUseCase: IDeleteAccountUseCase
  ) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._registerUseCase.execute(req.body)
      respondCreated(res, data, 'Registered successfully')
    } catch (e) {
      next(e)
    }
  }

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._loginUseCase.execute(req.body)
      respondOk(res, data, 'Logged in successfully')
    } catch (e) {
      next(e)
    }
  }

  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req as AuthRequest
      const user = await this._getCurrentUserUseCase.execute({ userId })
      respondOk(res, user)
    } catch (e) {
      next(e)
    }
  }

  updateName = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req as AuthRequest
      const user = await this._updateNameUseCase.execute({ userId, name: req.body.name })
      respondOk(res, user, 'Name updated')
    } catch (e) {
      next(e)
    }
  }

  updateEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req as AuthRequest
      const user = await this._updateEmailUseCase.execute({ userId, email: req.body.email })
      respondOk(res, user, 'Email updated')
    } catch (e) {
      next(e)
    }
  }

  updatePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req as AuthRequest
      await this._updatePasswordUseCase.execute({
        userId,
        currentPassword: req.body.currentPassword,
        newPassword: req.body.newPassword,
      })
      respondOk(res, null, 'Password updated')
    } catch (e) {
      next(e)
    }
  }

  deleteAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req as AuthRequest
      await this._deleteAccountUseCase.execute({
        userId,
        password: req.body.password,
      })
      respondOk(res, null, 'Account and all data deleted')
    } catch (e) {
      next(e)
    }
  }
}
