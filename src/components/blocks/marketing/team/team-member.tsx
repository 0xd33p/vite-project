import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { initialsFromName } from '../../initials'
import type { TeamMember } from './team'

function MemberAvatar({
  member,
  className,
}: {
  member: TeamMember
  className?: string
}) {
  const { Avatar, AvatarFallback } = React.useContext(BlockUiContext)
  if (member.avatar) return <>{member.avatar}</>
  return (
    <Avatar className={className} aria-hidden="true">
      <AvatarFallback className="text-foreground">
        {initialsFromName(member.name)}
      </AvatarFallback>
    </Avatar>
  )
}

function MemberMedia({ member }: { member: TeamMember }) {
  if (member.media) return <>{member.media}</>
  return (
    <div className="flex size-full items-center justify-center bg-muted font-heading text-2xl text-muted-foreground">
      {initialsFromName(member.name)}
    </div>
  )
}

export { MemberAvatar, MemberMedia }
