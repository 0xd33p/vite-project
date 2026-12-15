import preview from '../../../../../.storybook/preview'
import { expect } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Faq, type FaqItem } from './faq'

const faqItems: FaqItem[] = [
  {
    question: 'Can I use these blocks in existing projects?',
    answer:
      'Yes. Every block is a regular React component that accepts typed props, so you can drop it into any page that already uses the same design tokens.',
  },
  {
    question: 'How do I change spacing or colors?',
    answer:
      'Blocks use semantic Tailwind tokens from the theme. Change the token values or pass className to adjust a single instance without editing the component.',
  },
  {
    question: 'Do blocks fetch data or manage application state?',
    answer:
      'No. Blocks are presentational. Pages load data and pass content through props, which keeps blocks easy to test and reuse.',
  },
  {
    question: 'Are interactive states accessible?',
    answer:
      'Interactive controls come from the shared UI primitives, so keyboard navigation, focus rings, and ARIA attributes stay consistent.',
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/FAQ/FAQ',
  component: Faq,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    description:
      'Everything you need to know about building pages with shared sections.',
    items: faqItems,
    layout: 'stacked',
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', {
      name: /can i use these blocks/i,
    })
    const second = canvas.getByRole('button', {
      name: /how do i change spacing/i,
    })

    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(first)
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(
      canvas.getByText(/every block is a regular react component/i),
    ).toBeVisible()
    await userEvent.click(second)
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
  },
})

export const Split = meta.story({
  args: {
    layout: 'split',
    action: { label: 'Contact support', href: '#contact' },
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
  },
})

export const Grid = meta.story({
  args: {
    layout: 'grid',
  },
})

export const GridWithFooter = meta.story({
  args: {
    layout: 'grid',
  },
  render: (args) => (
    <Faq
      {...args}
      footer={
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border p-6 text-center">
          <p className="font-heading text-xl font-medium">Want to know more?</p>
          <p className="text-sm text-muted-foreground">
            Our team is here to help you get the answers you need.
          </p>
          <a
            href="#contact"
            className="text-sm font-medium underline underline-offset-4"
          >
            Get in touch
          </a>
        </div>
      }
    />
  ),
})

export const Multiple = meta.story({
  args: {
    multiple: true,
  },
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', {
      name: /can i use these blocks/i,
    })
    const second = canvas.getByRole('button', {
      name: /how do i change spacing/i,
    })

    await userEvent.click(first)
    await userEvent.click(second)
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(second).toHaveAttribute('aria-expanded', 'true')
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <Faq
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No questions yet</EmptyTitle>
            <EmptyDescription>
              Add questions and answers to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    title:
      'Answers to the questions teams ask before rolling out a shared component library',
    description:
      'Everything about migration, accessibility reviews, theming, and long-term maintenance in one place.',
    items: faqItems.map((item, index) =>
      index === 0
        ? {
            ...item,
            question:
              'Can we migrate existing marketing pages gradually without freezing design work for a full quarter?',
            answer:
              'Yes. Every block is a regular React component that accepts typed props, so teams can adopt sections page by page while keeping the current design tokens, routing, and content pipeline in place.',
          }
        : item,
    ),
  },
})
