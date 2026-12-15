import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import {
  FileUploadCard,
  type FileUploadItem,
  type FileUploadStatus,
} from './file-upload-card'

type FileUploadArea = {
  title: string
  hint?: string
  icon?: React.ReactNode
  onBrowse?: () => void
}

type FileUploadProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title?: string
  description?: string
  area?: FileUploadArea
  items: FileUploadItem[]
  variant?: 'list' | 'grouped'
  groupLabels?: Partial<Record<FileUploadStatus, string>>
  groupIcons?: Partial<Record<FileUploadStatus, React.ReactNode>>
  emptyState?: React.ReactNode
}

const groupOrder: FileUploadStatus[] = ['completed', 'uploading', 'failed']

function FileUploadAreaContent({ area }: { area: FileUploadArea }) {
  return (
    <>
      {area.icon ? (
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground [&_svg:not([class*='size-'])]:size-5"
        >
          {area.icon}
        </span>
      ) : null}
      <span className="text-sm font-medium">{area.title}</span>
      {area.hint ? (
        <span className="text-xs text-muted-foreground">{area.hint}</span>
      ) : null}
    </>
  )
}

function FileUpload({
  className,
  eyebrow,
  title,
  description,
  area,
  items,
  variant = 'list',
  groupLabels,
  groupIcons,
  emptyState,
  ...props
}: FileUploadProps) {
  const { Badge } = React.useContext(BlockUiContext)
  const hasHeading = Boolean(eyebrow || title || description)

  const renderList = (listItems: FileUploadItem[]) => (
    <ul data-slot="file-upload-list" className="flex flex-col gap-3">
      {listItems.map((item, index) => (
        <FileUploadCard key={item.id ?? `${item.name}-${index}`} item={item} />
      ))}
    </ul>
  )

  return (
    <Section
      data-slot="file-upload"
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container size="narrow">
        <div className="flex flex-col gap-6">
          {hasHeading ? (
            <div className="flex max-w-2xl flex-col gap-3">
              {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
              {title ? (
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="text-muted-foreground sm:text-lg">
                  {description}
                </p>
              ) : null}
            </div>
          ) : null}

          {area ? (
            <div data-slot="file-upload-area-wrap">
              {area.onBrowse ? (
                <button
                  type="button"
                  data-slot="file-upload-area"
                  onClick={area.onBrowse}
                  className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-8 text-center transition-colors hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <FileUploadAreaContent area={area} />
                </button>
              ) : (
                <div
                  data-slot="file-upload-area"
                  className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-8 text-center"
                >
                  <FileUploadAreaContent area={area} />
                </div>
              )}
            </div>
          ) : null}

          {items.length === 0 ? (
            emptyState
          ) : variant === 'grouped' ? (
            <div className="flex flex-col gap-4">
              {groupOrder.map((status, groupIndex) => {
                const groupItems = items.filter(
                  (item) => item.status === status,
                )
                if (groupItems.length === 0) {
                  return null
                }
                const label = groupLabels?.[status]
                const groupIcon = groupIcons?.[status]
                return (
                  <div
                    key={status}
                    data-slot="file-upload-group"
                    data-status={status}
                    className={cn(
                      'flex flex-col gap-3',
                      groupIndex > 0 && 'border-t border-border pt-4',
                    )}
                  >
                    {label ? (
                      <h3 className="flex items-center gap-2 text-sm font-medium">
                        {groupIcon ? (
                          <span
                            aria-hidden="true"
                            className="inline-flex text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
                          >
                            {groupIcon}
                          </span>
                        ) : null}
                        {label}
                      </h3>
                    ) : null}
                    {renderList(groupItems)}
                  </div>
                )
              })}
            </div>
          ) : (
            renderList(items)
          )}
        </div>
      </Container>
    </Section>
  )
}

export { FileUpload }
export type { FileUploadArea, FileUploadProps }
export type {
  FileUploadAction,
  FileUploadItem,
  FileUploadStatus,
} from './file-upload-card'
