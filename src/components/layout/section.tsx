import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

const sectionVariants = cva('relative', {
  variants: {
    spacing: {
      default: 'py-16 md:py-24',
      compact: 'py-10 md:py-14',
      none: '',
    },
  },
  defaultVariants: {
    spacing: 'default',
  },
})

function Section({
  className,
  spacing,
  ...props
}: React.ComponentProps<'section'> & VariantProps<typeof sectionVariants>) {
  return (
    <section
      data-slot="section"
      className={cn(sectionVariants({ spacing }), className)}
      {...props}
    />
  )
}

export { Section, sectionVariants }
