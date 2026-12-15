import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, Briefcase01Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Careers, type JobOpening } from './careers'

const jobActionClick = fn()

const jobs: JobOpening[] = [
  {
    title: 'Creative Director',
    department: 'Design',
    description: 'Shape brand experiences for our customers.',
    location: 'Remote',
    type: 'Full time',
    salaryRange: '$100–120k',
    action: { label: 'View', href: '#job-creative-director' },
  },
  {
    title: 'UX Researcher',
    department: 'User Experience',
    description:
      'Generate the insights to drive high-quality product experiences.',
    location: 'Hybrid',
    type: 'Full time',
    salaryRange: '$80–100k',
    action: { label: 'View', href: '#job-ux-researcher' },
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    description:
      'Enhance user interactions through innovative design solutions.',
    location: 'On-site',
    type: 'Part time',
    salaryRange: '$70–90k',
    action: { label: 'View', href: '#job-ui-ux-designer' },
  },
  {
    title: 'Product Manager',
    department: 'Management',
    description: 'Lead product strategy and execution to meet market demands.',
    location: 'Hybrid',
    type: 'Full time',
    salaryRange: '$110–140k',
    action: { label: 'View', href: '#job-product-manager' },
  },
  {
    title: 'Graphic Designer',
    department: 'Design',
    description: 'Create visual content that resonates and engages audiences.',
    location: 'Remote',
    type: 'Contract',
    salaryRange: '$50–70k',
    action: { label: 'View', href: '#job-graphic-designer' },
  },
]

const media = (
  <div className="flex h-full min-h-72 w-full items-center justify-center bg-muted text-muted-foreground">
    <HugeiconsIcon
      icon={Briefcase01Icon}
      strokeWidth={1.5}
      className="size-10"
    />
  </div>
)

const meta = preview.meta({
  title: 'Blocks/Marketing/Careers/Careers',
  component: Careers,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Careers',
    title: 'Careers at Acme Inc.',
    description:
      'We are a team of curious thinkers and creators shaping how people work smarter with AI. If you are passionate about technology, collaboration, and making an impact, we would love to hear from you.',
    jobs,
    actionIcon: <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />,
    layout: 'list',
  },
})

export const Default = meta.story({
  args: {
    footerAction: { label: 'All jobs', href: '#jobs' },
  },
  render: (args) => (
    <Careers
      {...args}
      jobs={args.jobs.map((job, index) =>
        index === 0
          ? {
              ...job,
              action: {
                ...job.action,
                onClick: (event) => {
                  event.preventDefault()
                  jobActionClick(event)
                },
              },
            }
          : job,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getAllByRole('link', { name: /view/i })[0]!
    jobActionClick.mockClear()
    await expect(link).toHaveAttribute('href', '#job-creative-director')
    await userEvent.click(link)
    await expect(jobActionClick).toHaveBeenCalledOnce()
  },
})

export const Split = meta.story({
  args: {
    layout: 'split',
    media,
    footerAction: { label: 'All jobs', href: '#jobs' },
  },
})

export const Grid = meta.story({
  args: {
    layout: 'grid',
    footerAction: { label: 'All jobs', href: '#jobs' },
  },
})

export const Banner = meta.story({
  args: {
    layout: 'banner',
    media,
    footerAction: { label: 'All jobs', href: '#jobs' },
  },
})

export const WithoutDescription = meta.story({
  args: {
    description: undefined,
    jobs: jobs.slice(0, 2),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    jobs: [],
  },
  render: (args) => (
    <Careers
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No open roles right now</EmptyTitle>
            <EmptyDescription>
              Check back later or send a speculative application.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    title: 'Build the next generation of collaborative tools with Acme Inc.',
    description:
      'We are a distributed team of designers, researchers, and engineers building calm software for people who care about craft, clarity, and sustainable pace.',
    jobs: [
      {
        ...jobs[0]!,
        title:
          'Senior Staff Product Designer, International Growth and Monetization',
        description:
          'Partner with research, engineering, and go-to-market teams to shape long-term product direction across multiple regions and customer segments.',
      },
      ...jobs.slice(1),
    ],
  },
})
