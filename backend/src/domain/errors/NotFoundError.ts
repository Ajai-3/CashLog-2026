import { HttpStatus } from '../../constants/http-status.const.js'
import { AppError } from './AppError.js'

export class NotFoundError extends AppError {
  readonly statusCode = HttpStatus.NotFound
  readonly code = 'NOT_FOUND'
}
