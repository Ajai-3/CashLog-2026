import type { Request, Response, NextFunction } from 'express'

export interface ICategoryController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
}

export interface IRecurringController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
  toggleOne(req: Request, res: Response, next: NextFunction): Promise<void>
}

export interface IBillController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  updateOne(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
}

export interface IGoalController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  updateOne(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
  updateAmount(req: Request, res: Response, next: NextFunction): Promise<void>
}

export interface ILoanController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  updateOne(req: Request, res: Response, next: NextFunction): Promise<void>
  recordPayment(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
}

export interface IBudgetController {
  createOne(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteOne(req: Request, res: Response, next: NextFunction): Promise<void>
}
