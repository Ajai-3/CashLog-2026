import { ArrowDown, ArrowUp } from 'lucide-react'
import { CategoryBadge } from '@/components/shared/CategoryBadge'
import type { Transaction } from '@/types'
import type { Category } from '@/types'
import { cn, formatCurrency, formatDate } from '@/lib/utils'

interface TransactionsTableProps {
  transactions: Transaction[]
  getCategory: (id: string) => Category | undefined
}

export function TransactionsTable({ transactions, getCategory }: TransactionsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50">
          <tr className="text-left text-muted-foreground">
            <th className="p-4 font-medium">Date</th>
            <th className="p-4 font-medium">Description</th>
            <th className="p-4 font-medium">Category</th>
            <th className="p-4 font-medium">Type</th>
            <th className="p-4 font-medium">Account</th>
            <th className="p-4 font-medium text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => {
            const cat = getCategory(tx.categoryId)
            return (
              <tr key={tx.id} className="border-t border-border">
                <td className="p-4">{formatDate(tx.date)}</td>
                <td className="p-4">{tx.description}</td>
                <td className="p-4">{cat && <CategoryBadge category={cat} />}</td>
                <td className="p-4">
                  {tx.type === 'income' ? (
                    <ArrowUp className="h-4 w-4 text-primary" />
                  ) : (
                    <ArrowDown className="h-4 w-4 text-destructive" />
                  )}
                </td>
                <td className="p-4 text-muted-foreground">{tx.account}</td>
                <td
                  className={cn(
                    'p-4 text-right font-medium',
                    tx.type === 'income' ? 'text-primary' : 'text-destructive'
                  )}
                >
                  {formatCurrency(tx.amount)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
