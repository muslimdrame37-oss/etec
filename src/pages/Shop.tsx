import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Search } from "lucide-react"

import CategoryButton from "@/components/CategoryButton"
import ProductCard from "@/components/ProductCard"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/utils"

const categories = [
  "All products",
  "headphones",
  "displays",
  "watches",
  "phones",
] as const

const Shop = () => {
  // La catégorie vient de l'URL (partageable, F5 conserve le filtre).
  const { slug } = useParams()
  const category = slug ?? "All products"
  const navigate = useNavigate()

  // La recherche est un état local et éphémère → useState.
  const [search, setSearch] = useState("")

  // Filtrage de la grille : par catégorie (comme avant).
  const filtered =
    category === "All products"
      ? products
      : products.filter((p) => p.category === category)

  // Résultats de la recherche dans la modale : par nom.
  // includes("") est toujours vrai → si la barre est vide, on n'affiche
  // rien (on préfère ne rien montrer tant que l'utilisateur n'a pas tapé).
  const searchResults = search.trim()
    ? products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : []

  return (
    <div>
      <div className="mx-auto mt-25 flex max-w-7xl flex-col items-start justify-between py-4">
        <div className="flex flex-col gap-4">
          <h2 className="text-6xl font-semibold">Shop</h2>
          <p className="text-lg">
            Check out our full collection of products tailored to your needs
          </p>
        </div>

        <div className="mt-6 flex w-full items-center justify-between gap-4">
          <div className="flex items-start justify-center gap-4">
            {categories.map((cat) => (
              <CategoryButton
                key={cat}
                category={cat}
                isActive={category === cat}
                onSelect={() =>
                  navigate(cat === "All products" ? "/shop" : `/shop/${cat}`)
                }
              />
            ))}
          </div>

          {/* La recherche s'ouvre en modale, comme les dialogs produit.
              Le DialogTrigger = la loupe cliquable. */}
          <Dialog>
            <DialogTrigger
              aria-label="Search"
              className="cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <Search />
            </DialogTrigger>
            <DialogContent>
              {/* Champ contrôlé : value + onChange, la source de vérité
                  est le state search. */}
              <Input
                type="text"
                placeholder="Type a product name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />

              {/* Résultats en direct : chaque frappe re-filtre et re-rend.
                  Un <Link> par résultat ferme la modale (navigation SPA)
                  et mène à la page produit. */}
              <div className="flex max-h-72 flex-col gap-2 overflow-y-auto">
                {searchResults.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/shop/${product.slug}`}
                    className="flex items-center gap-3 rounded-2xl p-2 hover:bg-muted"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="size-12 rounded-xl object-cover"
                    />
                    <span className="flex-1 text-sm">{product.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {formatPrice(product.price)}
                    </span>
                  </Link>
                ))}

                {/* Message si on a tapé quelque chose sans résultat */}
                {search.trim() && searchResults.length === 0 && (
                  <p className="py-4 text-center text-sm text-muted-foreground">
                    No product matches "{search}".
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-5 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Shop
