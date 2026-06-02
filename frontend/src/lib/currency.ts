const MAX_SAFE = 1e15

const LAKH = 1_00_000
const CRORE = 1_00_00_000

export function clampAmount(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(Math.max(0, Math.abs(value)), MAX_SAFE) * (value < 0 ? -1 : 1)
}

function trimTrailingZeros(s: string): string {
  if (!s.includes('.')) return s
  return s.replace(/\.?0+$/, '')
}

/**
 * Full readable amount: &lt; ₹1,00,000 → full commas; lakh / crore above with minimal decimals.
 * Use for tables, reports, tooltips, modals.
 */
export function formatInrFull(amount: number): string {
  const n = clampAmount(amount)
  const abs = Math.abs(n)
  const sign = n < 0 ? '-' : ''

  if (abs < LAKH) {
    return `${sign}${new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(abs)}`
  }

  if (abs < CRORE) {
    const lakh = abs / LAKH
    const s = trimTrailingZeros(lakh.toFixed(lakh >= 100 ? 0 : lakh % 1 === 0 ? 0 : 2))
    return `${sign}₹${s} L`
  }

  const cr = abs / CRORE
  const s = trimTrailingZeros(cr.toFixed(cr >= 100 ? 0 : cr % 1 === 0 ? 0 : 2))
  return `${sign}₹${s} Cr`
}

/**
 * Short KPI / card / mobile: ₹15K, ₹2.8L, ₹1.2Cr — readability first, never awkward like ₹0.10 L.
 */
export function formatInrCard(amount: number): string {
  const n = clampAmount(amount)
  const abs = Math.abs(n)
  const sign = n < 0 ? '-' : ''

  if (abs < 1_000) {
    return `${sign}${new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(abs)}`
  }

  if (abs < LAKH) {
    const k = abs / 1_000
    const digits = k >= 100 ? 0 : k % 1 < 0.05 ? 0 : 1
    const s = trimTrailingZeros(k.toFixed(digits))
    return `${sign}₹${s}K`
  }

  if (abs < CRORE) {
    const lakh = abs / LAKH
    const s = trimTrailingZeros(lakh.toFixed(lakh >= 100 ? 0 : lakh % 1 === 0 ? 0 : 2))
    return `${sign}₹${s} L`
  }

  const cr = abs / CRORE
  const s = trimTrailingZeros(cr.toFixed(cr >= 100 ? 0 : cr % 1 === 0 ? 0 : 2))
  return `${sign}₹${s} Cr`
}

/** Alias: default UI = full readable (tables, lists). */
export function formatCurrency(amount: number): string {
  return formatInrFull(amount)
}

/** Legacy name — maps to card KPI style. */
export function formatCompactCurrency(amount: number): string {
  return formatInrCard(amount)
}

/**
 * Exact Indian Rupees with grouping (e.g. ₹2,85,000.50). Use confirmations, PDFs, “exact” labels.
 */
export function formatCurrencyFull(amount: number): string {
  const n = clampAmount(amount)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n)
}

/** Per-month suffix helper */
export function formatInrPerMonth(amount: number): string {
  return `${formatCurrencyFull(amount)}/month`
}

/** PDF-safe amounts — no rupee symbol (use INR prefix for jsPDF compatibility). */
export function formatInrPdf(amount: number): string {
  const n = clampAmount(amount)
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Math.abs(n))
  const sign = n < 0 ? '-' : ''
  return `${sign}INR ${formatted}`
}
