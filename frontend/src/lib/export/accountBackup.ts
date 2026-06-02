import { format } from 'date-fns'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'
import { formatInrPdf } from '@/lib/utils'
import type { MonthlySummary, Transaction } from '@/types'

export type BackupFormat = 'pdf' | 'xlsx'

const PDF_BG: [number, number, number] = [15, 23, 42]
const PDF_TEXT: [number, number, number] = [241, 245, 249]
const PDF_MUTED: [number, number, number] = [148, 163, 184]
const PDF_HEAD: [number, number, number] = [30, 41, 59]
const PDF_ACCENT: [number, number, number] = [34, 197, 94]

function paintDarkPage(doc: jsPDF) {
  const w = doc.internal.pageSize.getWidth()
  const h = doc.internal.pageSize.getHeight()
  doc.setFillColor(...PDF_BG)
  doc.rect(0, 0, w, h, 'F')
}

export function computeFullSummary(transactions: Transaction[]): MonthlySummary {
  let totalIncome = 0
  let totalExpenses = 0
  transactions.forEach((t) => {
    if (t.type === 'income') totalIncome += t.amount
    else totalExpenses += t.amount
  })
  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    savings: 0,
    incomeChange: 0,
    expensesChange: 0,
    balanceChange: 0,
    savingsChange: 0,
  }
}

export function getTransactionDateRange(transactions: Transaction[]): {
  startDate: string
  endDate: string
} {
  if (transactions.length === 0) {
    const today = new Date().toISOString().slice(0, 10)
    return { startDate: today, endDate: today }
  }
  const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date))
  return { startDate: sorted[0]!.date, endDate: sorted[sorted.length - 1]!.date }
}

export async function downloadAccountBackup(
  formatKind: BackupFormat,
  transactions: Transaction[],
  getCategoryName: (id: string) => string,
  userName?: string
): Promise<void> {
  const summary = computeFullSummary(transactions)
  const { startDate, endDate } = getTransactionDateRange(transactions)
  const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date))

  const tableRows = sorted.map((t) => [
    t.date,
    t.description,
    getCategoryName(t.categoryId),
    t.type,
    t.amount,
  ])

  const stamp = format(new Date(), 'yyyy-MM-dd_HHmm')

  if (formatKind === 'xlsx') {
    const sheetData = [
      ['CashLog — Full account backup'],
      ['User', userName ?? ''],
      ['Exported', format(new Date(), 'dd MMM yyyy HH:mm')],
      [],
      ['Date', 'Description', 'Category', 'Type', 'Amount (INR)'],
      ...tableRows,
      [],
      ['Total Income', summary.totalIncome],
      ['Total Expenses', summary.totalExpenses],
      ['Balance', summary.balance],
    ]
    const ws = XLSX.utils.aoa_to_sheet(sheetData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'All Transactions')
    XLSX.writeFile(wb, `cashlog-backup-${stamp}.xlsx`)
    return
  }

  const doc = new jsPDF()
  paintDarkPage(doc)

  doc.setTextColor(...PDF_TEXT)
  doc.setFontSize(18)
  doc.text('CashLog — Account Backup', 14, 20)
  doc.setFontSize(10)
  doc.setTextColor(...PDF_MUTED)
  if (userName) doc.text(`User: ${userName}`, 14, 28)
  doc.text(`Exported: ${format(new Date(), 'dd MMM yyyy HH:mm')}`, 14, userName ? 35 : 28)
  const periodY = userName ? 42 : 35
  doc.text(`Period: ${startDate} – ${endDate}`, 14, periodY)

  doc.setTextColor(...PDF_ACCENT)
  doc.text(`Income: ${formatInrPdf(summary.totalIncome)}`, 14, periodY + 9)
  doc.setTextColor(248, 113, 113)
  doc.text(`Expenses: ${formatInrPdf(summary.totalExpenses)}`, 14, periodY + 16)
  doc.setTextColor(...PDF_TEXT)
  doc.text(`Balance: ${formatInrPdf(summary.balance)}`, 14, periodY + 23)

  autoTable(doc, {
    startY: periodY + 30,
    head: [['Date', 'Description', 'Category', 'Type', 'Amount (INR)']],
    body: tableRows.map((r) => [r[0], r[1], r[2], r[3], formatInrPdf(Number(r[4]))]),
    theme: 'plain',
    styles: {
      fillColor: PDF_BG,
      textColor: PDF_TEXT,
      lineColor: [51, 65, 85],
      fontSize: 8,
    },
    headStyles: {
      fillColor: PDF_HEAD,
      textColor: PDF_TEXT,
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [22, 30, 46] },
    margin: { left: 14, right: 14 },
    didDrawPage: () => paintDarkPage(doc),
  })

  doc.save(`cashlog-backup-${stamp}.pdf`)
}
