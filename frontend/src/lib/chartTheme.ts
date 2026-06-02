export const CHART_COLORS = {
  income: '#34d399',
  incomeGlow: '#10b981',
  expense: '#f87171',
  expenseGlow: '#ef4444',
  primary: '#4ade80',
  grid: 'rgba(255,255,255,0.06)',
  axis: 'rgba(255,255,255,0.35)',
  tooltipBg: 'rgba(15, 18, 28, 0.95)',
  tooltipBorder: 'rgba(74, 222, 128, 0.25)',
}

export const chartMargins = { top: 12, right: 12, left: 0, bottom: 0 }

export function formatAxisRupee(value: number): string {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}k`
  return `₹${value}`
}
