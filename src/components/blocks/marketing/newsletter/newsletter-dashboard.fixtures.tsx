import { HugeiconsIcon } from '@hugeicons/react'
import {
  Activity01Icon,
  Analytics01Icon,
  BookOpen01Icon,
  Delete02Icon,
  File01Icon,
  HelpCircleIcon,
  Home01Icon,
  Search01Icon,
  Settings01Icon,
  TransactionIcon,
  UserMultipleIcon,
  Wallet01Icon,
} from '@hugeicons/core-free-icons'

const dashboardNav = [
  { icon: Home01Icon, label: 'Dashboard' },
  { icon: Wallet01Icon, label: 'Accounts' },
  { icon: TransactionIcon, label: 'Transactions' },
  { icon: Activity01Icon, label: 'Activity' },
  { icon: UserMultipleIcon, label: 'Contacts' },
]

const dashboardTools = [
  { icon: BookOpen01Icon, label: 'Data library' },
  { icon: Analytics01Icon, label: 'Reports' },
  { icon: File01Icon, label: 'Word Assistant' },
  { icon: Delete02Icon, label: 'Trash' },
  { icon: HelpCircleIcon, label: 'Help' },
]

const dashboardAccountStats = [
  { label: 'Checking account', value: '$25,895.00' },
  { label: 'Revenue', value: '$8,325.00' },
]

const chartBars = [
  'h-[38%]',
  'h-[55%]',
  'h-[48%]',
  'h-[62%]',
  'h-[42%]',
  'h-[70%]',
  'h-[58%]',
  'h-[46%]',
  'h-[74%]',
  'h-[52%]',
  'h-[66%]',
  'h-[44%]',
  'h-[80%]',
  'h-[56%]',
  'h-[68%]',
  'h-[48%]',
  'h-[72%]',
  'h-[60%]',
  'h-[84%]',
  'h-[52%]',
  'h-[66%]',
  'h-[42%]',
  'h-[58%]',
  'h-[76%]',
]

const dashboardTransactions = [
  { label: 'Tax Refund', detail: '2024 Income Tax Refund' },
  { label: 'Freelance Payment', detail: 'Payment for invoice #442' },
  { label: 'Salary Payment', detail: 'Monthly salary' },
]

const dashboardMedia = (
  <div
    role="img"
    aria-label="Acme Inc. finance dashboard preview"
    className="flex aspect-[10/7] w-full items-stretch overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm"
  >
    <aside className="hidden w-[27%] shrink-0 flex-col gap-3 border-r border-border/70 bg-muted/40 p-3 text-[8px] text-muted-foreground sm:flex">
      <div className="flex items-center gap-1.5">
        <span className="flex size-4 shrink-0 items-center justify-center rounded-md bg-foreground text-[7px] font-semibold text-background">
          A
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-[8px] font-medium text-foreground">
            Acme Inc.
          </span>
          <span className="truncate text-[6px]">Enterprise</span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        {dashboardNav.map((item) => (
          <span key={item.label} className="flex items-center gap-1.5">
            <HugeiconsIcon
              icon={item.icon}
              strokeWidth={2}
              className="size-3"
            />
            {item.label}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[6px] tracking-wide uppercase">
          Tools &amp; support
        </span>
        {dashboardTools.map((item) => (
          <span key={item.label} className="flex items-center gap-1.5">
            <HugeiconsIcon
              icon={item.icon}
              strokeWidth={2}
              className="size-3"
            />
            {item.label}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <span className="flex items-center gap-1.5">
          <HugeiconsIcon
            icon={Settings01Icon}
            strokeWidth={2}
            className="size-3"
          />
          Settings
        </span>
        <span className="flex items-center gap-1.5">
          <HugeiconsIcon
            icon={HelpCircleIcon}
            strokeWidth={2}
            className="size-3"
          />
          Get help
        </span>
        <span className="flex items-center gap-1.5">
          <HugeiconsIcon
            icon={Search01Icon}
            strokeWidth={2}
            className="size-3"
          />
          Search
        </span>
        <div className="mt-1 flex items-center gap-1.5 border-t border-border/70 pt-2">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-[6px] font-semibold text-background">
            SC
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[7px] font-medium text-foreground">
              shadcn
            </span>
            <span className="truncate text-[6px]">m@example.com</span>
          </div>
        </div>
      </div>
    </aside>
    <div className="flex min-w-0 flex-1 flex-col gap-2 bg-muted/20 p-2.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[9px] font-medium text-foreground">
          <HugeiconsIcon icon={Home01Icon} strokeWidth={2} className="size-3" />
          Home
        </span>
        <span className="flex size-4 items-center justify-center rounded-full bg-foreground text-[6px] font-semibold text-background">
          A
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {dashboardAccountStats.map((stat) => (
          <div
            key={stat.label}
            className="flex min-w-0 items-center gap-2 rounded-xl border border-border/70 bg-card p-2"
          >
            <div className="size-6 shrink-0 rounded-full border-[3px] border-muted border-t-foreground border-r-foreground" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[7px] text-muted-foreground">
                {stat.label}
              </span>
              <span className="font-heading text-[10px] leading-tight font-semibold text-foreground">
                {stat.value}
              </span>
              <span className="truncate text-[6px] text-muted-foreground">
                Current balance
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.7fr_1fr] gap-2">
        <div className="flex min-w-0 flex-col rounded-xl border border-border/70 bg-card p-2">
          <span className="text-[9px] font-medium text-foreground">
            Balance overview
          </span>
          <span className="text-[6px] text-muted-foreground">
            A clear snapshot of your current account balance over the last
            months.
          </span>
          <div className="mt-auto flex h-[62%] items-end gap-[3px] pt-2">
            {chartBars.map((bar, index) => (
              <span
                key={`${bar}-${index}`}
                className={`min-w-0 flex-1 rounded-sm bg-foreground/75 ${bar}`}
              />
            ))}
          </div>
          <div className="flex justify-between pt-1 text-[5px] text-muted-foreground">
            <span>Apr 1</span>
            <span>Apr 8</span>
            <span>Apr 16</span>
            <span>May 1</span>
            <span>May 8</span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border/70 bg-card p-2">
          <span className="text-[9px] font-medium text-foreground">
            Transactions
          </span>
          {dashboardTransactions.map((item) => (
            <div key={item.label} className="flex min-w-0 items-start gap-1.5">
              <span className="mt-0.5 size-2 shrink-0 rounded-full bg-foreground/80" />
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-[7px] font-medium text-foreground">
                  {item.label}
                </span>
                <span className="truncate text-[6px] text-muted-foreground">
                  {item.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-border/70 bg-card p-2">
        <div className="flex items-baseline justify-between">
          <span className="text-[9px] font-medium text-foreground">
            Payments
          </span>
          <span className="text-[6px] text-muted-foreground">View all</span>
        </div>
        <span className="text-[6px] text-muted-foreground">
          Manage your payments.
        </span>
        <div className="mt-1.5 grid grid-cols-[1.2fr_1fr] border-b border-border/70 pb-1 text-[6px] text-muted-foreground">
          <span>Status</span>
          <span>Client</span>
        </div>
        <div className="flex justify-between pt-1 text-[7px] text-foreground">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-foreground" />
            Success
          </span>
          <span>Nexara Dynamics</span>
        </div>
      </div>
    </div>
  </div>
)

export { dashboardMedia }
