import { DollarSign, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { StatCard } from '@/components/shared/StatCard'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { PeriodFilterBar } from '@/components/shared/PeriodFilter'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useDashboardPeriod } from '../hooks/useDashboardPeriod'
import { IncomeExpenseChart } from '../components/IncomeExpenseChart'
import { ExpenseDonutChart } from '../components/ExpenseDonutChart'
import { BillRemindersWidget } from '../components/BillRemindersWidget'
import { RecentTransactionsTable } from '../components/RecentTransactionsTable'
import { GoalsLoanWidgets } from '../components/GoalsLoanWidgets'
import { DashboardCalendar } from '../components/DashboardCalendar'
import { TransactionFormDialog } from '@/components/shared/TransactionFormDialog'

export function DashboardPage() {
  const { user } = useAuth()
  const {
    filter,
    setMode,
    setMonth,
    setYear,
    summary,
    chartData,
    expenseBreakdown,
    recentTransactions,
    periodLabel,
    comparisonLabel,
    monthOptions,
    yearOptions,
  } = useDashboardPeriod()
  const firstName = user?.name?.split(/\s+/)[0] ?? 'there'

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome back, {firstName}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Financial overview · {periodLabel}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PeriodFilterBar
            filter={filter}
            onModeChange={setMode}
            onMonthChange={setMonth}
            onYearChange={setYear}
            monthOptions={monthOptions}
            yearOptions={yearOptions}
          />
          <TransactionFormDialog type="income" />
          <TransactionFormDialog type="expense" />
        </div>
      </div>

      <section className="space-y-4">
        <SectionHeading title="Overview" description={`Totals for ${periodLabel}`} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Income"
            value={summary.totalIncome}
            change={summary.incomeChange}
            icon={DollarSign}
            accent="primary"
            comparisonLabel={comparisonLabel}
          />
          <StatCard
            title="Total Expenses"
            value={summary.totalExpenses}
            change={summary.expensesChange}
            icon={TrendingDown}
            accent="destructive"
            comparisonLabel={comparisonLabel}
          />
          <StatCard
            title="Balance"
            value={summary.balance}
            change={summary.balanceChange}
            icon={Wallet}
            accent="blue"
            comparisonLabel={comparisonLabel}
          />
          <StatCard
            title="Total Saved"
            value={summary.savings}
            change={summary.savingsChange}
            icon={TrendingUp}
            accent="purple"
            comparisonLabel={comparisonLabel}
          />
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading title="Calendar" description="Income (green) and expense (red) markers per day" />
        <DashboardCalendar />
      </section>

      <section className="space-y-4">
        <SectionHeading title="Analytics" description="Cash flow and spending for selected period" />
        <div className="grid gap-4 lg:grid-cols-3 lg:items-stretch">
          <IncomeExpenseChart chartData={chartData} balance={summary.balance} />
          <div className="flex min-h-0 lg:col-span-1">
            <ExpenseDonutChart expenseBreakdown={expenseBreakdown} />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading title="Reminders & targets" description="Bills, savings, and loans" />
        <div className="grid gap-4 lg:grid-cols-3 lg:items-stretch">
          <BillRemindersWidget />
          <div className="lg:col-span-2">
            <GoalsLoanWidgets />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading title="Activity" description="Latest in this period" />
        <RecentTransactionsTable transactions={recentTransactions} />
      </section>
    </div>
  )
}
