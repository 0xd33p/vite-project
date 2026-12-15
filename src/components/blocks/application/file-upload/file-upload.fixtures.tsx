import { HugeiconsIcon } from '@hugeicons/react'
import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Delete02Icon,
  File01Icon,
  Loading03Icon,
} from '@hugeicons/core-free-icons'
import type { FileUploadItem } from './file-upload'

const fileIcon = <HugeiconsIcon icon={File01Icon} strokeWidth={2} />
const completedIcon = (
  <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
)
const uploadingIcon = <HugeiconsIcon icon={Loading03Icon} strokeWidth={2} />
const failedIcon = <HugeiconsIcon icon={AlertCircleIcon} strokeWidth={2} />

const uploadItems: FileUploadItem[] = [
  {
    id: 'legal-completed',
    name: 'Legal document.pdf',
    detail: '13 MB / 28 MB',
    status: 'completed',
    statusLabel: 'Completed',
    statusIcon: completedIcon,
    icon: fileIcon,
    action: {
      label: 'Remove Legal document.pdf',
      icon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
    },
  },
  {
    id: 'legal-uploading',
    name: 'Legal document.pdf',
    detail: '13 MB / 28 MB',
    status: 'uploading',
    statusLabel: 'Uploading',
    statusIcon: uploadingIcon,
    icon: fileIcon,
    progress: 46,
    action: {
      label: 'Cancel upload of Legal document.pdf',
      icon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
    },
  },
  {
    id: 'brand-uploading',
    name: 'Brand guidelines.pdf',
    detail: '4 MB / 12 MB',
    status: 'uploading',
    statusLabel: 'Uploading',
    statusIcon: uploadingIcon,
    icon: fileIcon,
    progress: 33,
    action: {
      label: 'Cancel upload of Brand guidelines.pdf',
      icon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
    },
  },
]

export { completedIcon, failedIcon, fileIcon, uploadItems, uploadingIcon }
