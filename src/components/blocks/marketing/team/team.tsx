import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import { MemberAvatar, MemberMedia } from './team-member'

type TeamMember = {
  name: string
  role?: string
  avatar?: React.ReactNode
  media?: React.ReactNode
  socials?: React.ReactNode
}

type TeamGroup = {
  title: string
  members: TeamMember[]
}

const teamColumnsVariants = cva('grid gap-6', {
  variants: {
    columns: {
      three: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      four: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    },
  },
  defaultVariants: {
    columns: 'four',
  },
})

type TeamProps = Omit<React.ComponentProps<'section'>, 'title' | 'children'> &
  VariantProps<typeof teamColumnsVariants> & {
    eyebrow?: string
    title: string
    description?: string
    members: TeamMember[]
    groups?: TeamGroup[]
    action?: BlockAction
    layout?: 'grid' | 'split' | 'gallery' | 'portraits' | 'directory'
    emptyState?: React.ReactNode
  }

function Team({
  className,
  eyebrow,
  title,
  description,
  members,
  groups = [],
  action,
  layout = 'grid',
  columns,
  emptyState,
  ...props
}: TeamProps) {
  const { Badge, Card, buttonVariants } = React.useContext(BlockUiContext)
  const split = layout === 'split'
  const isEmpty =
    layout === 'directory'
      ? groups.length === 0 ||
        groups.every((group) => group.members.length === 0)
      : members.length === 0

  const header = (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        split ? 'items-start text-left' : 'mx-auto items-center text-center',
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
            size: 'sm',
            variant: 'outline',
            className: 'mt-2 w-fit',
          })}
        >
          {action.label}
        </a>
      ) : null}
    </div>
  )

  const avatarGrid = (
    <div className={cn(teamColumnsVariants({ columns }))}>
      {members.map((member, index) => (
        <div
          key={`${member.name}-${index}`}
          data-slot="team-member"
          className="flex flex-col items-center gap-2 text-center"
        >
          <MemberAvatar member={member} className="size-16" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">{member.name}</span>
            {member.role ? (
              <span className="text-sm text-muted-foreground">
                {member.role}
              </span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )

  const galleryGrid = (
    <div className={cn(teamColumnsVariants({ columns }))}>
      {members.map((member, index) => (
        <figure
          key={`${member.name}-${index}`}
          data-slot="team-gallery-item"
          className="aspect-square overflow-hidden rounded-xl bg-muted [&_img]:size-full [&_img]:object-cover"
        >
          <MemberMedia member={member} />
          <figcaption className="sr-only">
            {[member.name, member.role].filter(Boolean).join(', ')}
          </figcaption>
        </figure>
      ))}
    </div>
  )

  const portraitGrid = (
    <div className={cn(teamColumnsVariants({ columns }))}>
      {members.map((member, index) => (
        <Card
          key={`${member.name}-${index}`}
          size="sm"
          data-slot="team-portrait"
          className="gap-0 overflow-hidden p-0"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover">
            <MemberMedia member={member} />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-card via-card/80 to-transparent p-4 pt-16">
              <h3 className="font-heading text-base font-medium text-foreground">
                {member.name}
              </h3>
              {member.role ? (
                <p className="text-sm text-muted-foreground">{member.role}</p>
              ) : null}
              {member.socials ? (
                <div className="mt-1 flex items-center gap-2">
                  {member.socials}
                </div>
              ) : null}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )

  const directoryList = (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <div
          key={group.title}
          data-slot="team-group"
          className="grid gap-4 border-b border-border pb-6 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)]"
        >
          <h3 className="font-heading text-sm font-medium">{group.title}</h3>
          <ul className="flex flex-col">
            {group.members.map((member, index) => (
              <li
                key={`${member.name}-${index}`}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border/60 py-3 first:pt-0 last:border-b-0 last:pb-0"
              >
                <span className="text-sm font-medium">{member.name}</span>
                {member.role ? (
                  <span className="text-sm text-muted-foreground">
                    {member.role}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )

  return (
    <Section
      data-slot="team"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        {split ? (
          <div className="grid gap-10 rounded-2xl bg-muted/40 p-6 md:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center">
            {header}
            {isEmpty ? emptyState : avatarGrid}
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {header}
            {isEmpty
              ? emptyState
              : layout === 'gallery'
                ? galleryGrid
                : layout === 'portraits'
                  ? portraitGrid
                  : layout === 'directory'
                    ? directoryList
                    : avatarGrid}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Team, teamColumnsVariants }
export type { TeamGroup, TeamMember, TeamProps }
