import type { Request, Response, NextFunction } from 'express'

export interface ITransactionController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
}
