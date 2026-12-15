import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowDownRight01Icon,
  ArrowUpRight01Icon,
  BatteryFullIcon,
  CheckmarkCircle02Icon,
  File01Icon,
  Mail01Icon,
  SignalIcon,
  WifiIcon,
} from '@hugeicons/core-free-icons'

const submitIcon = <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />

const pointIcon = <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />

const newsletterPoints = [
  "Exclusive AI tips you won't find on a blog",
  'Access to new features',
  'Insights to help you finish projects faster',
]

const newsletterCopy = {
  eyebrow: undefined,
  title: 'Stay in the loop',
  description:
    'Get insights, product updates, and productivity tips straight to your inbox.',
  placeholder: 'email@example.com',
  fieldLabelMode: 'placeholder' as const,
  note: 'We respect your privacy.',
}

const phoneStats = [
  {
    label: 'Total revenue',
    value: '$1,250.00',
    change: '+12.5%',
    note: 'Trending up this month',
    detail: 'Visitors for the last 6 months',
    up: true,
  },
  {
    label: 'New Customers',
    value: '1,234',
    change: '-20%',
    note: 'Down 20% this period',
    detail: 'Acquisition needs attention',
    up: false,
  },
  {
    label: 'Active Accounts',
    value: '45,678',
    change: '+12.5%',
    note: 'Strong user retention',
    detail: 'Engagement exceed targets',
    up: true,
  },
  {
    label: 'Growth Rate',
    value: '4.5%',
    change: '+4.5%',
    note: 'Steady quarter growth',
    detail: 'Revenue compounding',
    up: true,
  },
]

const phoneMedia = (
  <div
    role="img"
    aria-label="Acme AI mobile dashboard preview"
    className="relative flex aspect-[10/11] w-full items-center justify-center"
  >
    <div
      aria-hidden="true"
      className="absolute right-[4%] top-1/2 size-[78%] -translate-y-1/2 rounded-full bg-gradient-to-br from-muted via-secondary to-muted ring-1 ring-border/60"
    />
    <div className="relative flex h-[94%] w-[52%] flex-col overflow-hidden rounded-[2.2rem] border-[5px] border-foreground bg-card shadow-xl">
      <div className="flex items-center justify-between px-3 pt-2 text-[8px] font-semibold text-foreground">
        <span>9:41</span>
        <span className="h-2 w-9 rounded-full bg-foreground" />
        <span className="flex items-center gap-0.5">
          <HugeiconsIcon icon={SignalIcon} strokeWidth={2} className="size-2" />
          <HugeiconsIcon icon={WifiIcon} strokeWidth={2} className="size-2" />
          <HugeiconsIcon
            icon={BatteryFullIcon}
            strokeWidth={2}
            className="size-2"
          />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-2.5 py-2">
        <div className="flex items-center justify-between text-[8px] text-muted-foreground">
          <span className="flex items-center gap-1 font-medium text-foreground">
            <HugeiconsIcon
              icon={File01Icon}
              strokeWidth={2}
              className="size-2.5"
            />
            Documents
          </span>
          <span>GitHub</span>
        </div>
        {phoneStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-1 flex-col justify-center gap-0.5 rounded-xl border border-border/70 bg-muted/35 px-2 py-1.5"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[7px] text-muted-foreground">
                {stat.label}
              </span>
              <span className="flex shrink-0 items-center gap-0.5 rounded-sm bg-card px-1 text-[7px] font-medium text-foreground ring-1 ring-border">
                <HugeiconsIcon
                  icon={stat.up ? ArrowUpRight01Icon : ArrowDownRight01Icon}
                  strokeWidth={2}
                  className="size-2"
                />
                {stat.change}
              </span>
            </div>
            <span className="font-heading text-[11px] leading-tight font-semibold text-foreground">
              {stat.value}
            </span>
            <span className="text-[7px] font-medium text-foreground">
              {stat.note}
            </span>
            <span className="truncate text-[7px] text-muted-foreground">
              {stat.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export { newsletterCopy, newsletterPoints, phoneMedia, pointIcon, submitIcon }
