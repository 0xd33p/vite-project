import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type {
  CheckoutField,
  CheckoutPaymentSection,
  CheckoutPaymentStyle,
  CheckoutShippingOptions,
} from './types'

const fieldGridVariants = cva('grid gap-4', {
  variants: {
    columns: {
      2: 'sm:grid-cols-2',
      3: 'sm:grid-cols-3',
    },
  },
  defaultVariants: {
    columns: 2,
  },
})

function CheckoutFields({
  fields,
  baseId,
  columns = 2,
}: {
  fields: CheckoutField[]
  baseId: string
  columns?: 2 | 3
}) {
  const { Input, Label } = React.useContext(BlockUiContext)

  return (
    <div data-slot="checkout-fields" className={fieldGridVariants({ columns })}>
      {fields.map((field) => {
        const id = `${baseId}-${field.name}`
        return (
          <div
            key={field.name}
            data-slot="checkout-field"
            className={cn(
              'flex flex-col gap-2',
              field.span === 2 && 'sm:col-span-2',
              field.span === 3 && 'sm:col-span-3',
            )}
          >
            <Label htmlFor={id}>{field.label}</Label>
            <Input
              id={id}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              defaultValue={field.defaultValue}
              autoComplete={field.autoComplete}
            />
          </div>
        )
      })}
    </div>
  )
}

function RadioIndicator({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded-full border',
        selected ? 'border-primary' : 'border-border',
      )}
    >
      {selected ? <span className="size-2 rounded-full bg-primary" /> : null}
    </span>
  )
}

function CheckoutShippingMethods({
  group,
  value,
  onChange,
}: {
  group: CheckoutShippingOptions
  value: string
  onChange: (id: string) => void
}) {
  const { Button } = React.useContext(BlockUiContext)

  return (
    <fieldset
      data-slot="checkout-shipping-options"
      className="flex flex-col gap-2"
    >
      <legend className="text-sm font-medium">{group.label}</legend>
      <div
        role="radiogroup"
        aria-label={group.label}
        className="grid gap-3 sm:grid-cols-2"
      >
        {group.options.map((option) => {
          const selected = option.id === value
          return (
            <Button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              variant={selected ? 'secondary' : 'outline'}
              className={cn(
                'h-auto w-full items-start justify-start gap-0 p-4 text-left whitespace-normal',
                selected && 'border-primary',
              )}
              onClick={() => onChange(option.id)}
            >
              <span className="flex w-full items-start gap-3">
                <RadioIndicator selected={selected} />
                <span className="flex flex-col gap-1">
                  <span className="text-sm font-medium">{option.label}</span>
                  {option.description ? (
                    <span className="text-xs text-muted-foreground">
                      {option.description}
                    </span>
                  ) : null}
                  {option.price ? (
                    <span className="text-xs text-muted-foreground">
                      {option.price}
                    </span>
                  ) : null}
                </span>
              </span>
            </Button>
          )
        })}
      </div>
    </fieldset>
  )
}

function CheckoutPaymentMethods({
  section,
  style = 'radio',
  value,
  onChange,
  baseId,
}: {
  section: CheckoutPaymentSection
  style?: CheckoutPaymentStyle
  value: string
  onChange: (id: string) => void
  baseId: string
}) {
  const { Button } = React.useContext(BlockUiContext)
  const activeMethod =
    section.methods.find((method) => method.id === value) ?? section.methods[0]

  return (
    <div data-slot="checkout-payment-methods" className="flex flex-col gap-5">
      <div
        role="radiogroup"
        aria-label={section.title}
        className="flex flex-wrap items-center gap-2"
      >
        {section.methods.map((method) => {
          const selected = method.id === activeMethod?.id
          const variant =
            style === 'segmented'
              ? selected
                ? 'default'
                : 'outline'
              : selected
                ? 'secondary'
                : 'ghost'
          return (
            <Button
              key={method.id}
              type="button"
              role="radio"
              aria-checked={selected}
              variant={variant}
              className={cn('gap-2', style === 'segmented' && 'px-4')}
              onClick={() => onChange(method.id)}
            >
              <RadioIndicator selected={selected} />
              {method.label}
            </Button>
          )
        })}
      </div>
      {activeMethod?.fields && activeMethod.fields.length > 0 ? (
        <div data-slot="checkout-payment-fields">
          <CheckoutFields
            fields={activeMethod.fields}
            baseId={`${baseId}-${section.id}-${activeMethod.id}`}
            columns={section.columns}
          />
        </div>
      ) : null}
    </div>
  )
}

export { CheckoutFields, CheckoutPaymentMethods, CheckoutShippingMethods }
