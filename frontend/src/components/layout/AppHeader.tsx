import { useEffect, useRef, useState } from 'react'
import { LogOut, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NotificationsPanel } from '@/components/layout/NotificationsPanel'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useSearch } from '@/hooks/useSearch'
import { APP_PATHS } from '@/constants/app-routes'
import { useLogoutConfirm } from '@/hooks/useDeleteConfirm'

interface AppHeaderProps {
  title: string
}

export function AppHeader({ title }: AppHeaderProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const confirmLogout = useLogoutConfirm()
  const { query, setQuery, results, goTo, clear } = useSearch()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => {
    confirmLogout(() => {
      logout()
      navigate(APP_PATHS.Login)
    })
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border/80 bg-background/80 px-6 backdrop-blur-xl">
      <h1 className="shrink-0 text-lg font-semibold lg:text-xl">{title}</h1>

      <div ref={wrapRef} className="relative mx-auto hidden w-full max-w-md md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="h-10 border-border/60 bg-muted/40 pl-9 focus-visible:ring-primary/40"
          placeholder="Search transactions, pages, bills..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
        />
        {open && query.trim() && (
          <div className="custom-scrollbar absolute left-0 right-0 top-full z-[100] mt-2 max-h-80 overflow-y-auto rounded-lg border border-border bg-popover p-1 shadow-xl">
            {results.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">No results found</p>
            ) : (
              results.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className="flex w-full flex-col rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                  onClick={() => {
                    goTo(r)
                    setOpen(false)
                    clear()
                  }}
                >
                  <span className="font-medium">{r.title}</span>
                  <span className="text-xs capitalize text-muted-foreground">
                    {r.type} · {r.subtitle}
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-1">
        <Button type="button" variant="ghost" size="icon" className="relative md:hidden">
          <Search className="h-4 w-4" />
        </Button>
        <NotificationsPanel />
        <Button type="button" variant="ghost" size="icon" onClick={handleLogout} title="Log out">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
