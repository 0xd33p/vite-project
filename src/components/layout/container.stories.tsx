import preview from '../../../.storybook/preview'
import { Container } from './container'

const meta = preview.meta({
  component: Container,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    size: 'default',
  },
  render: (args) => (
    <div className="py-8">
      <Container {...args}>
        <div className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
          Container content
        </div>
      </Container>
    </div>
  ),
})

export const Default = meta.story()

export const Narrow = meta.story({
  args: { size: 'narrow' },
})

export const Wide = meta.story({
  args: { size: 'wide' },
})
