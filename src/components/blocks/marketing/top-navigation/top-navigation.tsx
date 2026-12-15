import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import type { BlockAction } from '../../types'

type NavigationItem = {
  label: string
  href: string
  active?: boolean
}

type TopNavigationProps = Omit<React.ComponentProps<'header'>, 'title'> & {
  brand: React.ReactNode
  items: NavigationItem[]
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  variant?: 'default' | 'muted'
}

function TopNavigation({
  className,
  brand,
  items,
  primaryAction,
  secondaryAction,
  variant = 'default',
  ...props
}: TopNavigationProps) {
  const { buttonVariants } = React.useContext(BlockUiContext)

  return (
    <header
      data-slot="top-navigation"
      data-variant={variant}
      className={cn(
        'border-b border-border',
        variant === 'muted' && 'bg-muted/40',
        className,
      )}
      {...props}
    >
      <Container>
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <div
            data-slot="top-navigation-brand"
            className="order-1 flex items-center"
          >
            {brand}
          </div>

          {items.length > 0 ? (
            <nav
              aria-label="Primary"
              className="order-3 flex w-full flex-wrap items-center gap-1 md:order-none md:w-auto"
            >
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? 'page' : undefined}
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    item.active && 'bg-muted text-foreground',
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : null}

          <div className="order-2 flex items-center gap-2 md:order-none">
            {secondaryAction ? (
              <a
                href={secondaryAction.href}
                onClick={secondaryAction.onClick}
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                {secondaryAction.label}
              </a>
            ) : null}
            {primaryAction ? (
              <a
                href={primaryAction.href}
                onClick={primaryAction.onClick}
                className={buttonVariants({ size: 'sm' })}
              >
                {primaryAction.label}
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </header>
  )
}

export { TopNavigation }
export type { NavigationItem, TopNavigationProps }
