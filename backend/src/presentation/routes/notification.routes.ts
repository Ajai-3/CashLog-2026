import { Router } from 'express'
import { NOTIFICATION_ROUTES } from '../../constants/routes.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import { NotificationController } from '../controllers/NotificationController.js'

export function createNotificationRoutes(): Router {
  const router = Router()
  const _controller = container.get<NotificationController>(TYPES.INotificationController)

  router.get(NOTIFICATION_ROUTES.Root, _controller.list)
  router.delete(NOTIFICATION_ROUTES.ById, _controller.deleteOne)

  return router
}
