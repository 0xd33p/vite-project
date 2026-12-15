import * as React from 'react'
import { cn } from 'cn'
import { Container } from '@/components/layout/container'
import type { BlockAction } from '../../types'

type FooterColumn = {
  title: string
  links: BlockAction[]
}

type FooterProps = Omit<React.ComponentProps<'footer'>, 'title'> & {
  brand: React.ReactNode
  description?: string
  columns: FooterColumn[]
  socials?: React.ReactNode
  legal?: React.ReactNode
  newsletter?: React.ReactNode
  variant?: 'default' | 'muted'
  layout?: 'split' | 'columns'
}

function Footer({
  className,
  brand,
  description,
  columns,
  socials,
  legal,
  newsletter,
  variant = 'default',
  layout = 'split',
  ...props
}: FooterProps) {
  const columnsLayout = layout === 'columns'
  const columnGrid =
    columns.length > 0 ? (
      <div
        className={cn(
          'grid gap-8',
          columnsLayout
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
            : 'grid-cols-2 sm:grid-cols-3',
        )}
      >
        {columns.map((column) => (
          <nav
            key={column.title}
            aria-label={column.title}
            data-slot="footer-column"
            className="flex flex-col gap-3"
          >
            <p className="text-sm font-medium">{column.title}</p>
            <ul className="flex flex-col gap-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={link.onClick}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    ) : null

  return (
    <footer
      data-slot="footer"
      data-variant={variant}
      data-layout={layout}
      className={cn(
        'border-t border-border',
        variant === 'muted' && 'bg-muted/40',
        className,
      )}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10 py-12 md:py-16">
          {newsletter ? (
            <div
              data-slot="footer-newsletter"
              className="border-b border-border pb-8"
            >
              {newsletter}
            </div>
          ) : null}

          {columnsLayout ? (
            <>
              {columnGrid}
              <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2">
                  <div data-slot="footer-brand" className="flex items-center">
                    {brand}
                  </div>
                  {description ? (
                    <p className="max-w-sm text-sm text-muted-foreground">
                      {description}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  {socials ? (
                    <div className="flex items-center gap-2">{socials}</div>
                  ) : null}
                  {legal ? (
                    <div
                      data-slot="footer-legal"
                      className="text-sm text-muted-foreground"
                    >
                      {legal}
                    </div>
                  ) : null}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)]">
                <div className="flex max-w-sm flex-col gap-3">
                  <div data-slot="footer-brand" className="flex items-center">
                    {brand}
                  </div>
                  {description ? (
                    <p className="text-sm text-muted-foreground">
                      {description}
                    </p>
                  ) : null}
                  {socials ? (
                    <div className="mt-1 flex items-center gap-2">
                      {socials}
                    </div>
                  ) : null}
                </div>
                {columnGrid}
              </div>

              {legal ? (
                <div
                  data-slot="footer-legal"
                  className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground"
                >
                  {legal}
                </div>
              ) : null}
            </>
          )}
        </div>
      </Container>
    </footer>
  )
}

export { Footer }
export type { FooterColumn, FooterProps }
