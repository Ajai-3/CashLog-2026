import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

interface FormCheckboxProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  label: string
  className?: string
}

export function FormCheckbox<T extends FieldValues>({
  control,
  name,
  label,
  className,
}: FormCheckboxProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <label className={cn('flex cursor-pointer items-center gap-2 text-sm', className)}>
          <Checkbox
            checked={field.value === true}
            onCheckedChange={(checked) => field.onChange(checked === true)}
          />
          {label}
        </label>
      )}
    />
  )
}
