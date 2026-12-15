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
  layout?: 'default' | 'centered'
  variant?: 'default' | 'muted' | 'floating'
}

function TopNavigation({
  className,
  brand,
  items,
  primaryAction,
  secondaryAction,
  layout = 'default',
  variant = 'default',
  ...props
}: TopNavigationProps) {
  const { buttonVariants } = React.useContext(BlockUiContext)
  const floating = variant === 'floating'
  const centered = layout === 'centered'

  return (
    <header
      data-slot="top-navigation"
      data-layout={layout}
      data-variant={variant}
      className={cn(
        !floating && 'border-b border-border',
        variant === 'muted' && 'bg-muted/40',
        className,
      )}
      {...props}
    >
      <Container>
        <div
          className={cn(
            'flex min-h-16 flex-wrap items-center justify-between gap-3 py-3',
            centered &&
              'md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
            floating &&
              'my-3 min-h-14 rounded-full border border-border bg-background px-4 py-2',
          )}
        >
          <div
            data-slot="top-navigation-brand"
            className="order-1 flex items-center"
          >
            {brand}
          </div>

          {items.length > 0 ? (
            <nav
              aria-label="Primary"
              className={cn(
                'order-3 flex w-full flex-wrap items-center gap-1 md:order-none md:w-auto',
                centered && 'md:justify-self-center',
              )}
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

          <div
            className={cn(
              'order-2 flex items-center gap-2 md:order-none',
              centered && 'md:justify-self-end',
            )}
          >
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
