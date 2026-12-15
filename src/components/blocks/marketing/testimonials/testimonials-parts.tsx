import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { initialsFromName } from '../../initials'
import type { TestimonialItem } from './testimonials-types'

function TestimonialAvatar({
  item,
  size = 'default',
  className,
}: {
  item: TestimonialItem
  size?: 'sm' | 'default' | 'lg'
  className?: string
}) {
  const { Avatar, AvatarFallback } = React.useContext(BlockUiContext)

  if (item.avatar) {
    return <>{item.avatar}</>
  }

  return (
    <Avatar size={size} aria-hidden="true" className={className}>
      <AvatarFallback className="text-sm font-medium text-foreground">
        {initialsFromName(item.name)}
      </AvatarFallback>
    </Avatar>
  )
}

function TestimonialRating({
  rating,
  className,
}: {
  rating?: React.ReactNode
  className?: string
}) {
  if (!rating) {
    return null
  }

  return (
    <div
      data-slot="testimonial-rating"
      className={cn('flex items-center gap-0.5', className)}
    >
      {rating}
    </div>
  )
}

function TestimonialQuoteMark({
  icon,
  position,
  className,
}: {
  icon?: React.ReactNode
  position: 'open' | 'close'
  className?: string
}) {
  if (!icon) {
    return null
  }

  return (
    <span
      aria-hidden="true"
      data-slot="testimonial-quote-mark"
      data-position={position}
      className={cn(
        'inline-flex shrink-0 text-muted-foreground [&_svg:not([class*="size-"])]:size-5',
        className,
      )}
    >
      {icon}
    </span>
  )
}

function testimonialMeta(item: TestimonialItem) {
  return [item.role, item.company].filter(Boolean).join(', ')
}

function TestimonialIdentity({
  item,
  showDate = false,
  size = 'default',
  className,
}: {
  item: TestimonialItem
  showDate?: boolean
  size?: 'sm' | 'default' | 'lg'
  className?: string
}) {
  const meta = testimonialMeta(item)

  return (
    <div
      data-slot="testimonial-identity"
      className={cn('flex items-center gap-3', className)}
    >
      <TestimonialAvatar item={item} size={size} />
      <div className="flex min-w-0 flex-col">
        <span className="text-sm font-medium">{item.name}</span>
        {meta ? (
          <span className="text-sm text-muted-foreground">{meta}</span>
        ) : null}
        {showDate && item.date ? (
          <span className="text-xs text-muted-foreground">{item.date}</span>
        ) : null}
      </div>
    </div>
  )
}

export {
  TestimonialAvatar,
  TestimonialIdentity,
  TestimonialQuoteMark,
  TestimonialRating,
}
