import preview from '../../../../../.storybook/preview'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Testimonials, type TestimonialItem } from './testimonials'

const testimonials: TestimonialItem[] = [
  {
    quote:
      'We replaced three separate page builders with one shared library. New landing pages now ship in an afternoon instead of a sprint.',
    name: 'Maya Chen',
    role: 'Head of Design',
    company: 'Northstar',
  },
  {
    quote:
      'The primitives are accessible out of the box, so our team spends review time on product decisions rather than ARIA attributes.',
    name: 'Jonas Weber',
    role: 'Staff Engineer',
    company: 'Fieldwork',
  },
  {
    quote:
      'Dark mode and theme tokens worked on every block without a single visual regression.',
    name: 'Priya Nair',
    role: 'Frontend Lead',
    company: 'Atlas Labs',
  },
  {
    quote:
      'Having stories for every state made onboarding new designers and engineers much faster.',
    name: 'Lucas Martin',
    role: 'Product Manager',
    company: 'Orbit',
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Testimonials/Testimonials',
  component: Testimonials,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Customers',
    title: 'Teams ship faster with a shared foundation',
    description:
      'Hear from product teams who use reusable sections to keep every page consistent.',
    items: testimonials.slice(0, 3),
    columns: 'three',
    variant: 'cards',
    align: 'left',
  },
})

export const Default = meta.story()

export const Featured = meta.story({
  args: {
    variant: 'featured',
    items: testimonials,
  },
})

export const TwoColumns = meta.story({
  args: {
    columns: 'two',
    items: testimonials.slice(0, 2),
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <Testimonials
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No testimonials yet</EmptyTitle>
            <EmptyDescription>
              Add customer quotes to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
