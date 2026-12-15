import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type SectionFooterAction = BlockAction & {
  variant?: 'default' | 'outline' | 'ghost'
  disabled?: boolean
}

type SectionFooterNavItem = {
  label: string
  value: string
  disabled?: boolean
}

type SectionFooterNavigation = {
  items: SectionFooterNavItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

type SectionFooterPageItem = {
  label: string
  href?: string
  current?: boolean
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

type SectionFooterPagination = {
  label: string
  previous: SectionFooterAction
  next: SectionFooterAction
  items: SectionFooterPageItem[]
  summary: string
}

type SectionFooterSearch = {
  label: string
  placeholder: string
  onValueChange?: (value: string) => void
}

type SectionFooterProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  link?: BlockAction
  navigation?: SectionFooterNavigation
  actions?: SectionFooterAction[]
  actionsPlacement?: 'start' | 'end'
  search?: SectionFooterSearch
  pagination?: SectionFooterPagination
}

function SectionFooter({
  className,
  link,
  navigation,
  actions,
  actionsPlacement = 'end',
  search,
  pagination,
  ...props
}: SectionFooterProps) {
  const { buttonVariants, Input, Tabs, TabsList, TabsTrigger } =
    React.useContext(BlockUiContext)

  const renderAction = (action: SectionFooterAction, key: string) => {
    const variant = action.variant ?? 'ghost'
    if (action.disabled) {
      return (
        <span
          key={key}
          aria-disabled="true"
          className={cn(
            buttonVariants({ variant, size: 'sm' }),
            'pointer-events-none opacity-50',
          )}
        >
          {action.label}
        </span>
      )
    }
    return (
      <a
        key={key}
        href={action.href}
        onClick={action.onClick}
        className={buttonVariants({ variant, size: 'sm' })}
      >
        {action.label}
      </a>
    )
  }

  const actionsNode =
    actions && actions.length > 0 ? (
      <div
        data-slot="section-footer-actions"
        className="flex flex-wrap items-center gap-2"
      >
        {actions.map((action, index) =>
          renderAction(action, `${action.label}-${index}`),
        )}
      </div>
    ) : null

  const navigationNode = navigation ? (
    <div data-slot="section-footer-navigation">
      <Tabs
        {...(navigation.value !== undefined
          ? { value: navigation.value }
          : {
              defaultValue:
                navigation.defaultValue ?? navigation.items[0]?.value,
            })}
        onValueChange={(value) => navigation.onValueChange?.(String(value))}
        className="gap-0"
      >
        <TabsList>
          {navigation.items.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value}
              disabled={item.disabled}
            >
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  ) : null

  const linkNode = link ? (
    <a
      href={link.href}
      onClick={link.onClick}
      className={buttonVariants({ variant: 'link', size: 'sm' })}
    >
      {link.label}
    </a>
  ) : null

  const searchNode = search ? (
    <Input
      type="search"
      aria-label={search.label}
      placeholder={search.placeholder}
      onChange={(event) => search.onValueChange?.(event.target.value)}
      className="w-full sm:w-64"
    />
  ) : null

  const paginationNode = pagination ? (
    <nav
      aria-label={pagination.label}
      data-slot="section-footer-pagination"
      className="flex flex-wrap items-center gap-1"
    >
      {renderAction(pagination.previous, 'previous')}
      {pagination.items.map((item, index) => {
        if (item.current) {
          return (
            <span
              key={`${item.label}-${index}`}
              aria-current="page"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              {item.label}
            </span>
          )
        }
        if (item.href) {
          return (
            <a
              key={`${item.label}-${index}`}
              href={item.href}
              onClick={item.onClick}
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              {item.label}
            </a>
          )
        }
        return (
          <span
            key={`${item.label}-${index}`}
            className="px-2 text-sm text-muted-foreground"
          >
            {item.label}
          </span>
        )
      })}
      {renderAction(pagination.next, 'next')}
    </nav>
  ) : null

  const actionsFirst = actionsPlacement === 'start'
  const start = pagination
    ? paginationNode
    : actionsFirst
      ? actionsNode
      : (linkNode ?? navigationNode)
  const end = pagination ? (
    <p className="text-sm text-muted-foreground">{pagination.summary}</p>
  ) : actionsFirst ? (
    searchNode
  ) : (
    <>
      {actionsNode}
      {searchNode}
    </>
  )

  return (
    <Section
      spacing="compact"
      data-slot="section-footer"
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          {start ? (
            <div className="flex flex-wrap items-center gap-2">{start}</div>
          ) : null}
          {end ? (
            <div className="flex flex-wrap items-center gap-2">{end}</div>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}

export { SectionFooter }
export type {
  SectionFooterAction,
  SectionFooterNavItem,
  SectionFooterNavigation,
  SectionFooterPageItem,
  SectionFooterPagination,
  SectionFooterProps,
  SectionFooterSearch,
}
