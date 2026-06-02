import { useEffect } from 'react'
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Pagination } from '@/components/ui/pagination'
import { CategoryBadge } from '@/components/shared/CategoryBadge'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { usePagination } from '@/components/shared/hooks/usePagination'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import type { TransactionType } from '@/types'
import { cn, formatCurrency, formatDate } from '@/lib/utils'

interface TransactionsListProps {
  filterType?: TransactionType
}

export function TransactionsList({ filterType }: TransactionsListProps) {
  const { transactions, getCategoryById, deleteTransaction: removeTransaction } = useFinance()
  const sensitive = useSensitiveDelete()
  const filtered = filterType ? transactions.filter((t) => t.type === filterType) : transactions
  const { page, setPage, totalPages, paginatedItems, resetPage, rowOffset, totalItems } =
    usePagination(filtered)

  useEffect(() => resetPage(), [filtered.length, filterType, resetPage])

  return (
    <Card className="glass-card">
      <CardContent className="p-4 pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedItems.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-12 text-center text-muted-foreground">
                  No entries yet.
                </TableCell>
              </TableRow>
            ) : (
              paginatedItems.map((tx, idx) => {
                const cat = getCategoryById(tx.categoryId)
                return (
                  <TableRow key={tx.id}>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {rowOffset + idx + 1}
                    </TableCell>
                    <TableCell>{formatDate(tx.date)}</TableCell>
                    <TableCell className="font-medium">{tx.description}</TableCell>
                    <TableCell>{cat && <CategoryBadge category={cat} />}</TableCell>
                    <TableCell>
                      {tx.type === 'income' ? (
                        <ArrowUp className="h-4 w-4 text-primary" />
                      ) : (
                        <ArrowDown className="h-4 w-4 text-destructive" />
                      )}
                    </TableCell>
                    <TableCell
                      className={cn(
                        'text-right font-semibold',
                        tx.type === 'income' ? 'text-primary' : 'text-destructive'
                      )}
                    >
                      {formatCurrency(tx.amount)}
                    </TableCell>
                    <TableCell>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          sensitive.deleteTransaction(tx.description, () => removeTransaction(tx.id))
                        }
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
        <Pagination
          page={page}
          totalPages={totalPages}
          totalItems={totalItems}
          onPageChange={setPage}
          className="mt-4"
        />
      </CardContent>
    </Card>
  )
}
