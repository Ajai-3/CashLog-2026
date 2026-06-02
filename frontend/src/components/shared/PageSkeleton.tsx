import { cn } from '@/lib/utils'

function Bone({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-muted/60', className)} />
}

export function PageSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading page">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Bone className="h-8 w-56" />
          <Bone className="h-4 w-40" />
        </div>
        <div className="flex gap-2">
          <Bone className="h-9 w-32" />
          <Bone className="h-9 w-24" />
          <Bone className="h-9 w-24" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bone key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
      <Bone className="h-72 w-full rounded-xl" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Bone className="h-64 rounded-xl lg:col-span-2" />
        <Bone className="h-64 rounded-xl" />
      </div>
      <Bone className="h-48 w-full rounded-xl" />
    </div>
  )
}
