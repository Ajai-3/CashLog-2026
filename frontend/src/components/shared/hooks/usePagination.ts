import { useCallback, useEffect, useMemo, useState } from 'react'

export const PAGE_SIZE = 6
export const TABLE_PAGE_SIZE = PAGE_SIZE

export function usePagination<T>(items: T[], pageSize = PAGE_SIZE) {
  const [page, setPageRaw] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))

  useEffect(() => {
    setPageRaw((current) => Math.min(current, totalPages))
  }, [totalPages])

  const setPage = useCallback(
    (next: number) => {
      setPageRaw(Math.max(1, Math.min(next, totalPages)))
    },
    [totalPages]
  )

  const safePage = Math.min(page, totalPages)

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return items.slice(start, start + pageSize)
  }, [items, safePage, pageSize])

  const resetPage = useCallback(() => setPageRaw(1), [])

  const rowOffset = (safePage - 1) * pageSize

  return {
    page: safePage,
    setPage,
    totalPages,
    paginatedItems,
    pageSize,
    resetPage,
    rowOffset,
    totalItems: items.length,
  }
}
