import type { ReactNode } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Pagination } from '@/components/ui/pagination'
import { usePagination, PAGE_SIZE } from '@/components/shared/hooks/usePagination'

export const TABLE_PAGE_SIZE = PAGE_SIZE

interface PaginatedTableProps<T> {
  items: T[]
  columns: { key: string; header: string; className?: string }[]
  renderRow: (item: T, rowNumber: number) => ReactNode[]
  getRowKey: (item: T) => string
  pageSize?: number
  emptyMessage?: string
}

export function PaginatedTable<T>({
  items,
  columns,
  renderRow,
  getRowKey,
  pageSize = TABLE_PAGE_SIZE,
  emptyMessage = 'No records found.',
}: PaginatedTableProps<T>) {
  const { page, setPage, totalPages, paginatedItems, rowOffset, totalItems } = usePagination(
    items,
    pageSize
  )

  if (items.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No</TableHead>
              {columns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedItems.map((item, idx) => {
              const rowNumber = rowOffset + idx + 1
              return (
                <TableRow key={getRowKey(item)}>
                  <TableCell className="text-muted-foreground tabular-nums">{rowNumber}</TableCell>
                  {renderRow(item, rowNumber).map((cell, cellIdx) => (
                    <TableCell key={cellIdx}>{cell}</TableCell>
                  ))}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        onPageChange={setPage}
      />
    </div>
  )
}
