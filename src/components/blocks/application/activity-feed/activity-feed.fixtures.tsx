import { HugeiconsIcon } from '@hugeicons/react'
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Comment01Icon,
  File01Icon,
  UserAdd01Icon,
} from '@hugeicons/core-free-icons'
import type { ActivityItem } from './activity-feed'

const activityItems: ActivityItem[] = [
  {
    id: 'maya',
    actor: 'Maya Chen',
    action: 'updated the design tokens in',
    target: 'Core library',
    time: '12 minutes ago',
    dateTime: '2026-12-15T10:48:00Z',
  },
  {
    id: 'jonas',
    actor: 'Jonas Weber',
    action: 'commented on',
    target: 'Checkout flow review',
    time: '1 hour ago',
    dateTime: '2026-12-15T10:00:00Z',
  },
  {
    id: 'priya',
    actor: 'Priya Nair',
    action: 'published a new version of',
    target: 'Marketing blocks',
    time: '3 hours ago',
    dateTime: '2026-12-15T08:00:00Z',
  },
  {
    id: 'lucas',
    actor: 'Lucas Martin',
    action: 'invited two teammates to',
    target: 'Workspace',
    time: 'Yesterday',
    dateTime: '2026-12-14T17:00:00Z',
  },
]

const activityIcons = [
  CheckmarkCircle02Icon,
  Comment01Icon,
  File01Icon,
  UserAdd01Icon,
]

const streamItems: ActivityItem[] = [
  {
    id: 'report',
    actor: 'Lucy Aniston',
    action: 'uploaded a file to',
    target: 'Legal folder',
    tag: {
      label: 'Report.pdf',
      icon: <HugeiconsIcon icon={File01Icon} strokeWidth={2} />,
    },
    time: '10 mins ago',
    dateTime: '2026-12-15T10:50:00Z',
  },
  {
    id: 'sprint',
    actor: 'Lucy Aniston',
    action: 'completed',
    target: 'Sprint 12',
    tag: {
      label: 'All tasks completed',
      icon: <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />,
    },
    time: '9 mins ago',
    dateTime: '2026-12-15T10:51:00Z',
  },
  {
    id: 'meeting',
    actor: 'Nathaniel Caldwell',
    action: 'booked a call tomorrow at',
    target: '4:00 PM - 5:00 PM',
    tag: {
      label: 'Team meeting',
      icon: <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />,
    },
    time: '2 mins ago',
    dateTime: '2026-12-15T10:58:00Z',
  },
]

export { activityIcons, activityItems, streamItems }
