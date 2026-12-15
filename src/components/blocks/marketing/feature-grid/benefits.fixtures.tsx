import { HugeiconsIcon } from '@hugeicons/react'
import {
  Analytics01Icon,
  CloudIcon,
  CodeIcon,
  FlashIcon,
  PlayIcon,
  Rocket01Icon,
  Shield01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import type { FeatureItem } from '../../types'
import { createMedia } from './feature-grid.fixtures'

const prioritization: FeatureItem = {
  title: 'Intelligent Prioritization',
  description:
    'Know exactly what to work on next with AI that understands your goals and context. Prioritize smarter with Acme Inc.',
  icon: <HugeiconsIcon icon={Rocket01Icon} strokeWidth={2} />,
}

const integration: FeatureItem = {
  title: 'Effortless Integration',
  description:
    "Acme Inc. connects seamlessly with the tools your team already uses, so there's no steep learning curve or disruption.",
  icon: <HugeiconsIcon icon={CodeIcon} strokeWidth={2} />,
}

const decisionSupport: FeatureItem = {
  title: 'Clear Decision Support',
  description:
    "When projects stall, it's rarely because of lack of effort, it's lack of clarity. Acme Inc. provides AI-driven insights.",
  icon: <HugeiconsIcon icon={Shield01Icon} strokeWidth={2} />,
}

const analytics: FeatureItem = {
  title: 'Smarter Analytics',
  description:
    'Turn data into clarity with AI-powered insights that help you act faster and more confidently.',
  icon: <HugeiconsIcon icon={Analytics01Icon} strokeWidth={2} />,
}

const workflow: FeatureItem = {
  title: 'Seamless Workflow',
  description:
    'Stay in the zone without constant context switching across apps and tools.',
  icon: <HugeiconsIcon icon={FlashIcon} strokeWidth={2} />,
}

const alignment: FeatureItem = {
  title: 'Team Alignment',
  description:
    'Keep everyone on the same page with a single source of truth for projects and decisions.',
  icon: <HugeiconsIcon icon={CloudIcon} strokeWidth={2} />,
}

const benefitItems: FeatureItem[] = [
  prioritization,
  integration,
  decisionSupport,
  analytics,
  workflow,
  alignment,
]

const checklistItems: FeatureItem[] = [
  {
    ...analytics,
    points: [
      'Automated dashboards with zero setup',
      'Real-time tracking and reporting',
      'Clear recommendations for next steps',
    ],
    media: createMedia('Analytics dashboard preview'),
  },
  {
    ...workflow,
    points: [
      'Integrated project and task management',
      'Instant syncing across your existing stack',
      'Focus-first design to minimize distractions',
    ],
    media: createMedia('Workflow canvas preview'),
  },
  {
    ...alignment,
    points: [
      'Shared workspaces for cross-team visibility',
      'Role-specific views for clarity and efficiency',
      'Easy collaboration without messy handovers',
    ],
    media: createMedia('Team workspace preview'),
  },
]

const alternatingItems: FeatureItem[] = checklistItems.map(
  ({ title, description, media }) => ({ title, description, media }),
)

const actionItems: FeatureItem[] = [
  prioritization,
  integration,
  decisionSupport,
].map((item, index) => ({
  ...item,
  media: createMedia(
    [
      'Priority planning preview',
      'Integration workspace preview',
      'Decision insights preview',
    ][index] ?? 'Product preview',
  ),
  action: { label: 'Learn more', href: '#learn-more' },
  secondaryAction: { label: 'View Demo', href: '#demo' },
}))

const panelItems: FeatureItem[] = [
  {
    title: 'Automated Progress Tracking',
    description:
      'Never lose sight of where you are. Acme Inc. tracks tasks and milestones automatically so you always know what is on track, and what needs attention.',
    points: [
      'Real-time project health updates',
      'Visual progress dashboards',
      'Automatic alerts for risks and delays',
    ],
    media: createMedia('Automated progress preview'),
  },
  {
    title: 'Context-Aware Assistance',
    description:
      'Work smarter with AI that understands the flow of your project. Acme Inc. adapts to your context, offering insights and support right when you need them.',
    points: [
      'Suggestions based on current tasks',
      'In-line insights without leaving your workspace',
      'Continuous learning tailored to your habits',
    ],
    media: createMedia('Context-aware assistance preview'),
  },
  {
    title: 'Streamlined Collaboration',
    description:
      'Bring teams together without the friction. Acme Inc. creates a shared environment where communication is clear and progress is transparent.',
    points: [
      'Centralized project hub',
      'Role-specific permissions and visibility',
      'Easy knowledge sharing with no duplication',
    ],
    media: createMedia('Streamlined collaboration preview'),
  },
]

const bentoItems: FeatureItem[] = [
  { ...prioritization, media: createMedia('Priority board preview') },
  { ...integration, media: createMedia('Integration canvas preview') },
  { ...decisionSupport, media: createMedia('Decision summary preview') },
]

const mediaSplitItems: FeatureItem[] = [
  {
    ...prioritization,
    media: createMedia('Intelligent prioritization preview'),
  },
  { ...integration, media: createMedia('Effortless integration preview') },
  analytics,
  workflow,
  alignment,
  decisionSupport,
]

const mediaWideItems: FeatureItem[] = [
  analytics,
  workflow,
  alignment,
  decisionSupport,
]

const paragraphs = [
  'Know exactly what to work on next with AI that understands your goals and context. Instead of guessing where to spend your time, Acme Inc. helps you cut through the noise and focus on high-value tasks.',
  "Acme Inc. connects seamlessly with the tools your team already uses, so there's no steep learning curve or disruption. By pulling everything into one workspace, you can finally stop hopping between tabs and keep momentum where it counts.",
]

const benefitsHeader = {
  eyebrow: 'Benefits',
  title: 'Your AI Edge in Every Project',
  description:
    'Acme Inc. keeps your workflow smooth and your team aligned, cutting out the noise so you can deliver stronger results in less time.',
}

const aiHeader = {
  eyebrow: 'Benefits',
  title: 'AI That Works Your Way',
  description:
    'Acme Inc. eliminates the work and gives you a clear picture of what matters.',
}

const whyChooseHeader = {
  eyebrow: 'Benefits',
  title: 'Why Choose Acme Inc.',
  description:
    'Discover the key advantages that make Acme Inc. the right choice for your team.',
}

const textOnlyHeader = {
  eyebrow: undefined,
  title: 'Your AI Edge in Every Project',
  description: undefined,
}

const headerless = {
  eyebrow: undefined,
  title: undefined,
  description: undefined,
}

const backgroundCopy = {
  eyebrow: undefined,
  title:
    'Offer flexible payment options and send personalized automated reminders.',
  description:
    'Your clients pay faster when the process feels transparent and effortless.',
}

const checkIcon = <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
const playIcon = <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
const wideMedia = createMedia('Workspace overview preview')
const backgroundMedia = createMedia('Payment reminders preview')

export {
  actionItems,
  aiHeader,
  alternatingItems,
  backgroundCopy,
  backgroundMedia,
  benefitItems,
  benefitsHeader,
  bentoItems,
  checkIcon,
  checklistItems,
  headerless,
  mediaSplitItems,
  mediaWideItems,
  panelItems,
  paragraphs,
  playIcon,
  textOnlyHeader,
  whyChooseHeader,
  wideMedia,
}
