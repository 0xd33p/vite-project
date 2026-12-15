import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { FeaturedBlogListing } from './featured-blog-listing'
import type { BlogPost } from '../blog-listing/blog-listing'

const actionClick = fn()

const featured: BlogPost = {
  title: 'The New Rules of Productivity',
  excerpt: 'How AI is reshaping the way teams get things done together.',
  category: 'Productivity',
  date: '4 Sept 2025',
  readTime: '8 min read',
  author: { name: 'Alex Morgan' },
  href: '#featured-post',
}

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
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Blog Listings/Featured Blog Listing',
  component: FeaturedBlogListing,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Blog',
    title: 'Acme Inc. Insights',
    description:
      'Insights, tips, and stories to help you work smarter and finish faster.',
    featured,
    posts,
    align: 'center',
  },
})

export const Default = meta.story({
  args: {
    action: { label: 'Load more', href: '#more' },
  },
  render: (args) => (
    <FeaturedBlogListing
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
    const action = canvas.getByRole('link', { name: 'Load more' })
    actionClick.mockClear()
    await expect(
      canvas.getByRole('link', { name: 'The New Rules of Productivity' }),
    ).toHaveAttribute('href', '#featured-post')
    await expect(
      canvas.getByRole('link', { name: '5 Ways AI Helps Teams Stay in Flow' }),
    ).toHaveAttribute('href', '#post-flow')
    await userEvent.click(action)
    await expect(actionClick).toHaveBeenCalledOnce()
  },
})

export const LeftAligned = meta.story({
  args: {
    align: 'left',
    action: { label: 'See all articles', href: '#blog' },
  },
})

export const WithoutAction = meta.story({
  args: {
    action: undefined,
  },
})

export const WithoutPosts = meta.story({
  args: {
    posts: [],
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    featured: undefined,
    posts: [],
  },
  render: (args) => (
    <FeaturedBlogListing
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No featured stories yet</EmptyTitle>
            <EmptyDescription>
              Choose a featured article and publish posts to fill this layout.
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
      'Research, interviews, and practical guides for teams building together',
    featured: {
      ...featured,
      title:
        'How distributed product teams keep complex launches aligned without adding another weekly status meeting',
      excerpt:
        'A detailed look at shared rituals, written decision records, and lightweight reviews that keep everyone moving in the same direction.',
    },
    posts: posts.map((post, index) =>
      index === 1
        ? {
            ...post,
            title:
              'The surprising cost of context switching when every tool wants a separate notification',
          }
        : post,
    ),
  },
})
