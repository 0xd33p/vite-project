import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

const containerVariants = cva('mx-auto w-full px-4 sm:px-6 lg:px-8', {
  variants: {
    size: {
      default: 'max-w-6xl',
      narrow: 'max-w-3xl',
      wide: 'max-w-7xl',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

function Container({
  className,
  size,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof containerVariants>) {
  return (
    <div
      data-slot="container"
      className={cn(containerVariants({ size }), className)}
      {...props}
    />
  )
}

export { Container, containerVariants }
