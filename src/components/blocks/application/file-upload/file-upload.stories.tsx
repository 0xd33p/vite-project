import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, ImageUpload01Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { FileUpload } from './file-upload'
import {
  completedIcon,
  failedIcon,
  fileIcon,
  uploadItems,
  uploadingIcon,
} from './file-upload.fixtures'

const browseSpy = fn()
const removeSpy = fn()

const meta = preview.meta({
  title: 'Blocks/Application/Uploads/File Upload',
  component: FileUpload,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Attachments',
    title: 'Upload project documents',
    description:
      'Drop files into the upload area or browse from your device. Supported files stay attached to this project.',
    area: {
      title: 'Drop your files here, or click to browse',
      hint: 'SVG, PNG, JPG or GIF (max. 3MB)',
      icon: <HugeiconsIcon icon={ImageUpload01Icon} strokeWidth={2} />,
    },
    items: uploadItems.map((item) => ({
      ...item,
      action: item.action
        ? { ...item.action, onClick: () => removeSpy(item.id) }
        : undefined,
    })),
    variant: 'list',
  },
  render: (args) => (
    <FileUpload
      {...args}
      area={
        args.area
          ? {
              ...args.area,
              onBrowse: () => browseSpy(),
            }
          : undefined
      }
    />
  ),
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    browseSpy.mockClear()
    removeSpy.mockClear()
    await userEvent.click(
      canvas.getByRole('button', {
        name: /drop your files here/i,
      }),
    )
    await expect(browseSpy).toHaveBeenCalledOnce()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remove Legal document.pdf' }),
    )
    await expect(removeSpy).toHaveBeenCalledOnce()
    await expect(removeSpy).toHaveBeenCalledWith('legal-completed')
    await expect(
      canvas.getByRole('progressbar', {
        name: 'Legal document.pdf Uploading',
      }),
    ).toHaveAttribute('aria-valuenow', '46')
  },
})

export const Grouped = meta.story({
  args: {
    variant: 'grouped',
    groupLabels: {
      completed: 'Completed',
      uploading: 'Uploading',
      failed: 'Failed',
    },
    groupIcons: {
      completed: completedIcon,
      uploading: uploadingIcon,
      failed: failedIcon,
    },
    items: uploadItems,
  },
})

export const FailedUpload = meta.story({
  args: {
    area: {
      title: 'Drop your files here, or click to browse',
      hint: 'PDF, PNG, JPG or DOCX (max. 10MB)',
      icon: <HugeiconsIcon icon={ImageUpload01Icon} strokeWidth={2} />,
    },
    items: [
      {
        name: 'Contract draft.pdf',
        detail: '13 MB / 28 MB',
        status: 'failed',
        statusLabel: 'Failed',
        statusIcon: failedIcon,
        icon: fileIcon,
        action: {
          label: 'Remove Contract draft.pdf',
          icon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
          onClick: () => removeSpy('contract'),
        },
      },
      {
        name: 'Signed addendum.pdf',
        detail: '2 MB / 2 MB',
        status: 'completed',
        statusLabel: 'Completed',
        statusIcon: completedIcon,
        icon: fileIcon,
      },
    ],
  },
})

export const CardsOnly = meta.story({
  args: {
    area: undefined,
    eyebrow: undefined,
    title: undefined,
    description: undefined,
    items: uploadItems.slice(0, 2),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <FileUpload
      {...args}
      area={
        args.area ? { ...args.area, onBrowse: () => browseSpy() } : undefined
      }
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No files uploaded yet</EmptyTitle>
            <EmptyDescription>
              Files you add to this project will appear here with their upload
              status.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    variant: 'grouped',
    groupLabels: {
      completed: 'Completed',
      uploading: 'Uploading',
    },
    items: [
      {
        name: 'Northstar-workspace-architecture-review-final-signed-version-2026.pdf',
        detail: '24 MB / 28 MB',
        status: 'completed',
        statusLabel: 'Completed',
        statusIcon: completedIcon,
        icon: fileIcon,
        action: {
          label:
            'Remove Northstar workspace architecture review final signed version 2026',
          icon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
        },
      },
      {
        name: 'Quarterly-launch-readiness-checklist-with-annotations-and-owner-assignments.docx',
        detail: '13 MB / 28 MB',
        status: 'uploading',
        statusLabel: 'Uploading',
        statusIcon: uploadingIcon,
        icon: fileIcon,
        progress: 64,
        action: {
          label: 'Cancel upload of quarterly launch readiness checklist',
          icon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
        },
      },
    ],
  },
})
