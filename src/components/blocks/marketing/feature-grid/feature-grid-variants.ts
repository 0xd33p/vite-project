import { cva, type VariantProps } from 'class-variance-authority'

const featureGridVariants = cva('grid gap-6', {
  variants: {
    columns: {
      two: 'sm:grid-cols-2',
      three: 'sm:grid-cols-2 lg:grid-cols-3',
      four: 'sm:grid-cols-2 lg:grid-cols-4',
    },
  },
  defaultVariants: {
    columns: 'three',
  },
})

type FeatureGridColumns = NonNullable<
  VariantProps<typeof featureGridVariants>['columns']
>

export { featureGridVariants }
export type { FeatureGridColumns }
