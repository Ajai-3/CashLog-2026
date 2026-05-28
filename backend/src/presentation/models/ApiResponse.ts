export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data: T | null
  errors?: Record<string, string[]>
  meta?: {
    timestamp: string
    requestId?: string
  }
}

export function successResponse<T>(data: T, message = 'OK'): ApiResponse<T> {
  return {
    success: true,
    message,
    data,
    meta: { timestamp: new Date().toISOString() },
  }
}

export function errorResponse(
  message: string,
  errors?: Record<string, string[]>
): ApiResponse<null> {
  return {
    success: false,
    message,
    data: null,
    errors,
    meta: { timestamp: new Date().toISOString() },
  }
}
