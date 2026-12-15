import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import { BlogPostCard, type BlogPost } from './blog-card'

const blogGridVariants = cva('grid gap-6', {
  variants: {
    columns: {
      two: 'sm:grid-cols-2',
      three: 'sm:grid-cols-2 lg:grid-cols-3',
    },
  },
  defaultVariants: {
    columns: 'three',
  },
})

type BlogListingProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof blogGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    action?: BlockAction
    posts: BlogPost[]
    align?: 'left' | 'center'
    emptyState?: React.ReactNode
  }

function BlogListing({
  className,
  eyebrow,
  title,
  description,
  action,
  posts,
  columns,
  align = 'left',
  emptyState,
  ...props
}: BlogListingProps) {
  const { Badge, buttonVariants } = React.useContext(BlockUiContext)
  const centered = align === 'center'

  const header = (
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
  )

  const actionLink = action ? (
    <a
      href={action.href}
      onClick={action.onClick}
      className={buttonVariants({
        variant: 'outline',
        size: 'sm',
        className: centered ? 'w-fit' : 'w-fit shrink-0',
      })}
    >
      {action.label}
    </a>
  ) : null

  return (
    <Section
      data-slot="blog-listing"
      data-align={align}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
          {centered ? (
            header
          ) : (
            <div className="flex flex-wrap items-end justify-between gap-4">
              {header}
              {actionLink}
            </div>
          )}
          {posts.length === 0 ? (
            emptyState
          ) : (
            <div className={cn(blogGridVariants({ columns }))}>
              {posts.map((post, index) => (
                <BlogPostCard key={`${post.title}-${index}`} post={post} />
              ))}
            </div>
          )}
          {centered ? (
            <div className="flex justify-center">{actionLink}</div>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}

export { BlogListing, blogGridVariants }
export type { BlogListingProps }
export type { BlogPost, BlogPostAuthor } from './blog-card'
