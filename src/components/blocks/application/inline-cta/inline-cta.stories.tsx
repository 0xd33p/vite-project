import { HugeiconsIcon } from '@hugeicons/react'
import { SparklesIcon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { InlineCta } from './inline-cta'

const primaryClick = fn()
const formSubmit = fn()

function CtaMedia() {
  return (
    <div className="flex min-h-56 size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <HugeiconsIcon
        icon={SparklesIcon}
        strokeWidth={1.5}
        className="size-10 text-muted-foreground"
      />
    </div>
  )
}

const meta = preview.meta({
  title: 'Blocks/Application/CTA/Inline CTA',
  component: InlineCta,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Workspace',
    title: 'Bring your team into the same workspace',
    description:
      'Invite collaborators, share reusable sections, and keep every page aligned with the design tokens.',
    layout: 'stacked',
    primaryAction: { label: 'Invite teammates', href: '#invite' },
    secondaryAction: { label: 'Review permissions', href: '#permissions' },
  },
  render: (args) => (
    <InlineCta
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
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    primaryClick.mockClear()
    const primary = canvas.getByRole('link', { name: 'Invite teammates' })
    const secondary = canvas.getByRole('link', { name: 'Review permissions' })
    await expect(primary).toHaveAttribute('href', '#invite')
    await expect(secondary).toHaveAttribute('href', '#permissions')
    await userEvent.click(primary)
    await expect(primaryClick).toHaveBeenCalledOnce()
  },
})

export const SplitWithMedia = meta.story({
  args: {
    layout: 'split',
    media: <CtaMedia />,
  },
})

export const WithForm = meta.story({
  args: {
    layout: 'form',
    eyebrow: undefined,
    title: 'Get release notes in your inbox',
    description:
      'One short email each month with new blocks, accessibility notes, and fixes.',
    primaryAction: undefined,
    secondaryAction: undefined,
    form: {
      inputLabel: 'Email address',
      inputPlaceholder: 'you@company.com',
      inputName: 'email',
      inputType: 'email',
      submitLabel: 'Subscribe',
      onSubmit: formSubmit,
    },
  },
  render: (args) => (
    <InlineCta
      {...args}
      form={
        args.form
          ? {
              ...args.form,
              onSubmit: (event) => {
                const data = new FormData(event.currentTarget)
                formSubmit(String(data.get('email') ?? ''))
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    formSubmit.mockClear()
    const input = canvas.getByRole('textbox', { name: 'Email address' })
    await userEvent.type(input, 'maya@northstar.dev')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(formSubmit).toHaveBeenCalledOnce()
    await expect(formSubmit).toHaveBeenCalledWith('maya@northstar.dev')
  },
})

export const WithoutActions = meta.story({
  args: {
    title: 'Everything you need to start building',
    description:
      'Browse the block catalog and pick the sections that match your page.',
    primaryAction: undefined,
    secondaryAction: undefined,
  },
})

export const SplitWithoutMedia = meta.story({
  args: {
    layout: 'split',
    media: undefined,
  },
})

export const LongContent = meta.story({
  args: {
    layout: 'split',
    media: <CtaMedia />,
    title:
      'Share a single source of truth for pricing, onboarding, and support pages across every regional team',
    description:
      'Keep product marketing, customer success, and support aligned with shared sections that follow the same semantic tokens, spacing scale, and responsive rules.',
    secondaryAction: {
      label: 'Compare available workspace roles and permissions',
      href: '#roles',
    },
    primaryAction: {
      label: 'Create a shared workspace for your team',
      href: '#create',
    },
  },
})
