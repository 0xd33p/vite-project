import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Hero } from './hero'

const primaryClick = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/Heroes/Hero',
  component: Hero,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'New release',
    title: 'Ship interfaces your team can reuse',
    description:
      'Compose marketing pages from shared primitives and tested sections instead of rebuilding every layout.',
    align: 'left',
    variant: 'default',
  },
})

function HeroPreview() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Workspace</Badge>
          <span className="text-xs text-muted-foreground">Q4 overview</span>
        </div>
        <CardTitle>Reusable blocks</CardTitle>
        <CardDescription>
          Compose sections from shared primitives.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="rounded-xl border p-3">
          <div className="h-2 w-24 rounded-full bg-muted-foreground/30" />
          <div className="mt-2 h-2 w-40 rounded-full bg-muted" />
        </div>
        <div className="rounded-xl border p-3">
          <div className="h-2 w-20 rounded-full bg-muted-foreground/30" />
          <div className="mt-2 h-2 w-32 rounded-full bg-muted" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-20 rounded-xl bg-muted" />
          <div className="h-20 rounded-xl bg-muted/60" />
        </div>
      </CardContent>
    </Card>
  )
}

export const Default = meta.story({
  args: {
    primaryAction: { label: 'Start free trial', href: '#pricing' },
    secondaryAction: { label: 'Read the docs', href: '#docs' },
  },
  render: (args) => (
    <Hero
      {...args}
      primaryAction={
        args.primaryAction
          ? {
              ...args.primaryAction,
              onClick: (event) => {
                event.preventDefault()
                primaryClick(event)
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const primary = canvas.getByRole('link', { name: 'Start free trial' })
    const secondary = canvas.getByRole('link', { name: 'Read the docs' })

    primaryClick.mockClear()
    await expect(primary).toHaveAttribute('href', '#pricing')
    await expect(secondary).toHaveAttribute('href', '#docs')
    await userEvent.click(primary)
    await expect(primaryClick).toHaveBeenCalledOnce()
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
    primaryAction: { label: 'Start free trial', href: '#pricing' },
    secondaryAction: { label: 'Read the docs', href: '#docs' },
  },
})

export const WithMedia = meta.story({
  args: {
    primaryAction: { label: 'Start free trial', href: '#pricing' },
    secondaryAction: { label: 'Read the docs', href: '#docs' },
  },
  render: (args) => <Hero {...args} media={<HeroPreview />} />,
})

export const Muted = meta.story({
  args: {
    variant: 'muted',
    primaryAction: { label: 'Explore blocks', href: '#blocks' },
  },
})

export const WithoutActions = meta.story({
  args: {
    title: 'Build a consistent product surface',
    description:
      'Every section shares the same tokens, spacing scale, and accessible primitives.',
  },
})

export const MediaBelow = meta.story({
  args: {
    mediaLayout: 'below',
    title: 'Design pages that feel consistent at every step',
    primaryAction: { label: 'Start free trial', href: '#pricing' },
    secondaryAction: { label: 'Watch demo', href: '#demo' },
  },
  render: (args) => <Hero {...args} media={<HeroPreview />} />,
})

export const BackgroundMedia = meta.story({
  args: {
    mediaLayout: 'background',
    align: 'center',
    title: 'Make better decisions with ease',
    description:
      'Acme Inc.’s personal AI helps you cut through the noise, speed up delivery, and stay focused without switching contexts.',
    primaryAction: { label: 'Get started', href: '#signup' },
  },
  render: (args) => (
    <Hero
      {...args}
      media={
        <div className="flex size-full min-h-[420px] items-center justify-center bg-muted/70 text-sm font-medium text-muted-foreground">
          Background media
        </div>
      }
    />
  ),
})

export const WithMeta = meta.story({
  args: {
    eyebrow: 'Featured article',
    title: 'How AI keeps your focus where it matters',
    description:
      'If you have ever found yourself bouncing between tabs, tools, and endless notifications, you know the cost of context switching.',
    meta: (
      <div className="flex items-center gap-3">
        <Avatar size="sm" aria-hidden="true">
          <AvatarFallback className="text-foreground">ST</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-sm font-medium">Sophie Tan</span>
          <span className="text-xs text-muted-foreground">June 2026</span>
        </div>
      </div>
    ),
  },
})

export const LongContent = meta.story({
  args: {
    title:
      'Everything your team needs to plan, publish, and maintain a consistent marketing site without rebuilding layouts from scratch',
    description:
      'Compose pages from shared sections that follow the same semantic tokens, accessible primitives, and content contracts across every screen size.',
    primaryAction: { label: 'Explore the library', href: '#blocks' },
    secondaryAction: { label: 'Read the documentation', href: '#docs' },
  },
})
