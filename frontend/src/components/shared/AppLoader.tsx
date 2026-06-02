import { Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AppLoaderProps {
  message?: string
  fullScreen?: boolean
  className?: string
}

export function AppLoader({
  message = 'Loading your finances…',
  fullScreen = true,
  className,
}: AppLoaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-6',
        fullScreen && 'min-h-screen bg-background',
        className
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-2xl bg-primary/20" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/30">
          <Wallet className="h-8 w-8 text-primary-foreground" />
        </div>
        <div
          className="absolute -inset-3 rounded-3xl border-2 border-primary/30 border-t-primary animate-spin"
          aria-hidden
        />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-foreground">{message}</p>
        <p className="mt-1 text-xs text-muted-foreground">CashLog</p>
      </div>
      <div className="flex gap-1.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 animate-bounce rounded-full bg-primary"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
