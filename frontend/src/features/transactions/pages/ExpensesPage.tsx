import { TransactionFormDialog } from '@/components/shared/TransactionFormDialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { TransactionsList } from '../components/TransactionsList'

export function ExpensesPage() {
  return (
    <div>
      <PageHeader title="Expenses" description="Track spending by category in ₹" actions={<TransactionFormDialog type="expense" />} />
      <TransactionsList filterType="expense" />
    </div>
  )
}
