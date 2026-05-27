import type { Request, Response, NextFunction } from 'express'
import { HttpStatus } from '../../constants/http-status.const.js'
import { AppError } from '../../domain/errors/AppError.js'
import { errorResponse } from '../models/ApiResponse.js'

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json(errorResponse(err.message))
    return
  }

  console.error('[error]', err)
  res.status(HttpStatus.InternalServerError).json(errorResponse('Internal server error'))
}
