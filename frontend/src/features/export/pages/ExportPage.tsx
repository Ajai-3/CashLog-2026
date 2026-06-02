import { useMemo, useState } from 'react'
import { Download, FileSpreadsheet, FileText } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/shared/PageHeader'
import { DatePicker } from '@/components/shared/DatePicker'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useExportReport, type ExportFormat, type ReportType } from '../hooks/useExportReport'
import { cn, formatCurrency } from '@/lib/utils'

const REPORT_OPTIONS: { value: ReportType; label: string; hint: string }[] = [
  { value: 'monthly', label: 'All transactions', hint: 'Full ledger for the date range' },
  { value: 'income', label: 'Income only', hint: 'Credits in range' },
  { value: 'expense', label: 'Expenses only', hint: 'Debits in range' },
]

const FORMAT_OPTIONS: { value: ExportFormat; label: string; icon: typeof FileSpreadsheet }[] = [
  { value: 'xlsx', label: 'Excel (.xlsx)', icon: FileSpreadsheet },
  { value: 'pdf', label: 'PDF report', icon: FileText },
]

export function ExportPage() {
  const { transactions, summary, getCategoryById } = useFinance()
  const [reportType, setReportType] = useState<ReportType>('monthly')
  const [format, setFormat] = useState<ExportFormat>('xlsx')
  const [startDate, setStartDate] = useState(() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`
  })
  const [endDate, setEndDate] = useState(() => new Date().toISOString().slice(0, 10))
  const { exportReport, exporting } = useExportReport()

  const filteredCount = useMemo(() => {
    const inRange = transactions.filter((t) => t.date >= startDate && t.date <= endDate)
    if (reportType === 'income') return inRange.filter((t) => t.type === 'income').length
    if (reportType === 'expense') return inRange.filter((t) => t.type === 'expense').length
    return inRange.length
  }, [transactions, startDate, endDate, reportType])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Export reports"
        description="Download transactions between start and end dates as PDF or Excel"
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="glass-card lg:col-span-3">
          <CardHeader className="border-b border-border/60 pb-4">
            <CardTitle>Configure export</CardTitle>
            <CardDescription>Select date range, report type, and file format</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Start date</Label>
                <DatePicker value={startDate} onChange={setStartDate} />
              </div>
              <div className="space-y-2">
                <Label>End date</Label>
                <DatePicker value={endDate} onChange={setEndDate} />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Report type</Label>
              <div className="grid gap-2 sm:grid-cols-3">
                {REPORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setReportType(opt.value)}
                    className={cn(
                      'rounded-xl border p-3 text-left',
                      reportType === opt.value
                        ? 'border-primary/50 bg-primary/10 ring-1 ring-primary/30'
                        : 'border-border bg-muted/20'
                    )}
                  >
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{opt.hint}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Format</Label>
              <div className="grid gap-3 sm:grid-cols-2">
                {FORMAT_OPTIONS.map((opt) => {
                  const Icon = opt.icon
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormat(opt.value)}
                      className={cn(
                        'flex items-center gap-3 rounded-xl border p-4 text-left',
                        format === opt.value
                          ? 'border-primary/50 bg-primary/10 ring-1 ring-primary/30'
                          : 'border-border bg-muted/20'
                      )}
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{opt.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <Button
              type="button"
              size="lg"
              className="w-full"
              disabled={exporting || filteredCount === 0 || startDate > endDate}
              onClick={() =>
                exportReport(
                  reportType,
                  startDate,
                  endDate,
                  format,
                  transactions,
                  summary,
                  (id) => getCategoryById(id)?.name ?? id
                )
              }
            >
              <Download className="h-4 w-4" />
              {exporting ? 'Preparing…' : 'Download report'}
            </Button>
          </CardContent>
        </Card>

        <Card className="glass-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Preview</CardTitle>
            <CardDescription>
              {startDate} → {endDate}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-3xl font-bold">{filteredCount}</p>
            <p className="text-muted-foreground">transactions in range</p>
            <p>Income: {formatCurrency(summary.totalIncome)}</p>
            <p>Expenses: {formatCurrency(summary.totalExpenses)}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
