import preview from '../../../.storybook/preview'
import { Container } from './container'
import { Section } from './section'

const meta = preview.meta({
  component: Section,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    spacing: 'default',
  },
  render: (args) => (
    <Section {...args} className="border-b bg-muted/30">
      <Container>
        <div className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
          Section content
        </div>
      </Container>
    </Section>
  ),
})

export const Default = meta.story()

export const Compact = meta.story({
  args: { spacing: 'compact' },
})

export const NoSpacing = meta.story({
  args: { spacing: 'none' },
})
