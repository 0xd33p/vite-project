import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, UserIcon } from '@hugeicons/core-free-icons'
import type { MetricItem } from './metrics'

const metrics: MetricItem[] = [
  {
    value: '12,500+',
    label: 'Projects completed',
    action: { label: 'Our clients', href: '#clients' },
  },
  {
    value: '38% faster',
    label: 'Delivery across teams',
    action: { label: 'Learn more', href: '#delivery' },
  },
  {
    value: '94%',
    label: 'User satisfaction',
    action: { label: 'See feedback', href: '#feedback' },
  },
  {
    value: '8 zones',
    label: 'With active customers',
    action: { label: 'Our users', href: '#users' },
  },
]

const mapMetrics: MetricItem[] = metrics.map(({ value, label }) => ({
  value,
  label,
}))

const longMetrics: MetricItem[] = [
  {
    value: '12,500,000+',
    label:
      'Projects completed by distributed product, design, and engineering teams',
    action: { label: 'Explore customer outcomes', href: '#outcomes' },
  },
  {
    value: '38% faster',
    label: 'Delivery across cross-functional teams working in multiple regions',
    action: { label: 'Read the delivery report', href: '#report' },
  },
  {
    value: '94%',
    label: 'User satisfaction across self-serve and enterprise accounts',
    action: { label: 'Review satisfaction feedback', href: '#satisfaction' },
  },
  {
    value: '8 zones',
    label: 'With active customers and localized support coverage',
    action: { label: 'See regional coverage', href: '#coverage' },
  },
]

const actionIcon = <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />

const portraitMedia = (
  <div
    role="img"
    aria-label="Customer portrait"
    className="flex size-full items-center justify-center bg-muted text-muted-foreground"
  >
    <HugeiconsIcon icon={UserIcon} strokeWidth={1.5} className="size-12" />
  </div>
)

export { actionIcon, longMetrics, mapMetrics, metrics, portraitMedia }
