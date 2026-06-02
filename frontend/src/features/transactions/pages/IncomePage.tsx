import { TransactionFormDialog } from '@/components/shared/TransactionFormDialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { TransactionsList } from '../components/TransactionsList'

export function IncomePage() {
  return (
    <div>
      <PageHeader title="Income" description="Record salary, freelance & other income in ₹" actions={<TransactionFormDialog type="income" />} />
      <TransactionsList filterType="income" />
    </div>
  )
}
