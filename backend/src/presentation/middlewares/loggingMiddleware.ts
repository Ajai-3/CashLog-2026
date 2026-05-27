import type { Request, Response, NextFunction } from 'express'

export function loggingMiddleware(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now()
  const { method, originalUrl } = req

  res.on('finish', () => {
    const ms = Date.now() - start
    const status = res.statusCode
    const level = status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info'
    console[level](`[http] ${method} ${originalUrl} ${status} ${ms}ms`)
  })

  next()
}
