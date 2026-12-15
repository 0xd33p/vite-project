import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

type LogoItem = {
  name: string
  href?: string
  icon?: React.ReactNode
}

const logoGridVariants = cva('grid items-center gap-6', {
  variants: {
    columns: {
      three: 'grid-cols-2 sm:grid-cols-3',
      four: 'grid-cols-2 sm:grid-cols-4',
      five: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
    },
  },
  defaultVariants: {
    columns: 'five',
  },
})

type LogoCloudProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof logoGridVariants> & {
    eyebrow?: string
    title?: string
    description?: string
    logos: LogoItem[]
    layout?: 'stacked' | 'inline'
    media?: React.ReactNode
    variant?: 'default' | 'muted'
    emptyState?: React.ReactNode
  }

function LogoCloud({
  className,
  eyebrow,
  title,
  description,
  logos,
  layout = 'stacked',
  media,
  columns,
  variant = 'default',
  emptyState,
  ...props
}: LogoCloudProps) {
  const { Badge } = React.useContext(BlockUiContext)
  const inline = layout === 'inline'
  const hasHeader = Boolean(eyebrow || title || description)

  const header = hasHeader ? (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        inline ? 'items-start text-left' : 'mx-auto items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      {title ? (
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  ) : null

  const logoGrid =
    logos.length === 0 ? (
      emptyState
    ) : (
      <div data-slot="logo-grid" className={cn(logoGridVariants({ columns }))}>
        {logos.map((logo, index) => {
          const content = (
            <span className="flex items-center justify-center gap-2 text-base font-semibold text-muted-foreground transition-colors hover:text-foreground">
              {logo.icon ? (
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center [&_svg:not([class*='size-'])]:size-5"
                >
                  {logo.icon}
                </span>
              ) : null}
              {logo.name}
            </span>
          )

          return (
            <div
              key={`${logo.name}-${index}`}
              data-slot="logo-item"
              className="flex min-h-12 items-center justify-center rounded-xl border border-dashed border-border/70 px-4 py-3"
            >
              {logo.href ? (
                <a href={logo.href} className="rounded-sm">
                  {content}
                </a>
              ) : (
                content
              )}
            </div>
          )
        })}
      </div>
    )

  return (
    <Section
      data-slot="logo-cloud"
      data-layout={layout}
      data-variant={variant}
      className={cn(variant === 'muted' && 'bg-muted/40', className)}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
          {inline ? (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
              {header}
              {logoGrid}
            </div>
          ) : (
            <>
              {header}
              {logoGrid}
            </>
          )}
          {media ? (
            <div
              data-slot="logo-cloud-media"
              className="w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover"
            >
              {media}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}

export { LogoCloud, logoGridVariants }
export type { LogoCloudProps, LogoItem }
