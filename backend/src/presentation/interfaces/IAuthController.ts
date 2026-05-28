import type { Request, Response, NextFunction } from 'express'

export interface IAuthController {
  register(req: Request, res: Response, next: NextFunction): Promise<void>
  login(req: Request, res: Response, next: NextFunction): Promise<void>
  me(req: Request, res: Response, next: NextFunction): Promise<void>
  updateName(req: Request, res: Response, next: NextFunction): Promise<void>
  updateEmail(req: Request, res: Response, next: NextFunction): Promise<void>
  updatePassword(req: Request, res: Response, next: NextFunction): Promise<void>
  deleteAccount(req: Request, res: Response, next: NextFunction): Promise<void>
}
