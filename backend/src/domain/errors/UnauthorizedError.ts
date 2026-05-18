import { HttpStatus } from '../../constants/http-status.const.js'
import { AppError } from './AppError.js'

export class UnauthorizedError extends AppError {
  readonly statusCode = HttpStatus.Unauthorized
  readonly code = 'UNAUTHORIZED'
}
