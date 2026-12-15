import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CirclePlusIcon,
  QuoteDownIcon,
  QuoteUpIcon,
  StarIcon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import type { TestimonialItem } from './testimonials'

function createPortrait(label: string) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex size-full items-center justify-center bg-gradient-to-br from-muted via-secondary to-muted text-muted-foreground"
    >
      <HugeiconsIcon icon={UserIcon} strokeWidth={1.5} className="size-12" />
    </div>
  )
}

function createRating(value: number) {
  return (
    <span
      role="img"
      aria-label={`${value} out of 5 stars`}
      className="flex items-center gap-0.5"
    >
      <span aria-hidden="true" className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, index) => (
          <HugeiconsIcon
            key={index}
            icon={StarIcon}
            strokeWidth={2}
            className={
              index < value ? 'size-3.5 fill-current' : 'size-3.5 opacity-40'
            }
          />
        ))}
      </span>
    </span>
  )
}

const quoteIcon = <HugeiconsIcon icon={QuoteUpIcon} strokeWidth={2} />
const closingQuoteIcon = <HugeiconsIcon icon={QuoteDownIcon} strokeWidth={2} />
const previousIcon = <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
const nextIcon = <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
const actionIcon = <HugeiconsIcon icon={CirclePlusIcon} strokeWidth={2} />

const brand = (
  <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold tracking-tight">
    <span
      aria-hidden="true"
      className="flex size-6 items-center justify-center rounded-full bg-foreground text-background"
    >
      <HugeiconsIcon
        icon={StarIcon}
        strokeWidth={2}
        className="size-3.5 fill-current"
      />
    </span>
    Logoipsum
  </span>
)

const primaryQuote =
  'Acme Inc. has completely streamlined the way I work. I can move between projects without losing momentum, and decisions are clearer and faster than ever.'

const quoteItem: TestimonialItem = {
  quote: primaryQuote,
  name: 'Alex Morgan',
  role: 'Product Manager',
  company: 'Acme Inc.',
  date: 'June 2025',
  rating: createRating(5),
}

const portraitItems: TestimonialItem[] = [
  {
    quote: primaryQuote,
    name: 'Emily Carter',
    role: 'Product Manager',
    company: 'Splash Agency',
    date: 'June 2025',
    rating: createRating(4),
    media: createPortrait('Emily Carter portrait'),
  },
  {
    ...quoteItem,
    quote:
      'We replaced three separate page builders with one shared library. New landing pages now ship in an afternoon instead of a sprint.',
    media: createPortrait('Alex Morgan portrait'),
  },
  {
    quote:
      'The shared primitives are accessible out of the box, so our team spends review time on product decisions instead of ARIA attributes.',
    name: 'Sophie Tan',
    role: 'UX Researcher',
    company: 'Northstar Labs',
    date: 'January 2025',
    rating: createRating(5),
    media: createPortrait('Sophie Tan portrait'),
  },
  {
    quote:
      'Dark mode and semantic tokens worked across every page without a single visual regression.',
    name: 'Hannah Lee',
    role: 'Software Engineer',
    company: 'Acme Inc.',
    date: 'June 2025',
    rating: createRating(5),
    media: createPortrait('Hannah Lee portrait'),
  },
]

const showcaseItems: TestimonialItem[] = [
  {
    ...quoteItem,
    media: createPortrait('Alex Morgan portrait'),
  },
  {
    role: 'UX Researcher',
    name: 'Sophie Tan',
    quote:
      'The components are accessible out of the box and easy to theme across every product surface.',
    company: 'Acme Inc.',
    rating: createRating(5),
    media: createPortrait('Sophie Tan portrait'),
  },
  {
    role: 'Product Manager',
    name: 'Emily Carter',
    quote:
      'Our team launches consistent campaign pages in an afternoon instead of a full sprint.',
    company: 'Splash Agency',
    rating: createRating(5),
    media: createPortrait('Emily Carter portrait'),
  },
  {
    role: 'Software Engineer',
    name: 'Hannah Lee',
    quote:
      'Shared stories and tokens make onboarding new teammates remarkably fast.',
    company: 'Acme Inc.',
    rating: createRating(5),
    media: createPortrait('Hannah Lee portrait'),
  },
]

