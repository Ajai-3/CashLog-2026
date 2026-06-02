import { format } from 'date-fns'

/** Parse yyyy-MM-dd as local date (avoids timezone off-by-one). */
export function parseLocalDate(dateStr: string): Date | undefined {
  if (!dateStr) return undefined
  const [y, m, d] = dateStr.split('-').map(Number)
  if (!y || !m || !d) return undefined
  return new Date(y, m - 1, d)
}

export function toDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}
