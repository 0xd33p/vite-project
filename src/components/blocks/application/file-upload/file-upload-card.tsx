import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'

type FileUploadStatus = 'uploading' | 'completed' | 'failed'

type FileUploadAction = {
  label: string
  icon?: React.ReactNode
  onClick?: () => void
}

type FileUploadItem = {
  id?: string
  name: string
  detail?: string
  status: FileUploadStatus
  statusLabel: string
  statusIcon?: React.ReactNode
  icon?: React.ReactNode
  progress?: number | null
  action?: FileUploadAction
}

function FileUploadCard({ item }: { item: FileUploadItem }) {
  const { Button, Progress } = React.useContext(BlockUiContext)

  return (
    <li
      data-slot="file-upload-item"
      data-status={item.status}
      className={cn(
        'flex flex-col gap-3 rounded-xl border bg-card px-4 py-3',
        item.status === 'failed' ? 'border-destructive/50' : 'border-border',
      )}
    >
      <div className="flex items-start gap-3">
        {item.icon ? (
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5"
          >
            {item.icon}
          </span>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate text-sm font-medium">{item.name}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {item.detail ? <span>{item.detail}</span> : null}
            <span
              data-slot="file-upload-status"
              className={cn(
                'inline-flex items-center gap-1',
                item.status === 'failed' && 'text-destructive',
              )}
            >
              {item.statusIcon ? (
                <span
                  aria-hidden="true"
                  className="inline-flex [&_svg:not([class*='size-'])]:size-3.5"
                >
                  {item.statusIcon}
                </span>
              ) : null}
              <span>{item.statusLabel}</span>
            </span>
          </div>
        </div>

        {item.action ? (
          <div data-slot="file-upload-action" className="shrink-0">
            {item.action.icon ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={item.action.label}
                onClick={item.action.onClick}
              >
                {item.action.icon}
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={item.action.onClick}
              >
                {item.action.label}
              </Button>
            )}
          </div>
        ) : null}
      </div>

      {item.status === 'uploading' ? (
        <Progress
          value={
            item.progress == null
              ? null
              : Math.min(100, Math.max(0, item.progress))
          }
          aria-label={`${item.name} ${item.statusLabel}`}
          className="w-full"
        />
      ) : null}
    </li>
  )
}

export { FileUploadCard }
export type { FileUploadAction, FileUploadItem, FileUploadStatus }
