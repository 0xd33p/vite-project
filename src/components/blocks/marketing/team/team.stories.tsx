import { HugeiconsIcon } from '@hugeicons/react'
import { UserIcon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Team, type TeamGroup, type TeamMember } from './team'

const actionClick = fn()

const members: TeamMember[] = [
  { name: 'Sophie Tan', role: 'Founder & CEO' },
  { name: 'Liam Johnson', role: 'Chief Technology Officer' },
  { name: 'Ava Smith', role: 'Head of Marketing' },
  { name: 'Noah Brown', role: 'Product Manager' },
  { name: 'Emma Wilson', role: 'Lead Designer' },
  { name: 'Oliver Lee', role: 'Data Analyst' },
  { name: 'Mia Davis', role: 'Customer Success Manager' },
  { name: 'Lucas Rodriguez', role: 'Software Engineer' },
]

const portraitMedia = (
  <div className="flex size-full items-center justify-center bg-muted text-muted-foreground">
    <HugeiconsIcon icon={UserIcon} strokeWidth={1.5} className="size-10" />
  </div>
)

const portraitMembers: TeamMember[] = members.slice(0, 3).map((member) => ({
  ...member,
  media: portraitMedia,
  socials: (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <a href="#linkedin" className="hover:text-foreground">
        LinkedIn
      </a>
      <a href="#x" className="hover:text-foreground">
        X
      </a>
    </div>
  ),
}))

const groups: TeamGroup[] = [
  {
    title: 'Leadership',
    members: [
      { name: 'Alice Johnson', role: 'Founder & CEO' },
      { name: 'Bob Smith', role: 'People & Culture' },
      { name: 'Charlie Brown', role: 'Chief Financial Officer' },
    ],
  },
  {
    title: 'Design',
    members: [
      { name: 'Diana Prince', role: 'Creative Director' },
      { name: 'Ethan Hunt', role: 'Senior Product Designer' },
    ],
  },
  {
    title: 'Strategy',
    members: [
      { name: 'Fiona Gallagher', role: 'Staff Strategist' },
      { name: 'George Clooney', role: 'Strategist' },
    ],
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Team/Team',
  component: Team,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Our Team',
    title: 'Meet the Team',
    description:
      'The people behind Acme AI are builders, designers, and problem-solvers dedicated to helping you work smarter every day.',
    members,
    layout: 'grid',
    columns: 'four',
  },
})

export const Default = meta.story()

export const SplitWithAction = meta.story({
  args: {
    layout: 'split',
    columns: 'three',
    action: { label: 'Get in touch', href: '#contact' },
  },
  render: (args) => (
    <Team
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
    const link = canvas.getByRole('link', { name: 'Get in touch' })
    actionClick.mockClear()
    await expect(link).toHaveAttribute('href', '#contact')
    await userEvent.click(link)
    await expect(actionClick).toHaveBeenCalledOnce()
  },
})

export const Gallery = meta.story({
  args: {
    layout: 'gallery',
    members: members.map((member) => ({ ...member, media: portraitMedia })),
  },
})

export const Portraits = meta.story({
  args: {
    layout: 'portraits',
    columns: 'three',
    members: portraitMembers,
  },
})

export const Directory = meta.story({
  args: {
    layout: 'directory',
    members: [],
    groups,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    members: [],
  },
  render: (args) => (
    <Team
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No team members yet</EmptyTitle>
            <EmptyDescription>
              Add people and their roles to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    title: 'Meet the people building calmer tools for modern teams',
    description:
      'A distributed group of designers, researchers, engineers, and customer advocates working across product, platform, and community.',
    members: members.map((member, index) =>
      index === 0
        ? {
            ...member,
            name: 'Alexandra Montgomery-Chen',
            role: 'VP of Product Design and Research',
          }
        : member,
    ),
  },
})
