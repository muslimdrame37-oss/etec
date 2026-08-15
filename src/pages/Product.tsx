import { Link, useParams } from "react-router-dom"
import { useCart } from "@/context/CartContext"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  categoryDescriptions,
  productInfos,
  products,
  ShippingInfo,
} from "@/data/products"
import { formatPrice } from "@/lib/utils"
import NotFound from "@/pages/NotFound"
import { ArrowRight, DotIcon } from "lucide-react"
import SupportForm from "@/components/SupportForm"
import ProductFeatures from "@/components/ProductFeatures"
import Testimonials from "@/components/Testimonials"
import ProductCard from "@/components/ProductCard"
import Newsletter from "@/components/Newsletter"
import ProductGallery from "@/components/ProductGallery"

const Product = () => {
  // 1. L'URL est notre source de vérité : /shop/:slug → { slug: "..." }
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug)

  const { dispatch } = useCart()

  // 3. Garde-fou : find() retourne undefined si aucun slug ne matche.
  //    Les hooks restent TOUJOURS avant ce return — règle des hooks.
  if (!product) {
    return <NotFound />
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Fil d'ariane shadcn. La prop render (Base UI) remplace le <a>
          par défaut par notre <Link> SPA — pas de rechargement de page. */}
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/">Home</Link>} />
          </BreadcrumbItem>
          <DotIcon className="text-gray-300" />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/shop">Store</Link>} />
          </BreadcrumbItem>
          <DotIcon className="text-gray-300" />
          <BreadcrumbItem>
            {/* La page courante : pas un lien, aria-current="page" */}
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* ── Colonne gauche : la galerie ─────────────────────────── */}
        <ProductGallery
          key={product.slug}
          images={product.images}
          name={product.name}
        />

        {/* ── Colonne droite : les infos ──────────────────────────── */}
        <div className="flex flex-col gap-6">
          <h1 className="font-heading text-4xl font-semibold">
            {product.name}
          </h1>

          <p className="text-muted-foreground">
            {categoryDescriptions[product.category]}
          </p>

          <p className="text-3xl font-semibold">{formatPrice(product.price)}</p>

          {/* Inerte pour l'instant — prendra vie à la mission panier. */}
          <Button
            size="lg"
            className="w-full"
            onClick={() => dispatch({ type: "ADD_ITEM", product })}
          >
            Add to cart
          </Button>

          <div className="flex flex-col gap-2 border-t border-border pt-6 text-center text-sm text-muted-foreground">
            <p>Estimate delivery times: 3-6 days (International)</p>
            <p>Return within 45 days of purchase. Taxes are non-refundable.</p>
          </div>
          {productInfos.map((info) => (
            <Dialog key={info.title}>
              <DialogTrigger className="flex w-full items-center justify-between border-b border-border py-4 text-sm hover:text-muted-foreground">
                <div className="flex items-center justify-start gap-2">
                  <info.icon />
                  {info.title}
                </div>
                <ArrowRight className="size-4" />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 border-b border-border pb-4">
                    <info.icon className="size-5" />
                    {info.title}
                  </DialogTitle>
                  {info.title === "Support" ? (
                    <SupportForm />
                  ) : (
                    <DialogDescription>{info.content}</DialogDescription>
                  )}
                </DialogHeader>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
      <div className="mt-15 flex w-full items-center justify-around rounded-2xl bg-gray-100/80 py-15">
        {ShippingInfo.map((info, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="rounded-md bg-white px-4 py-4">
              <info.icon />
            </div>
            <div className="">
              <div className="font-semibold">{info.title}</div>
              <div>{info.text}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Features par catégorie : image lifestyle + 3 blocs */}
      <ProductFeatures category={product.category} />

      {/* Témoignages clients, également par catégorie */}
      <Testimonials category={product.category} />

      {/* ← ta mission : la section Related Products viendra ici */}
      <section className="mt-20">
        <h2 className="font-heading text-4xl font-semibold">
          Related Products
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {relatedProducts.map((related) => (
            <ProductCard key={related.slug} product={related} />
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  )
}

export default Product
