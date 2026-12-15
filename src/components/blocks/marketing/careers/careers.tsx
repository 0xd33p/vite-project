import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type JobOpening = {
  title: string
  department?: string
  description?: string
  location?: string
  type?: string
  salaryRange?: string
  action: BlockAction
}

type CareersProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  jobs: JobOpening[]
  media?: React.ReactNode
  footerAction?: BlockAction
  actionIcon?: React.ReactNode
  layout?: 'list' | 'split' | 'grid' | 'banner'
  emptyState?: React.ReactNode
}

function JobMeta({ job }: { job: JobOpening }) {
  const meta = [job.location, job.type, job.salaryRange].filter(Boolean)
  if (meta.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      {meta.map((item, index) => (
        <span key={`${item}-${index}`}>{item}</span>
      ))}
    </div>
  )
}

function Careers({
  className,
  eyebrow,
  title,
  description,
  jobs,
  media,
  footerAction,
  actionIcon,
  layout = 'list',
  emptyState,
  ...props
}: CareersProps) {
  const { Badge, Card, buttonVariants } = React.useContext(BlockUiContext)
  const split = layout === 'split'
  const banner = layout === 'banner'

  const header = (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        !split && 'mx-auto items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  )

  const jobLink = (job: JobOpening) => (
    <a
      href={job.action.href}
      onClick={job.action.onClick}
      className={buttonVariants({
        variant: 'ghost',
        size: 'sm',
        className: 'w-fit shrink-0',
      })}
    >
      {job.action.label}
      {actionIcon}
    </a>
  )

  const jobList =
    layout === 'grid' ? (
      <div className="grid gap-4 sm:grid-cols-2">
        {jobs.map((job, index) => (
          <Card
            key={`${job.title}-${index}`}
            size="sm"
            data-slot="job-card"
            className="h-full"
          >
            <div className="flex flex-col gap-3 px-4">
              {job.department ? (
                <p className="text-xs font-medium text-muted-foreground">
                  {job.department}
                </p>
              ) : null}
              <h3 className="font-heading text-base font-medium tracking-tight">
                {job.title}
              </h3>
              {job.description ? (
                <p className="text-sm text-muted-foreground">
                  {job.description}
                </p>
              ) : null}
              <JobMeta job={job} />
              <div className="mt-auto pt-2">{jobLink(job)}</div>
            </div>
          </Card>
        ))}
      </div>
    ) : (
      <ul className="flex flex-col">
        {jobs.map((job, index) => (
          <li
            key={`${job.title}-${index}`}
            data-slot="job-row"
            className="flex flex-col gap-4 border-b border-border py-6 first:pt-0 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex flex-col gap-2">
              {job.department ? (
                <p className="text-xs font-medium text-muted-foreground">
                  {job.department}
                </p>
              ) : null}
              <h3 className="font-heading text-base font-medium tracking-tight">
                {job.title}
              </h3>
              {job.description ? (
                <p className="text-sm text-muted-foreground">
                  {job.description}
                </p>
              ) : null}
              <JobMeta job={job} />
            </div>
            {jobLink(job)}
          </li>
        ))}
      </ul>
    )

  const footerLink = footerAction ? (
    <a
      href={footerAction.href}
      onClick={footerAction.onClick}
      className={buttonVariants({
        variant: 'outline',
        size: 'sm',
        className: 'w-fit',
      })}
    >
      {footerAction.label}
      {actionIcon}
    </a>
  ) : null

  return (
    <Section
      data-slot="careers"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        {split ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-12">
            <div className="flex flex-col gap-8 lg:sticky lg:top-8 lg:self-start">
              {header}
              {media ? (
                <div
                  data-slot="careers-media"
                  className="overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover"
                >
                  {media}
                </div>
              ) : null}
              {footerLink}
            </div>
            {jobs.length === 0 ? emptyState : jobList}
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {header}
            {banner && media ? (
              <div
                data-slot="careers-media"
                className="aspect-[21/9] w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover"
              >
                {media}
              </div>
            ) : null}
            {jobs.length === 0 ? (
              emptyState
            ) : (
              <>
                {jobList}
                {footerLink ? (
                  <div className="flex justify-center">{footerLink}</div>
                ) : null}
              </>
            )}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Careers }
export type { CareersProps, JobOpening }
