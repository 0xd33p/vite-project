import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Image01Icon,
  Loading03Icon,
  Rocket01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Multistep } from './multistep'
import type { MultistepStep } from './multistep-steps'

const submitSpy = fn()

const steps: MultistepStep[] = [
  {
    id: 'account',
    title: 'Account Setup',
    description:
      'Create your profile and set up basic information to get started.',
  },
  {
    id: 'identity',
    title: 'Verify Identity',
    description: 'Upload a valid ID and complete verification.',
  },
  {
    id: 'plan',
    title: 'Choose Plan',
    description:
      'Select the subscription plan that best fits your needs and budget.',
  },
  {
    id: 'start',
    title: 'Start Using',
    description: 'Begin exploring features and customize your experience.',
  },
]

function SceneArt() {
  return (
    <div className="flex min-h-72 size-full items-center justify-center bg-gradient-to-br from-muted to-secondary">
      <HugeiconsIcon
        icon={Image01Icon}
        strokeWidth={1.5}
        className="size-10 text-muted-foreground"
      />
    </div>
  )
}

function AccountForm({ onSubmit }: { onSubmit: (email: string) => void }) {
  const emailId = React.useId()

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        onSubmit(String(data.get('email') ?? ''))
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor={emailId}>Email address</Label>
        <Input
          id={emailId}
          name="email"
          type="email"
          required
          placeholder="you@company.com"
        />
      </div>
      <Button type="submit" className="w-full">
        Continue
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account? Sign in
      </p>
    </form>
  )
}

const meta = preview.meta({
  title: 'Blocks/Application/Multistep/Multistep',
  component: Multistep,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    brand: (
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <HugeiconsIcon
            icon={Rocket01Icon}
            strokeWidth={2}
            className="size-4"
          />
        </span>
        <span>Acme Inc</span>
      </div>
    ),
    formTitle: 'Welcome back',
    formDescription:
      'Enter your work email to continue setting up your workspace.',
    form: <AccountForm onSubmit={submitSpy} />,
    footer:
      'By clicking continue, you agree to our Terms of Service and Privacy Policy.',
    steps,
    activeStep: 0,
    layout: 'steps-side',
    completeIcon: <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />,
    activeIcon: <HugeiconsIcon icon={Loading03Icon} strokeWidth={2} />,
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    submitSpy.mockClear()
    const email = canvas.getByRole('textbox', { name: 'Email address' })
    await userEvent.type(email, 'maya@northstar.dev')
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }))
    await expect(submitSpy).toHaveBeenCalledOnce()
    await expect(submitSpy).toHaveBeenCalledWith('maya@northstar.dev')
  },
})

export const WithMediaInCard = meta.story({
  args: {
    layout: 'media-in-card',
    media: <SceneArt />,
    activeStep: 1,
  },
})

export const MediaSplit = meta.story({
  args: {
    layout: 'media-split',
    media: <SceneArt />,
    activeStep: 2,
  },
})

export const WithoutBrandAndFooter = meta.story({
  args: {
    brand: undefined,
    footer: undefined,
    formDescription: undefined,
    layout: 'media-in-card',
    media: <SceneArt />,
  },
})

export const EmptySteps = meta.story({
  name: 'Empty Steps',
  args: {
    steps: [],
    activeStep: 0,
    emptySteps: (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No setup steps</EmptyTitle>
          <EmptyDescription>
            Steps for this onboarding flow will appear here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  },
})

export const LongContent = meta.story({
  args: {
    steps: [
      {
        id: 'workspace',
        title: 'Configure your workspace preferences and notification rules',
        description:
          'Choose how your team receives updates across projects, billing events, and security alerts before inviting anyone else.',
      },
      {
        id: 'domains',
        title: 'Verify the company domains used by your organization',
        description:
          'Add the domains your team uses for email so new members can join the correct workspace automatically.',
      },
      {
        id: 'members',
        title: 'Invite collaborators and assign their workspace roles',
        description:
          'Set permissions for designers, engineers, and external reviewers so everyone can access the right sections.',
      },
    ],
    formTitle: 'Set up your organization workspace',
    formDescription:
      'Start with the primary contact for billing and security notifications. You can invite additional administrators after the workspace is created.',
    activeStep: 1,
  },
})
