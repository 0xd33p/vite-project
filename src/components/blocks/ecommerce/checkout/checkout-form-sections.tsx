import {
  CheckoutFields,
  CheckoutPaymentMethods,
  CheckoutShippingMethods,
} from './checkout-form'
import type {
  CheckoutFormSection,
  CheckoutPaymentSection,
  CheckoutPaymentStyle,
  CheckoutShippingOptions,
} from './types'

function CheckoutShippingSection({
  shipping,
  baseId,
  shippingOptions,
  selectedShippingId,
  onShippingChange,
}: {
  shipping: CheckoutFormSection
  baseId: string
  shippingOptions?: CheckoutShippingOptions
  selectedShippingId: string
  onShippingChange: (id: string) => void
}) {
  return (
    <div data-slot="checkout-shipping" className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          {shipping.title}
        </h2>
        {shipping.description ? (
          <p className="text-sm text-muted-foreground">
            {shipping.description}
          </p>
        ) : null}
      </div>
      <CheckoutFields
        fields={shipping.fields}
        baseId={`${baseId}-${shipping.id}`}
        columns={shipping.columns}
      />
      {shippingOptions ? (
        <CheckoutShippingMethods
          group={shippingOptions}
          value={selectedShippingId}
          onChange={onShippingChange}
        />
      ) : null}
    </div>
  )
}

function CheckoutPaymentSectionView({
  payment,
  baseId,
  paymentStyle,
  selectedMethodId,
  onMethodChange,
}: {
  payment: CheckoutPaymentSection
  baseId: string
  paymentStyle: CheckoutPaymentStyle
  selectedMethodId: string
  onMethodChange: (id: string) => void
}) {
  return (
    <div data-slot="checkout-payment" className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          {payment.title}
        </h2>
        {payment.description ? (
          <p className="text-sm text-muted-foreground">{payment.description}</p>
        ) : null}
      </div>
      <CheckoutPaymentMethods
        section={payment}
        style={paymentStyle}
        value={selectedMethodId}
        onChange={onMethodChange}
        baseId={baseId}
      />
    </div>
  )
}

export { CheckoutPaymentSectionView, CheckoutShippingSection }
