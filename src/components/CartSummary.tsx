import { formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Présentationnel lui aussi : le total arrive tout calculé par props.
// La livraison est offerte au-dessus de FREE_SHIPPING_FROM.
const FREE_SHIPPING_FROM = 500

type Props = {
  subtotal: number
}

const CartSummary = ({ subtotal }: Props) => {
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : 15
  const total = subtotal + shipping

  return (
    <aside className="h-fit rounded-3xl border border-border/50 bg-card p-6">
      <h2 className="text-xl">Order summary</h2>

      <dl className="mt-6 space-y-3 text-md">
        <div className="flex items-center justify-between">
          <dt className="text-gray-500">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-gray-500">Shipping</dt>
          <dd className="tabular-nums">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </dd>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-4 text-lg">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>

      {shipping > 0 && (
        <p className="mt-4 text-md text-gray-500">
          Plus que {formatPrice(FREE_SHIPPING_FROM - subtotal)} pour la
          livraison offerte.
        </p>
      )}

      <Button className="mt-6 w-full rounded-full" size="lg">
        Checkout
      </Button>

      <p className="mt-3 text-center text-md text-gray-500">
        Taxes calculées à l'étape suivante.
      </p>
    </aside>
  )
}

export default CartSummary
