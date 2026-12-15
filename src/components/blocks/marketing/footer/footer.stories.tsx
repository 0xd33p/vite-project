import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Footer, type FooterColumn } from './footer'

const linkClick = fn()

const columns: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#changelog' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#docs' },
      { label: 'Guides', href: '#guides' },
      { label: 'Community', href: '#community' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

const meta = preview.meta({
  title: 'Blocks/Marketing/Footers/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    brand: (
      <a href="#top" className="font-heading text-base font-semibold">
        Acme Inc.
      </a>
    ),
    description:
      'Shared sections and accessible primitives for product teams that ship fast.',
    columns,
    legal: <span>© 2026 Acme Inc. All rights reserved.</span>,
    variant: 'default',
  },
})

export const Default = meta.story({
  render: (args) => (
    <Footer
      {...args}
      columns={args.columns.map((column, columnIndex) =>
        columnIndex === 0
          ? {
              ...column,
              links: column.links.map((link) => ({
                ...link,
                onClick: (event) => {
                  event.preventDefault()
                  linkClick(event)
                },
              })),
            }
          : column,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Features' })
    linkClick.mockClear()
    await expect(link).toHaveAttribute('href', '#features')
    await userEvent.click(link)
    await expect(linkClick).toHaveBeenCalledOnce()
  },
})

export const Muted = meta.story({
  args: {
    variant: 'muted',
  },
})

export const WithSocials = meta.story({
  args: {
    socials: (
      <div className="flex gap-2 text-sm text-muted-foreground">
        <a href="#x" className="hover:text-foreground">
          X
        </a>
        <a href="#github" className="hover:text-foreground">
          GitHub
        </a>
        <a href="#linkedin" className="hover:text-foreground">
          LinkedIn
        </a>
      </div>
    ),
  },
})

export const Minimal = meta.story({
  args: {
    columns: [],
    description: undefined,
    legal: (
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <span>© 2026 Acme Inc.</span>
        <a href="#privacy" className="hover:text-foreground">
          Privacy
        </a>
      </div>
    ),
  },
})
