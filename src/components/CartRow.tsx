import { Minus, Plus, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"

import { type Product } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Composant PRÉSENTATIONNEL : il ne connaît ni le contexte, ni dispatch.
// Il reçoit ce qu'il doit afficher et des fonctions à appeler au clic.
// C'est le parent (la page Panier) qui décide ce que font ces fonctions.
type Props = {
  product: Product
  quantity: number
  onIncrease: () => void
  onDecrease: () => void
  onRemove: () => void
}

const CartRow = ({
  product,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}: Props) => {
  return (
    <li className="flex w-full flex-wrap items-center justify-center gap-6 border-b border-border/50 py-6 lg:flex-nowrap">
      {/* Image + Nom + catégorie + prix unitaire */}
      <div className="flex w-full items-start lg:items-center">
        <Link
          to={`/shop/${product.slug}`}
          className="shrink-0 px-6 transition-transform duration-200 hover:scale-105"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="size-24 rounded-2xl object-cover"
          />
        </Link>

        <div className="flex min-w-0 flex-col justify-start lg:justify-center gap-4 lg:flex-1">
          <Link to={`/shop/${product.slug}`}>
            <p className="truncate text-lg hover:underline">{product.name}</p>
          </Link>
          <div>
            <p className="text-md text-gray-500 capitalize">
              {product.category}
            </p>
            <p className="text-md mt-1 text-gray-500 sm:hidden">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>

        <p className="text-md hidden w-28 text-right text-gray-500 sm:block">
          {formatPrice(product.price)}
        </p>
      </div>

      {/* Sélecteur de quantité + montant total + poubelle */}
      <div className="flex w-full items-center justify-between px-6">
        <div className="flex items-center gap-1 rounded-full border border-border/50 p-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-8 rounded-full"
            onClick={onDecrease}
            aria-label={`Decrease quantity of ${product.name}`}
          >
            <Minus className="size-4" />
          </Button>

          <span className="w-8 text-center tabular-nums" aria-live="polite">
            {quantity}
          </span>

          <Button
            variant="ghost"
            size="icon"
            className="size-8 rounded-full"
            onClick={onIncrease}
            aria-label={`Increase quantity of ${product.name}`}
          >
            <Plus className="size-4" />
          </Button>
        </div>

        <p className="w-28 text-right text-lg tabular-nums">
          {formatPrice(product.price * quantity)}
        </p>

        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full text-gray-500 hover:text-destructive"
          onClick={onRemove}
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    </li>
  )
}

export default CartRow
