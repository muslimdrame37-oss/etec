import { useParams } from "react-router-dom"

import Product from "@/pages/Product"
import Shop from "@/pages/Shop"

// Les segments d'URL réservés aux catégories. Tout autre segment
// est considéré comme un slug produit.
const shopCategories = ["headphones", "displays", "watches", "phones"]

// L'AIGUILLEUR : /shop/phones et /shop/edisplay-xg ont la même forme,
// le routeur ne peut pas les distinguer. Ce composant regarde le
// segment et rend la bonne page — c'est nous qui levons l'ambiguïté.
const ShopRouter = () => {
  const { slug } = useParams()

  // /shop tout court (pas de segment) ou catégorie connue → boutique
  if (!slug || shopCategories.includes(slug)) {
    return <Shop />
  }

  // Sinon : c'est un produit
  return <Product />
}

export default ShopRouter
