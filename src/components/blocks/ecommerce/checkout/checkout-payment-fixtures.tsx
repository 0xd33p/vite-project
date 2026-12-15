import type { CheckoutPaymentSection } from './checkout'

const paymentSection: CheckoutPaymentSection = {
  id: 'payment',
  title: 'Payment',
  defaultValue: 'card',
  columns: 2,
  methods: [
    {
      id: 'card',
      label: 'Credit card',
      fields: [
        {
          name: 'card-name',
          label: 'Name on card',
          placeholder: 'John Doe',
          autoComplete: 'cc-name',
          span: 2,
        },
        {
          name: 'card-number',
          label: 'Card Number',
          placeholder: '1234 1234 1234 1234',
          autoComplete: 'cc-number',
          span: 2,
        },
        {
          name: 'expiry',
          label: 'Expiry',
          placeholder: 'MM/YY',
          autoComplete: 'cc-exp',
        },
        {
          name: 'cvc',
          label: 'CVC',
          placeholder: '123',
          autoComplete: 'cc-csc',
        },
      ],
    },
    {
      id: 'paypal',
      label: 'PayPal',
      fields: [
        {
          name: 'paypal-email',
          label: 'PayPal email',
          type: 'email',
          placeholder: 'you@example.com',
          autoComplete: 'email',
          span: 2,
        },
      ],
    },
    { id: 'bank', label: 'Bank transfer' },
  ],
}

const paymentSectionThreeColumns: CheckoutPaymentSection = {
  ...paymentSection,
  columns: 3,
  methods: [
    {
      id: 'card',
      label: 'Credit card',
      fields: [
        {
          name: 'card-name',
          label: 'Name on Card',
          placeholder: 'John Doe',
          autoComplete: 'cc-name',
          span: 3,
        },
        {
          name: 'card-number',
          label: 'Card Number',
          placeholder: '1234 5678 9012 3456',
          autoComplete: 'cc-number',
          span: 3,
        },
        {
          name: 'month',
          label: 'Month',
          placeholder: 'MM',
          autoComplete: 'cc-exp-month',
        },
        {
          name: 'year',
          label: 'Year',
          placeholder: 'YYYY',
          autoComplete: 'cc-exp-year',
        },
        {
          name: 'cvc',
          label: 'CVC',
          placeholder: '123',
          autoComplete: 'cc-csc',
        },
      ],
    },
    { id: 'paypal', label: 'PayPal' },
    { id: 'bank', label: 'Bank transfer' },
  ],
}

export { paymentSection, paymentSectionThreeColumns }
