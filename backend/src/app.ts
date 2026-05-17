import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { APP_ROUTES } from './constants/routes.const.js'
import { createRoutes } from './presentation/routes/index.js'
import { loggingMiddleware } from './presentation/middlewares/loggingMiddleware.js'
import { errorHandler } from './presentation/middlewares/errorHandler.js'
import { respondOk } from './presentation/utils/http-response.util.js'

export function createApp() {
  const app = express()

  app.use(helmet())
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
      credentials: true,
    })
  )
  app.use(express.json())
  app.use(loggingMiddleware)

  app.get(`${APP_ROUTES.ApiPrefix}${APP_ROUTES.Health}`, (_req, res) => {
    respondOk(res, { status: 'ok' }, 'CashLog API is running')
  })

  app.use(APP_ROUTES.ApiPrefix, createRoutes())
  app.use(errorHandler)

  return app
}
