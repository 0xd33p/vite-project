import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type PageHeaderBreadcrumb = {
  label: string
  href?: string
}

type PageHeaderSearch = {
  label: string
  placeholder: string
  onValueChange?: (value: string) => void
}

type PageHeaderTab = {
  label: string
  value: string
}

type PageHeaderProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  breadcrumbs?: PageHeaderBreadcrumb[]
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  tertiaryAction?: BlockAction
  search?: PageHeaderSearch
  tabs?: PageHeaderTab[]
  defaultTab?: string
  onTabChange?: (value: string) => void
  media?: React.ReactNode
  mediaPosition?: 'before-breadcrumbs' | 'after-breadcrumbs'
  avatar?: React.ReactNode
  meta?: React.ReactNode
  variant?: 'default' | 'bordered'
}

function PageHeader({
  className,
  eyebrow,
  title,
  description,
  breadcrumbs,
  primaryAction,
  secondaryAction,
  tertiaryAction,
  search,
  tabs,
  defaultTab,
  onTabChange,
  media,
  mediaPosition = 'before-breadcrumbs',
  avatar,
  meta,
  variant = 'default',
  ...props
}: PageHeaderProps) {
  const {
    Badge,
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
    buttonVariants,
    Input,
    Tabs,
    TabsList,
    TabsTrigger,
  } = React.useContext(BlockUiContext)
  const hasActions = Boolean(
    primaryAction || secondaryAction || tertiaryAction || search,
  )

  const mediaNode = media ? (
    <div
      data-slot="page-header-media"
      className="overflow-hidden rounded-xl border border-border bg-muted [&_img]:size-full [&_img]:object-cover"
    >
      {media}
    </div>
  ) : null

  return (
    <Section
      spacing="compact"
      data-slot="page-header"
      data-variant={variant}
      className={cn(
        variant === 'bordered' && 'border-b border-border',
        className,
      )}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-5">
          {mediaPosition === 'before-breadcrumbs' ? mediaNode : null}

          {breadcrumbs && breadcrumbs.length > 0 ? (
            <Breadcrumb aria-label="Breadcrumb">
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => {
                  const last = index === breadcrumbs.length - 1
                  return (
                    <React.Fragment key={`${crumb.label}-${index}`}>
                      <BreadcrumbItem>
                        {crumb.href && !last ? (
                          <BreadcrumbLink href={crumb.href}>
                            {crumb.label}
                          </BreadcrumbLink>
                        ) : (
                          <BreadcrumbPage
                            aria-current={last ? 'page' : undefined}
                          >
                            {crumb.label}
                          </BreadcrumbPage>
                        )}
                      </BreadcrumbItem>
                      {!last ? <BreadcrumbSeparator /> : null}
                    </React.Fragment>
                  )
                })}
              </BreadcrumbList>
            </Breadcrumb>
          ) : null}

          {mediaPosition === 'after-breadcrumbs' ? mediaNode : null}

          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex min-w-0 items-start gap-4">
              {avatar ? (
                <div data-slot="page-header-avatar" className="shrink-0">
                  {avatar}
                </div>
              ) : null}
              <div className="flex min-w-0 max-w-2xl flex-col gap-2">
                {eyebrow ? (
                  <div>
                    <Badge variant="secondary">{eyebrow}</Badge>
                  </div>
                ) : null}
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  {title}
                </h2>
                {description ? (
                  <p className="text-muted-foreground sm:text-lg">
                    {description}
                  </p>
                ) : null}
              </div>
            </div>

            {hasActions ? (
              <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                {tertiaryAction ? (
                  <a
                    href={tertiaryAction.href}
                    onClick={tertiaryAction.onClick}
                    className={buttonVariants({ variant: 'ghost' })}
                  >
                    {tertiaryAction.label}
                  </a>
                ) : null}
                {secondaryAction ? (
                  <a
                    href={secondaryAction.href}
                    onClick={secondaryAction.onClick}
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    {secondaryAction.label}
                  </a>
                ) : null}
                {primaryAction ? (
                  <a
                    href={primaryAction.href}
                    onClick={primaryAction.onClick}
                    className={buttonVariants()}
                  >
                    {primaryAction.label}
                  </a>
                ) : null}
                {search ? (
                  <Input
                    type="search"
                    aria-label={search.label}
                    placeholder={search.placeholder}
                    onChange={(event) =>
                      search.onValueChange?.(event.target.value)
                    }
                    className="w-full sm:w-56"
                  />
                ) : null}
              </div>
            ) : null}
          </div>

          {tabs && tabs.length > 0 ? (
            <div data-slot="page-header-tabs">
              <Tabs
                defaultValue={defaultTab ?? tabs[0]?.value}
                onValueChange={(value) => onTabChange?.(String(value))}
                className="gap-0"
              >
                <TabsList variant="line">
                  {tabs.map((tab) => (
                    <TabsTrigger key={tab.value} value={tab.value}>
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          ) : null}

          {meta ? (
            <div
              data-slot="page-header-meta"
              className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground"
            >
              {meta}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}

export { PageHeader }
export type {
  PageHeaderBreadcrumb,
  PageHeaderProps,
  PageHeaderSearch,
  PageHeaderTab,
}
