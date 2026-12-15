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
  } = React.useContext(BlockUiContext)
  const hasActions = Boolean(primaryAction || secondaryAction)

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

          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex max-w-2xl flex-col gap-2">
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

            {hasActions ? (
              <div className="flex flex-wrap items-center gap-2">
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
              </div>
            ) : null}
          </div>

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
export type { PageHeaderBreadcrumb, PageHeaderProps }
