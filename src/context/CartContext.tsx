import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react"

import { type Product } from "@/data/products"

export type CartItem = {
  product: Product
  quantity: number
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product }
  | { type: "REMOVE_ITEM"; slug: string }
  | { type: "SET_QUANTITY"; slug: string; quantity: number }
  | { type: "CLEAR" }

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD_ITEM": {
      const existProduct = items.some(
        (item) => item.product.slug === action.product.slug
      )

      if (!existProduct) {
        return [...items, { product: action.product, quantity: 1 }]
      }

      const newItems = items.map((item) => {
        if (item.product.slug === action.product.slug) {
          return { ...item, quantity: item.quantity + 1 }
        }

        return item
      })

      return newItems
    }

    case "REMOVE_ITEM": {
      const rest = items.filter((item) => item.product.slug !== action.slug)

      return rest
    }

    case "SET_QUANTITY": {
      if (action.quantity <= 0) {
        return items.filter((item) => item.product.slug !== action.slug)
      }

      const newValue = items.map((item) => {
        if (item.product.slug === action.slug) {
          return { ...item, quantity: action.quantity }
        } else {
          return item
        }
      })
      return newValue
    }

    case "CLEAR":
      return []
  }
}

type CartContextValue = {
  items: CartItem[]
  dispatch: Dispatch<CartAction>
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  function chargerPanier() {
    const panier = localStorage.getItem("items")
    if (panier === null) {
      return []
    }
    return JSON.parse(panier)
  }
  const [items, dispatch] = useReducer(cartReducer, chargerPanier())

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items))
  }, [items])

  return (
    <CartContext.Provider value={{ items, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

// Le garde-fou jette une erreur lisible si on appelle useCart hors du Provider.
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart doit être utilisé sous <CartProvider>")
  }
  return ctx
}
