import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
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
