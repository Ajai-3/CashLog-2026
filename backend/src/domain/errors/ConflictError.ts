import { HttpStatus } from '../../constants/http-status.const.js'
import { AppError } from './AppError.js'

export class ConflictError extends AppError {
  readonly statusCode = HttpStatus.Conflict
  readonly code = 'CONFLICT'
}
