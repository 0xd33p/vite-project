import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { ProductQuestions, ProductSection } from './types'

function ProductSections({ sections }: { sections?: ProductSection[] }) {
  const { Accordion, AccordionContent, AccordionItem, AccordionTrigger } =
    React.useContext(BlockUiContext)

  if (!sections || sections.length === 0) {
    return null
  }

  return (
    <Accordion data-slot="product-sections">
      {sections.map((section) => (
        <AccordionItem key={section.id} value={section.id}>
          <AccordionTrigger>{section.title}</AccordionTrigger>
          <AccordionContent>{section.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

function ProductQuestionsList({ questions }: { questions?: ProductQuestions }) {
  const { Accordion, AccordionContent, AccordionItem, AccordionTrigger } =
    React.useContext(BlockUiContext)

  if (!questions || questions.items.length === 0) {
    return null
  }

  const columns = [
    questions.items.filter((_, index) => index % 2 === 0),
    questions.items.filter((_, index) => index % 2 === 1),
  ].filter((items) => items.length > 0)

  return (
    <div data-slot="product-questions" className="flex flex-col gap-5">
      <h3 className="font-heading text-2xl font-semibold tracking-tight">
        {questions.title}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {columns.map((items, columnIndex) => (
          <Accordion key={columnIndex}>
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ))}
      </div>
    </div>
  )
}

export { ProductQuestionsList, ProductSections }
