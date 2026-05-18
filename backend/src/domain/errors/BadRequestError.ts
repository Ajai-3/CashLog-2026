import { HttpStatus } from '../../constants/http-status.const.js'
import { AppError } from './AppError.js'

export class BadRequestError extends AppError {
  readonly statusCode = HttpStatus.BadRequest
  readonly code = 'BAD_REQUEST'
}
