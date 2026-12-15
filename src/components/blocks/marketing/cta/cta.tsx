import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type CtaProps = Omit<React.ComponentProps<'section'>, 'title'> & {
  eyebrow?: string
  title: string
  description?: string
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  variant?: 'default' | 'accent'
}

function Cta({
  className,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = 'default',
  ...props
}: CtaProps) {
  const { Badge, buttonVariants, Card, CardContent, CardFooter } =
    React.useContext(BlockUiContext)
  const hasActions = Boolean(primaryAction || secondaryAction)

  return (
    <Section
      data-slot="cta"
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        <Card
          data-slot="cta-card"
          className={cn('items-center', variant === 'accent' && 'bg-muted/50')}
        >
          <CardContent className="flex flex-col items-center gap-4 text-center">
            {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
            <h2 className="font-heading max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="max-w-xl text-muted-foreground">{description}</p>
            ) : null}
          </CardContent>
          {hasActions ? (
            <CardFooter className="justify-center gap-3">
              {primaryAction ? (
                <a
                  href={primaryAction.href}
                  onClick={primaryAction.onClick}
                  className={buttonVariants({ size: 'lg' })}
                >
                  {primaryAction.label}
                </a>
              ) : null}
              {secondaryAction ? (
                <a
                  href={secondaryAction.href}
                  onClick={secondaryAction.onClick}
                  className={buttonVariants({ size: 'lg', variant: 'outline' })}
                >
                  {secondaryAction.label}
                </a>
              ) : null}
            </CardFooter>
          ) : null}
        </Card>
      </Container>
    </Section>
  )
}

export { Cta }
export type { CtaProps }
