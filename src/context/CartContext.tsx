import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react"

import { type Product } from "@/data/products"

// Un article du panier : le produit complet + sa quantité.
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

// ─── LA PLOMBERIE (boilerplate, à lire une fois) ──────────────────
type CartContextValue = {
  items: CartItem[]
  dispatch: Dispatch<CartAction>
}

// Le contexte : le "canal" dans lequel le Provider diffusera le panier.
const CartContext = createContext<CartContextValue | null>(null)

// Le Provider : comme BrowserRouter, il enveloppe l'app et rend
// { items, dispatch } accessible à TOUT composant en dessous.
export function CartProvider({ children }: { children: ReactNode }) {
  function chargerPanier() {
    const panier = localStorage.getItem("items")
    if (panier === null) {
      return []
    }
    return JSON.parse(panier)
  }
  // useReducer : le cousin de useState pour les states à logique
  // riche. [état, fonction-pour-envoyer-des-actions]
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

// Le hook maison : chaque composant fera `const { items, dispatch } = useCart()`.
// Le garde-fou jette une erreur claire si on l'utilise hors Provider.
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart doit être utilisé sous <CartProvider>")
  }
  return ctx
}