const collectionItems: TestimonialItem[] = [
  {
    title: 'Company Creators',
    name: 'Company Creators',
    quote:
      "Free yourself from administrative tasks while you're setting up shop.",
    media: createPortrait('Company creators portrait'),
    action: {
      label: 'Explore Company Creators',
      href: '#company-creators',
    },
  },
  {
    title: 'Self-employed',
    name: 'Self-employed',
    quote:
      'For freelancers and sole proprietors. Because when you fly solo, efficiency matters.',
    media: createPortrait('Self-employed portrait'),
    action: {
      label: 'Explore Self-employed',
      href: '#self-employed',
    },
  },
  {
    title: 'Scaling businesses',
    name: 'Scaling businesses',
    quote:
      'With your books in good order, you can focus on growing your business.',
    media: createPortrait('Scaling businesses portrait'),
    action: {
      label: 'Explore Scaling businesses',
      href: '#scaling-businesses',
    },
  },
]

const gridItems: TestimonialItem[] = [
  {
    quote:
      '"ClearFlow completely changed how we handle client projects. We\'ve cut manual tasks by half!"',
    name: 'Robert Johnson',
    role: 'CEO',
    company: 'Flowpoint',
  },
  {
    quote:
      '"We\'ve eliminated 70% of manual reminders. Payments now come in predictably and we\'re really happy."',
    name: 'Olivia Bennett',
    role: 'Operations Manager',
    company: 'LumaTech',
  },
  {
    quote:
      '"We scaled fast, and ClearFlow kept up effortlessly. Couldn\'t recommend enough. Finally a good platform!"',
    name: 'Daniel Brooks',
    role: 'Head of Sales',
    company: 'NovaEdge',
  },
  {
    quote:
      '"Real-time cashflow forecasting helped us avoid taking on unnecessary credit. The team is satisfied!"',
    name: 'Ethan Cooper',
    role: 'COO',
    company: 'Brightwave',
  },
  {
    quote:
      '"One platform for everything. No more switching between tools. Saved money and time instantly."',
    name: 'Ryan Mitchell',
    role: 'CEO',
    company: 'VectorWorks',
  },
  {
    quote:
      '"Our onboarding process used to take days. With ClearFlow, it\'s down to a few hours, and the experience is 10x smoother."',
    name: 'Chloe Adams',
    role: 'Marketing Lead',
    company: 'BlueOrbit',
  },
]

const cardItems: TestimonialItem[] = [
  {
    quote:
      'From onboarding to ongoing support, Acme Inc. has impressed us every step of the way. The tools are robust, yet easy to use.',
    name: 'Paula Rodriguez',
    role: 'Head of Operations',
    rating: createRating(5),
  },
  {
    quote:
      'I love how seamlessly everything integrates. Our workflows are smoother and our clients have noticed the difference.',
    name: 'Marcus Lee',
    role: 'Senior Business Manager',
    rating: createRating(5),
  },
  {
    quote:
      'The constant updates and improvements show Acme Inc. truly cares about its users. Highly recommended for any growing company.',
    name: 'Vivian Chen',
    role: 'CEO',
    rating: createRating(5),
  },
  {
    quote:
      'Acme Inc. made our project launches less stressful and more organized. The dashboard is a delight to work with each day.',
    name: "Sean O'Malley",
    role: 'Project Coordinator',
    rating: createRating(4),
  },
  {
    quote:
      "The feedback from our own customers has been overwhelmingly positive ever since we switched to Acme's platform.",
    name: 'Linda Kim',
    role: 'Customer Experience Lead',
    rating: createRating(5),
  },
  {
    quote:
      "Powerful features, beautiful UI, and a support team that listens. I can't recommend Acme Inc. highly enough.",
    name: 'Hanna Lee',
    role: 'VP of Marketing',
    rating: createRating(5),
  },
]

const longTestimonials: TestimonialItem[] = cardItems.map((item, index) =>
  index === 0
    ? {
        ...item,
        quote:
          'From onboarding to ongoing support, Acme Inc. has impressed us at every step of the way. The tools are robust yet easy to use, the accessibility details are already handled, and our distributed teams can ship consistent campaign pages without waiting on a design review cycle.',
        name: 'Paula Rodriguez-Sanchez',
        role: 'Head of Operations and Customer Experience',
      }
    : item,
)

export {
  actionIcon,
  brand,
  cardItems,
  closingQuoteIcon,
  collectionItems,
  createPortrait,
  gridItems,
  longTestimonials,
  nextIcon,
  portraitItems,
  previousIcon,
  primaryQuote,
  quoteIcon,
  quoteItem,
  showcaseItems,
}
