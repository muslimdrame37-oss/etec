import CartRow from "@/components/CartRow"
import { useCart } from "@/context/CartContext"
import { formatPrice } from "@/lib/utils"
import { Link } from "react-router-dom"

const Panier = () => {
  const { items, dispatch } = useCart()
  if (items.length === 0)
    return (
      <p className="my-20 flex items-center justify-center text-2xl">
        Your cart is empty.
      </p>
    )

  const total = items.reduce((cumul, item) => {
    return cumul + item.product.price * item.quantity
  }, 0)
  return (
    <>
      <ul className="mx-auto mt-10 max-w-7xl lg:mt-20">
        {items.map((item) => (
          <CartRow
            key={item.product.slug}
            product={item.product}
            quantity={item.quantity}
            onIncrease={() =>
              dispatch({ type: "ADD_ITEM", product: item.product })
            }
            onRemove={() =>
              dispatch({ type: "REMOVE_ITEM", slug: item.product.slug })
            }
            onDecrease={() =>
              dispatch({
                type: "SET_QUANTITY",
                slug: item.product.slug,
                quantity: item.quantity - 1,
              })
            }
          />
        ))}
      </ul>
      <div className="mx-auto my-10 flex max-w-7xl items-center justify-between gap-2 border bg-gray-100 px-6 py-5 text-lg font-bold lg:justify-end lg:border-none lg:bg-transparent">
        <p>Total:</p> <span>{formatPrice(total)}</span>
      </div>
      <div className="mx-auto flex max-w-7xl justify-center px-6">
        <Link
          to="/commande"
          className="mb-10 flex w-sm items-center justify-center rounded-2xl bg-black py-3 text-xl font-bold text-white hover:bg-gray-600"
        >
          Order
        </Link>
      </div>
    </>
  )
}

export default Panier
