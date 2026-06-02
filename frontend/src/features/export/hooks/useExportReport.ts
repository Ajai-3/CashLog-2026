import { useCallback, useState } from 'react'
import { format, parseISO } from 'date-fns'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'
import { toast } from 'sonner'
import { formatInrPdf } from '@/lib/utils'
import type { MonthlySummary, Transaction } from '@/types'

export type ReportType = 'monthly' | 'category' | 'income' | 'expense'
export type ExportFormat = 'pdf' | 'xlsx'

const PDF_BG: [number, number, number] = [15, 23, 42]
const PDF_TEXT: [number, number, number] = [241, 245, 249]
const PDF_MUTED: [number, number, number] = [148, 163, 184]
const PDF_HEAD: [number, number, number] = [30, 41, 59]
const PDF_ACCENT: [number, number, number] = [34, 197, 94]

function filterRows(
  transactions: Transaction[],
  reportType: ReportType,
  startDate: string,
  endDate: string
) {
  const inRange = transactions.filter((t) => t.date >= startDate && t.date <= endDate)
  if (reportType === 'income') return inRange.filter((t) => t.type === 'income')
  if (reportType === 'expense') return inRange.filter((t) => t.type === 'expense')
  return inRange
}

function paintDarkPage(doc: jsPDF) {
  const w = doc.internal.pageSize.getWidth()
  const h = doc.internal.pageSize.getHeight()
  doc.setFillColor(...PDF_BG)
  doc.rect(0, 0, w, h, 'F')
}

export function useExportReport() {
  const [exporting, setExporting] = useState(false)

  const exportReport = useCallback(
    async (
      reportType: ReportType,
      startDate: string,
      endDate: string,
      formatKind: ExportFormat,
      transactions: Transaction[],
      summary: MonthlySummary,
      getCategoryName: (id: string) => string
    ) => {
      setExporting(true)
      try {
        const rows = filterRows(transactions, reportType, startDate, endDate)
        if (rows.length === 0) {
          toast.error('No transactions in this date range')
          return
        }

        const tableRows = rows.map((t) => [
          t.date,
          t.description,
          getCategoryName(t.categoryId),
          t.type,
          t.amount,
        ])

        const label = `${startDate}_to_${endDate}`

        if (formatKind === 'xlsx') {
          const sheetData = [
            ['Date', 'Description', 'Category', 'Type', 'Amount (INR)'],
            ...tableRows,
            [],
            ['Total Income', summary.totalIncome],
            ['Total Expenses', summary.totalExpenses],
            ['Balance', summary.balance],
          ]
          const ws = XLSX.utils.aoa_to_sheet(sheetData)
          const wb = XLSX.utils.book_new()
          XLSX.utils.book_append_sheet(wb, ws, 'Transactions')
          XLSX.writeFile(wb, `cashlog-${reportType}-${label}.xlsx`)
        } else {
          const doc = new jsPDF()
          paintDarkPage(doc)

          doc.setTextColor(...PDF_TEXT)
          doc.setFontSize(18)
          doc.text('CashLog Report', 14, 20)
          doc.setFontSize(11)
          doc.setTextColor(...PDF_MUTED)
          doc.text(`Type: ${reportType}`, 14, 28)
          doc.text(
            `Period: ${format(parseISO(startDate), 'dd MMM yyyy')} – ${format(parseISO(endDate), 'dd MMM yyyy')}`,
            14,
            35
          )

          doc.setTextColor(...PDF_ACCENT)
          doc.setFontSize(10)
          doc.text(`Income: ${formatInrPdf(summary.totalIncome)}`, 14, 44)
          doc.setTextColor(248, 113, 113)
          doc.text(`Expenses: ${formatInrPdf(summary.totalExpenses)}`, 14, 51)
          doc.setTextColor(...PDF_TEXT)
          doc.text(`Balance: ${formatInrPdf(summary.balance)}`, 14, 58)

          autoTable(doc, {
            startY: 66,
            head: [['Date', 'Description', 'Category', 'Type', 'Amount (INR)']],
            body: tableRows.map((r) => [
              r[0],
              r[1],
              r[2],
              r[3],
              formatInrPdf(Number(r[4])),
            ]),
            theme: 'plain',
            styles: {
              fillColor: PDF_BG,
              textColor: PDF_TEXT,
              lineColor: [51, 65, 85],
              fontSize: 9,
            },
            headStyles: {
              fillColor: PDF_HEAD,
              textColor: PDF_TEXT,
              fontStyle: 'bold',
            },
            alternateRowStyles: {
              fillColor: [22, 30, 46],
            },
            margin: { left: 14, right: 14 },
            didDrawPage: () => {
              paintDarkPage(doc)
            },
          })

          doc.save(`cashlog-${reportType}-${label}.pdf`)
        }

        toast.success('Report downloaded')
      } finally {
        setExporting(false)
      }
    },
    []
  )

  return { exportReport, exporting }
}
