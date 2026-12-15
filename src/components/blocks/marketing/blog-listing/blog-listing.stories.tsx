import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { BlogListing, type BlogPost } from './blog-listing'

const actionClick = fn()

const posts: BlogPost[] = [
  {
    title: '5 Ways AI Helps Teams Stay in Flow',
    excerpt: 'Discover simple ways to cut distractions and protect focus.',
    category: 'Productivity',
    date: '4 Sept 2025',
    readTime: '8 min read',
    author: { name: 'Sophie Tan' },
    href: '#post-flow',
  },
  {
    title: 'The End of Context Switching',
    excerpt: 'How AI keeps your focus where it matters most.',
    category: 'Workflow',
    date: '4 Sept 2025',
    readTime: '7 min read',
    author: { name: 'Hanna Lee' },
    href: '#post-context',
  },
  {
    title: 'Why Small Teams Win Big with AI',
    excerpt: 'Lean setups, smarter workflows, and faster launches.',
    category: 'Startups',
    date: '4 Sept 2025',
    readTime: '3 min read',
    author: { name: 'Alex Morgan' },
    href: '#post-teams',
  },
  {
    title: 'Making AI Work for Everyone',
    excerpt: 'Practical patterns for teams with different skill levels.',
    category: 'Accessibility',
    date: '4 Sept 2025',
    readTime: '9 min read',
    author: { name: 'Rachel Adams' },
    href: '#post-everyone',
  },
  {
    title: 'What AI Means for the Next Generation of Teams',
    excerpt: 'How roles and collaboration evolve as tools get smarter.',
    category: 'Project Management',
    date: '12 Oct 2025',
    readTime: '9 min read',
    author: { name: 'Thomas Blake' },
    href: '#post-next',
  },
  {
    title: 'Faster Delivery Without Burnout',
    excerpt: 'Build sustainable momentum with focused planning rhythms.',
    category: 'Productivity',
    date: '4 Sept 2025',
    readTime: '5 min read',
    author: { name: 'Grace Lee' },
    href: '#post-delivery',
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Blog Listings/Blog Listing',
  component: BlogListing,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Blog',
    title: 'Acme Inc. Insights',
    description:
      'Insights, tips, and stories to help you work smarter and finish faster.',
    posts: posts.slice(0, 3),
    columns: 'three',
    align: 'left',
  },
})

export const Default = meta.story({
  args: {
    action: { label: 'See all', href: '#blog' },
  },
  render: (args) => (
    <BlogListing
      {...args}
      action={
        args.action
          ? {
              ...args.action,
              onClick: (event) => {
                event.preventDefault()
                actionClick(event)
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'See all' })
    actionClick.mockClear()
    await expect(link).toHaveAttribute('href', '#blog')
    await expect(
      canvas.getByRole('link', { name: '5 Ways AI Helps Teams Stay in Flow' }),
    ).toHaveAttribute('href', '#post-flow')
    await userEvent.click(link)
    await expect(actionClick).toHaveBeenCalledOnce()
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
    action: { label: 'Load more', href: '#more' },
  },
})

export const TwoColumns = meta.story({
  args: {
    columns: 'two',
    posts: posts.slice(0, 4),
    action: { label: 'Load more', href: '#more' },
  },
})

export const WithoutAction = meta.story({
  args: {
    action: undefined,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    posts: [],
  },
  render: (args) => (
    <BlogListing
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No articles yet</EmptyTitle>
            <EmptyDescription>
              Publish your first story to populate this section.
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
      'Field notes on building calmer, more focused product teams at scale',
    description:
      'Long-form essays, research summaries, and practical guides collected from teams shipping together across time zones.',
    posts: posts
      .map((post, index) =>
        index === 0
          ? {
              ...post,
              title:
                'How distributed product teams keep complex launches aligned without adding another weekly status meeting',
              excerpt:
                'A detailed look at shared rituals, written decision records, and lightweight reviews that keep everyone moving in the same direction.',
            }
          : post,
      )
      .slice(0, 6),
  },
})
