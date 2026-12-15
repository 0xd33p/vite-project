import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import { initialsFromName } from '../../initials'
import { blogGridVariants } from '../blog-listing/blog-listing'
import { BlogPostCard, type BlogPost } from '../blog-listing/blog-card'

type FeaturedBlogListingProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  featured?: BlogPost
  posts: BlogPost[]
  action?: BlockAction
  columns?: 'two' | 'three'
  align?: 'left' | 'center'
  emptyState?: React.ReactNode
}

function FeaturedBlogListing({
  className,
  eyebrow,
  title,
  description,
  featured,
  posts,
  action,
  columns = 'three',
  align = 'center',
  emptyState,
  ...props
}: FeaturedBlogListingProps) {
  const { Avatar, AvatarFallback, Badge, buttonVariants, Card } =
    React.useContext(BlockUiContext)
  const centered = align === 'center'
  const isEmpty = !featured && posts.length === 0

  return (
    <Section
      data-slot="featured-blog-listing"
      data-align={align}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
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

          {isEmpty ? (
            emptyState
          ) : (
            <>
              {featured ? (
                <Card
                  size="sm"
                  data-slot="featured-blog-card"
                  className="gap-0 overflow-hidden p-0"
                >
                  <article className="relative aspect-[4/3] w-full overflow-hidden bg-muted sm:aspect-[16/9] lg:aspect-[21/9]">
                    {featured.media ? (
                      <div className="absolute inset-0 [&_img]:size-full [&_img]:object-cover">
                        {featured.media}
                      </div>
                    ) : null}
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-card via-card/90 to-transparent p-5 pt-20 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        {featured.category ? (
                          <Badge variant="secondary">{featured.category}</Badge>
                        ) : null}
                        {featured.readTime ? (
                          <span>{featured.readTime}</span>
                        ) : null}
                      </div>
                      <h3 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                        {featured.href ? (
                          <a href={featured.href} className="hover:underline">
                            {featured.title}
                          </a>
                        ) : (
                          featured.title
                        )}
                      </h3>
                      {featured.excerpt ? (
                        <p className="max-w-2xl text-sm text-muted-foreground">
                          {featured.excerpt}
                        </p>
                      ) : null}
                      {featured.author || featured.date ? (
                        <div className="flex items-center gap-3 pt-1">
                          {featured.author
                            ? (featured.author.avatar ?? (
                                <Avatar size="sm" aria-hidden="true">
                                  <AvatarFallback className="font-medium text-foreground">
                                    {initialsFromName(featured.author.name)}
                                  </AvatarFallback>
                                </Avatar>
                              ))
                            : null}
                          <div className="flex flex-wrap items-center gap-x-2 text-xs">
                            {featured.author ? (
                              <span className="font-medium">
                                {featured.author.name}
                              </span>
                            ) : null}
                            {featured.date ? (
                              <span className="text-muted-foreground">
                                {featured.date}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Card>
              ) : null}

              {posts.length > 0 ? (
                <div className={cn(blogGridVariants({ columns }))}>
                  {posts.map((post, index) => (
                    <BlogPostCard key={`${post.title}-${index}`} post={post} />
                  ))}
                </div>
              ) : null}
            </>
          )}

          {action ? (
            <div className={cn('flex', centered ? 'justify-center' : '')}>
              <a
                href={action.href}
                onClick={action.onClick}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {action.label}
              </a>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}

export { FeaturedBlogListing }
export type { FeaturedBlogListingProps }
