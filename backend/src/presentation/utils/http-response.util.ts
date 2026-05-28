import type { Response } from 'express'
import { HttpStatus } from '../../constants/http-status.const.js'
import { errorResponse, successResponse } from '../models/ApiResponse.js'

export function respondOk<T>(res: Response, data: T, message = 'OK'): void {
  res.status(HttpStatus.Ok).json(successResponse(data, message))
}

export function respondCreated<T>(res: Response, data: T, message: string): void {
  res.status(HttpStatus.Created).json(successResponse(data, message))
}

export function respondNoContent(res: Response): void {
  res.status(HttpStatus.NoContent).send()
}

export function respondError(res: Response, statusCode: number, message: string): void {
  res.status(statusCode).json(errorResponse(message))
}
