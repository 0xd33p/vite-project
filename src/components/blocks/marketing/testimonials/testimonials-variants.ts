import { cva } from 'class-variance-authority'

const testimonialGridVariants = cva('grid gap-6', {
  variants: {
    columns: {
      two: 'md:grid-cols-2',
      three: 'md:grid-cols-2 lg:grid-cols-3',
    },
  },
  defaultVariants: {
    columns: 'three',
  },
})

export { testimonialGridVariants }
