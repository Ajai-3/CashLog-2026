import { inject, injectable } from 'inversify'
import type { Request, Response, NextFunction } from 'express'
import { TYPES } from '../../infrastructure/di/types.js'
import { respondOk } from '../utils/http-response.util.js'
import type { AuthRequest } from '../middlewares/authMiddleware.js'
import { NotificationRepositoryImp } from '../../infrastructure/repositories/NotificationRepositoryImp.js'
import { NotFoundError } from '../../domain/errors/NotFoundError.js'

function _uid(req: Request): string {
  return (req as AuthRequest).userId
}

function _paramId(req: Request): string {
  const id = req.params.id
  return Array.isArray(id) ? id[0] : id
}

@injectable()
export class NotificationController {
  constructor(
    @inject(TYPES.INotificationRepository)
    private readonly _notificationRepository: NotificationRepositoryImp
  ) {}

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this._notificationRepository.findByUserId(_uid(req))
      respondOk(res, data)
    } catch (e) {
      next(e)
    }
  }

  deleteOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const ok = await this._notificationRepository.delete(_uid(req), _paramId(req))
      if (!ok) throw new NotFoundError('Notification not found')
      respondOk(res, null, 'Notification deleted')
    } catch (e) {
      next(e)
    }
  }
}
