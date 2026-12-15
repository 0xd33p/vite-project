import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { initialsFromName } from '../../initials'

type BlogPostAuthor = {
  name: string
  role?: string
  avatar?: React.ReactNode
}

type BlogPost = {
  title: string
  excerpt?: string
  category?: string
  date?: string
  readTime?: string
  author?: BlogPostAuthor
  href?: string
  media?: React.ReactNode
}

function BlogPostCard({
  post,
  className,
}: {
  post: BlogPost
  className?: string
}) {
  const { Avatar, AvatarFallback, Badge, Card } =
    React.useContext(BlockUiContext)

  return (
    <Card
      size="sm"
      data-slot="blog-card"
      className={cn('h-full gap-0 overflow-hidden p-0', className)}
    >
      <div
        data-slot="blog-card-media"
        className="aspect-video w-full overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover"
      >
        {post.media}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          {post.category ? (
            <Badge variant="secondary">{post.category}</Badge>
          ) : (
            <span />
          )}
          {post.readTime ? <span>{post.readTime}</span> : null}
        </div>
        <h3 className="font-heading text-base font-medium tracking-tight text-balance">
          {post.href ? (
            <a href={post.href} className="hover:underline">
              {post.title}
            </a>
          ) : (
            post.title
          )}
        </h3>
        {post.excerpt ? (
          <p className="text-sm text-muted-foreground">{post.excerpt}</p>
        ) : null}
        {post.author || post.date ? (
          <div className="mt-auto flex items-center gap-3 pt-2">
            {post.author
              ? (post.author.avatar ?? (
                  <Avatar size="sm" aria-hidden="true">
                    <AvatarFallback className="font-medium text-foreground">
                      {initialsFromName(post.author.name)}
                    </AvatarFallback>
                  </Avatar>
                ))
              : null}
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
              {post.author ? (
                <span className="font-medium">{post.author.name}</span>
              ) : null}
              {post.date ? (
                <span className="text-muted-foreground">{post.date}</span>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </Card>
  )
}

export { BlogPostCard }
export type { BlogPost, BlogPostAuthor }
