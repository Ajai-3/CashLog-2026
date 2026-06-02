import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PageHeader } from '@/components/shared/PageHeader'
import { IconPicker } from '@/components/shared/IconPicker'
import { FormFieldError } from '@/components/shared/FormFieldError'
import { getCategoryIcon, resolveCategoryIconName } from '@/lib/icons'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { CATEGORY_ICON_OPTIONS, DEFAULT_CATEGORY_ICON } from '@/constants/lucide-icon-options'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  type: z.enum(['income', 'expense']),
  color: z.string(),
  icon: z.string().min(1, 'Pick an icon'),
})

export function CategoriesPage() {
  const { categories, addCategory, deleteCategory: removeCategory } = useFinance()
  const sensitive = useSensitiveDelete()
  const [open, setOpen] = useState(false)
  const income = categories.filter((c) => c.type === 'income')
  const expense = categories.filter((c) => c.type === 'expense')

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', type: 'expense' as const, color: '#22c55e', icon: DEFAULT_CATEGORY_ICON },
  })

  const onSubmit = handleSubmit((data) => {
    addCategory({
      ...data,
      icon: resolveCategoryIconName(data.icon),
    })
    reset()
    setOpen(false)
  })

  const renderList = (items: typeof categories) => (
    <div className="space-y-2">
      {items.map((cat) => {
        const Icon = getCategoryIcon(cat.icon)
        return (
          <div
            key={cat.id}
            className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/20 p-3"
          >
            <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: cat.color }} />
            <div className="rounded-md bg-primary/10 p-1.5">
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <span className="flex-1 font-medium">{cat.name}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => sensitive.deleteCategory(cat.name, () => removeCategory(cat.id))}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        )
      })}
    </div>
  )

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Organize income and expense categories"
        actions={
          <Button type="button" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        }
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-primary">Income</CardTitle>
          </CardHeader>
          <CardContent>{renderList(income)}</CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-destructive">Expenses</CardTitle>
          </CardHeader>
          <CardContent>{renderList(expense)}</CardContent>
        </Card>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>New Category</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input {...register('name')} />
              <FormFieldError message={errors.name?.message} />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <Input type="color" {...register('color')} className="h-10 w-full cursor-pointer" />
            </div>
            <div className="space-y-2">
              <Label>Icon</Label>
              <Controller
                control={control}
                name="icon"
                render={({ field }) => (
                  <IconPicker
                    value={field.value}
                    onChange={field.onChange}
                    icons={CATEGORY_ICON_OPTIONS}
                    defaultIcon={DEFAULT_CATEGORY_ICON}
                    suggestedLabel="Suggested for categories"
                    searchPlaceholder="Search Lucide icons (e.g. food, wallet, car)…"
                  />
                )}
              />
              <FormFieldError message={errors.icon?.message} />
            </div>
            <Button type="submit" className="w-full">
              Save Category
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
