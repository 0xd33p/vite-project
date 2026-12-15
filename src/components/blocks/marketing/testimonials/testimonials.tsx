import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { initialsFromName } from '../../initials'

type TestimonialItem = {
  quote: string
  name: string
  role?: string
  company?: string
  avatar?: React.ReactNode
}

const testimonialGridVariants = cva('grid gap-6', {
  variants: {
    columns: {
      two: 'md:grid-cols-2',
      three: 'md:grid-cols-2 lg:grid-cols-3',
    },
  },
  defaultVariants: {
    columns: 'three',
  },
})

type TestimonialsProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof testimonialGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    items: TestimonialItem[]
    variant?: 'cards' | 'featured'
    align?: 'left' | 'center'
    emptyState?: React.ReactNode
  }

function Testimonials({
  className,
  eyebrow,
  title,
  description,
  items,
  columns,
  variant = 'cards',
  align = 'left',
  emptyState,
  ...props
}: TestimonialsProps) {
  const { Avatar, AvatarFallback, Badge, Card, CardContent, CardDescription } =
    React.useContext(BlockUiContext)
  const centered = align === 'center'
  const featured = variant === 'featured'

  return (
    <Section
      data-slot="testimonials"
      data-variant={variant}
      data-align={align}
      className={cn('bg-muted/30', className)}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10">
          <div
            className={cn(
              'flex max-w-2xl flex-col gap-3',
              centered && 'mx-auto items-center text-center',
            )}
          >
            {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground sm:text-lg">{description}</p>
            ) : null}
          </div>

          {items.length === 0 ? (
            emptyState
          ) : (
            <div className={cn(testimonialGridVariants({ columns }))}>
              {items.map((item, index) => {
                const isFeatured = featured && index === 0
                return (
                  <Card
                    key={`${item.name}-${index}`}
                    data-slot="testimonial-card"
                    className={cn(
                      'h-full',
                      isFeatured && 'md:col-span-2 lg:col-span-2',
                    )}
                  >
                    <CardContent className="flex h-full flex-col gap-5">
                      <blockquote
                        className={cn(
                          'flex-1 text-pretty text-muted-foreground',
                          isFeatured
                            ? 'font-heading text-xl leading-snug font-medium text-foreground sm:text-2xl'
                            : 'text-sm leading-relaxed',
                        )}
                      >
                        {item.quote}
                      </blockquote>
                      <div className="flex items-center gap-3">
                        {item.avatar ?? (
                          <Avatar size="lg" aria-hidden="true">
                            <AvatarFallback className="text-sm font-medium text-foreground">
                              {initialsFromName(item.name)}
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            {item.name}
                          </span>
                          {item.role || item.company ? (
                            <CardDescription>
                              {[item.role, item.company]
                                .filter(Boolean)
                                .join(', ')}
                            </CardDescription>
                          ) : null}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { Testimonials, testimonialGridVariants }
export type { TestimonialItem, TestimonialsProps }
