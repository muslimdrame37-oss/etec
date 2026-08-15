import { type Product } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import { Link } from "react-router-dom"

type Props = {
  product: Product
}

const ProductCard = ({ product }: Props) => {
  return (
    <div>
      <Link
        to={`/shop/${product.slug}`}
        className="transition-transform duration-200 hover:scale-106"
      >
        <div className="relative">
          {/* Badge "Featured" du template, seulement si le
                        produit l'est — rendu conditionnel avec && */}
          {product.featured && (
            <span className="text-md absolute top-4 left-4 rounded-full border border-gray-500 bg-background px-3">
              Featured
            </span>
          )}
          <img
            src={product.images[0]}
            alt={product.name}
            className="rounded-3xl"
          />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg">{product.name}</p>
          <p className="text-md text-gray-500">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
