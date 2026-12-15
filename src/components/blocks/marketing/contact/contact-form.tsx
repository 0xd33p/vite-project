import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'

type ContactField = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel'
  placeholder?: string
  autoComplete?: string
  required?: boolean
  half?: boolean
}

type ContactFormValues = {
  [field: string]: string | boolean
  consent: boolean
}

type ContactFormConfig = {
  fields: ContactField[]
  messageLabel: string
  messagePlaceholder?: string
  messageRequired?: boolean
  consentLabel: string
  consentRequired?: boolean
  submitLabel: string
  onSubmit?: (values: ContactFormValues) => void
}

function ContactForm({ form }: { form: ContactFormConfig }) {
  const { Button, Checkbox, Input, Label } = React.useContext(BlockUiContext)
  const baseId = React.useId()
  const messageId = `${baseId}-message`
  const consentId = `${baseId}-consent`

  return (
    <form
      data-slot="contact-form"
      className="flex w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const values: ContactFormValues = {
          consent: data.get('consent') === 'on',
          message: String(data.get('message') ?? ''),
        }
        for (const field of form.fields) {
          values[field.name] = String(data.get(field.name) ?? '')
        }
        form.onSubmit?.(values)
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {form.fields.map((field) => {
          const fieldId = `${baseId}-${field.name}`
          return (
            <div
              key={field.name}
              className={cn(
                'grid gap-2',
                field.half ? 'sm:col-span-1' : 'sm:col-span-2',
              )}
            >
              <Label htmlFor={fieldId}>{field.label}</Label>
              <Input
                id={fieldId}
                name={field.name}
                type={field.type ?? 'text'}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                required={field.required}
              />
            </div>
          )
        })}
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor={messageId}>{form.messageLabel}</Label>
          <textarea
            id={messageId}
            name="message"
            required={form.messageRequired}
            placeholder={form.messagePlaceholder}
            className="flex min-h-24 w-full resize-y rounded-xl border border-input bg-input/30 px-3 py-3 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
          />
        </div>
        <div className="flex items-start gap-2 sm:col-span-2">
          <Checkbox
            id={consentId}
            name="consent"
            required={form.consentRequired}
          />
          <Label htmlFor={consentId} className="font-normal">
            {form.consentLabel}
          </Label>
        </div>
      </div>
      <Button type="submit" className="w-full sm:w-fit">
        {form.submitLabel}
      </Button>
    </form>
  )
}

export { ContactForm }
export type { ContactField, ContactFormConfig, ContactFormValues }
