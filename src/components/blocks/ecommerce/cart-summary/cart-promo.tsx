import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { CartPromo } from './types'

function CartPromoForm({ promo }: { promo: CartPromo }) {
  const { Button, Input, Label } = React.useContext(BlockUiContext)
  const inputId = React.useId()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    promo.onApply?.(String(data.get('code') ?? ''))
  }

  return (
    <form
      data-slot="cart-promo"
      onSubmit={handleSubmit}
      className="flex flex-col gap-2"
    >
      <Label htmlFor={inputId}>{promo.label}</Label>
      <div className="flex items-center gap-2">
        <Input id={inputId} name="code" placeholder={promo.placeholder} />
        <Button type="submit" className="shrink-0">
          {promo.actionLabel}
        </Button>
      </div>
    </form>
  )
}

export { CartPromoForm }
