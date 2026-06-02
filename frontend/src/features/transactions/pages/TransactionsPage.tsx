import { useEffect } from 'react'
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Pagination } from '@/components/ui/pagination'
import { TransactionFormDialog } from '@/components/shared/TransactionFormDialog'
import { CategoryBadge } from '@/components/shared/CategoryBadge'
import { PageHeader } from '@/components/shared/PageHeader'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { useTransactionFilters } from '../hooks/useTransactionFilters'
import { usePagination, TABLE_PAGE_SIZE } from '@/components/shared/hooks/usePagination'
import { cn, formatCurrency, formatDate } from '@/lib/utils'

export function TransactionsPage() {
  const { transactions, categories, getCategoryById, deleteTransaction: removeTransaction } = useFinance()
  const sensitive = useSensitiveDelete()
  const { filtered, typeFilter, setTypeFilter, categoryFilter, setCategoryFilter, search, setSearch } =
    useTransactionFilters(transactions)
  const {
    page,
    setPage,
    totalPages,
    paginatedItems,
    resetPage,
    rowOffset,
    totalItems,
  } = usePagination(filtered, TABLE_PAGE_SIZE)

  useEffect(() => resetPage(), [filtered.length, typeFilter, categoryFilter, search, resetPage])

  return (
    <div>
      <PageHeader
        title="All Transactions"
        description="View, filter, and manage your income and expenses in ₹"
        actions={
          <>
            <TransactionFormDialog type="income" />
            <TransactionFormDialog type="expense" />
          </>
        }
      />
      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="mb-4 flex flex-wrap gap-3">
            <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as typeof typeFilter)}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Type" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[160px]"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input placeholder="Filter list..." className="w-[200px]" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">No</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Account</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-12 text-center text-muted-foreground">
                    No transactions found. Add income or expense to get started.
                  </TableCell>
                </TableRow>
              ) : (
                paginatedItems.map((tx, idx) => {
                  const cat = getCategoryById(tx.categoryId)
                  return (
                    <TableRow key={tx.id}>
                      <TableCell className="text-muted-foreground">{rowOffset + idx + 1}</TableCell>
                      <TableCell>{formatDate(tx.date)}</TableCell>
                      <TableCell className="font-medium">{tx.description}</TableCell>
                      <TableCell>{cat && <CategoryBadge category={cat} />}</TableCell>
                      <TableCell>
                        {tx.type === 'income' ? <ArrowUp className="h-4 w-4 text-primary" /> : <ArrowDown className="h-4 w-4 text-destructive" />}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{tx.account}</TableCell>
                      <TableCell className={cn('text-right font-semibold', tx.type === 'income' ? 'text-primary' : 'text-destructive')}>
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
    </div>
  )
}
