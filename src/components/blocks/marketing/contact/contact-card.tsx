import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { BlockAction } from '../../types'

function ContactCard({
  avatars,
  action,
  children,
}: {
  avatars?: React.ReactNode
  action?: BlockAction
  children: React.ReactNode
}) {
  const { Card, buttonVariants } = React.useContext(BlockUiContext)

  return (
    <Card
      data-slot="contact-card"
      className="items-center gap-5 px-6 py-9 text-center sm:px-10 sm:py-10"
    >
      {avatars ? (
        <div data-slot="contact-avatars" className="flex justify-center">
          {avatars}
        </div>
      ) : null}
      {children}
      {action ? (
        <a
          data-slot="contact-action"
          href={action.href}
          onClick={action.onClick}
          className={buttonVariants({ size: 'sm' })}
        >
          {action.label}
        </a>
      ) : null}
    </Card>
  )
}

export { ContactCard }
