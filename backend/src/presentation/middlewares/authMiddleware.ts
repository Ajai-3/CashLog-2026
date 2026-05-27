import type { Request, Response, NextFunction } from 'express'
import { HttpStatus } from '../../constants/http-status.const.js'
import { container } from '../../infrastructure/di/inversify.config.js'
import { TYPES } from '../../infrastructure/di/types.js'
import type { IJwtService } from '../../domain/interfaces/services/IJwtService.js'
import { UnauthorizedError } from '../../domain/errors/UnauthorizedError.js'
import { errorResponse } from '../models/ApiResponse.js'

export interface AuthRequest extends Request {
  userId: string
  userEmail: string
}

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  try {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing authorization token')
    }
    const token = header.slice(7)
    const _jwtService = container.get<IJwtService>(TYPES.IJwtService)
    const payload = _jwtService.verify(token)
    ;(req as AuthRequest).userId = payload.userId
    ;(req as AuthRequest).userEmail = payload.email
    next()
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unauthorized'
    res.status(HttpStatus.Unauthorized).json(errorResponse(message))
  }
}
