import * as React from 'react'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { TaskList, type TaskItem, type TaskListProps } from './task-list'

const checkSpy = fn()

const tasks: TaskItem[] = [
  {
    id: 'tokens',
    label: 'Review semantic tokens',
    description:
      'Confirm surfaces, borders, and focus rings in light and dark.',
    done: true,
  },
  {
    id: 'responsive',
    label: 'Check responsive layouts',
    description: 'Verify every block at phone and desktop widths.',
  },
  {
    id: 'a11y',
    label: 'Run accessibility checks',
    description: 'Resolve any violations introduced by the new sections.',
  },
  {
    id: 'docs',
    label: 'Update component documentation',
    description: 'Describe new blocks and their props in the component guide.',
  },
]

function TaskListWithState(args: TaskListProps) {
  const [items, setItems] = React.useState(args.items)

  return (
    <TaskList
      {...args}
      items={items}
      onCheckedChange={(id, checked) => {
        args.onCheckedChange?.(id, checked)
        setItems((current) =>
          current.map((item) =>
            item.id === id ? { ...item, done: checked } : item,
          ),
        )
      }}
    />
  )
}

const meta = preview.meta({
  title: 'Blocks/Application/Tasks/Task List',
  component: TaskList,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Tasks',
    title: 'Release checklist',
    description:
      'Track the remaining work before the next component library release.',
    items: tasks,
    variant: 'card',
    statusLabel: (completed: number, total: number) =>
      String(completed) + '/' + String(total) + ' complete',
  },
  render: (args) => <TaskListWithState {...args} />,
})

export const Default = meta.story({
  args: {
    onCheckedChange: checkSpy,
  },
  play: async ({ canvas, userEvent }) => {
    checkSpy.mockClear()
    const task = canvas.getByRole('checkbox', {
      name: /check responsive layouts/i,
    })
    await expect(task).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(task)
    await expect(task).toHaveAttribute('aria-checked', 'true')
    await expect(checkSpy).toHaveBeenCalledWith('responsive', true)
    await expect(canvas.getByText('2/4 complete')).toBeVisible()
  },
})

export const Plain = meta.story({
  args: {
    variant: 'plain',
  },
})

export const AllComplete = meta.story({
  args: {
    items: tasks.map((task) => ({ ...task, done: true })),
  },
})

export const WithoutDescriptions = meta.story({
  args: {
    items: tasks.slice(0, 3).map((task) => ({
      id: task.id,
      label: task.label,
      done: task.done,
    })),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <TaskList
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>All caught up</EmptyTitle>
            <EmptyDescription>
              New tasks assigned to this project will appear here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
