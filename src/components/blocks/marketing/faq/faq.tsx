import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type FaqItem = {
  question: string
  answer: React.ReactNode
}

type FaqProps = Omit<React.ComponentProps<'section'>, 'title' | 'children'> & {
  eyebrow?: string
  title: string
  description?: string
  items: FaqItem[]
  layout?: 'stacked' | 'split' | 'grid'
  align?: 'left' | 'center'
  multiple?: boolean
  action?: BlockAction
  footer?: React.ReactNode
  emptyState?: React.ReactNode
}

function Faq({
  className,
  eyebrow,
  title,
  description,
  items,
  layout = 'stacked',
  align = 'left',
  multiple = false,
  action,
  footer,
  emptyState,
  ...props
}: FaqProps) {
  const {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
    Badge,
    Card,
    CardContent,
    buttonVariants,
  } = React.useContext(BlockUiContext)
  const split = layout === 'split'
  const grid = layout === 'grid'
  const centered = align === 'center' && !split

  const header = (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        centered && 'mx-auto items-center text-center',
        split && 'lg:sticky lg:top-8 lg:self-start',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
      {action ? (
        <a
          href={action.href}
          onClick={action.onClick}
          className={buttonVariants({
            variant: 'outline',
            className: 'mt-2 w-fit',
          })}
        >
          {action.label}
        </a>
      ) : null}
    </div>
  )

  const footerContent = footer ? (
    <div data-slot="faq-footer">{footer}</div>
  ) : null

  if (grid) {
    return (
      <Section
        data-slot="faq"
        data-layout={layout}
        data-align={align}
        className={className}
        {...props}
      >
        <Container>
          <div className="flex flex-col gap-10">
            {header}
            {items.length === 0 ? (
              emptyState
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, index) => (
                  <Card
                    key={`${item.question}-${index}`}
                    size="sm"
                    data-slot="faq-card"
                    className="h-full"
                  >
                    <CardContent className="flex h-full flex-col gap-2">
                      <h3 className="font-heading text-base font-medium">
                        {item.question}
                      </h3>
                      <div className="text-sm text-muted-foreground">
                        {item.answer}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            {footerContent}
          </div>
        </Container>
      </Section>
    )
  }

  return (
    <Section
      data-slot="faq"
      data-layout={layout}
      data-align={align}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10">
          <div
            className={cn(
              'flex flex-col gap-8',
              split &&
                'lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12',
            )}
          >
            {header}
            {items.length === 0 ? (
              emptyState
            ) : (
              <Accordion
                multiple={multiple}
                className="w-full"
                data-slot="faq-accordion"
              >
                {items.map((item, index) => (
                  <AccordionItem
                    key={`${item.question}-${index}`}
                    value={`faq-${index}`}
                  >
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
          {footerContent}
        </div>
      </Container>
    </Section>
  )
}

export { Faq }
export type { FaqItem, FaqProps }
