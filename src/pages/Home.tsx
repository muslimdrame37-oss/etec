import { Link } from "react-router-dom"

import Newsletter from "@/components/Newsletter"
import ProductCard from "@/components/ProductCard"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { products } from "@/data/products"

// Les 3 articles du template (vignettes du CDN Framer). Le blog n'existe
// pas encore chez nous : les cartes pointent vers /blog (404 en attendant).
const articles = [
  {
    title: "The Future of Wearable Tech: Trends and Innovations to Watch",
    image:
      "https://framerusercontent.com/images/4albnHYE88QncxbZbQd4TAJZ8sY.jpg",
    to: "/blog",
  },
  {
    title: "The Rise of Smart Home Devices: Transforming the Way We Live",
    image: "https://framerusercontent.com/images/w8U0qeGPnEraHS19zHSqO4o34.jpg",
    to: "/blog",
  },
  {
    title: "Gaming Gadgets: Revolutionizing Entertainment and Beyond",
    image:
      "https://framerusercontent.com/images/0qM9Ztm4HZhZHt8vNXGofUBQf2w.jpg",
    to: "/blog",
  },
]

const Home = () => {
  // Dérivé des données, pas de state : cette liste ne change jamais.
  const featuredProducts = products.filter((p) => p.featured)

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* ── Hero : texte à gauche, CTA à droite, PAS d'image ───────── */}
      <section>
        <h1 className="max-w-2xl font-heading text-5xl leading-tight font-semibold md:text-5xl">
          Elevate your lifestyle <br />
          with premium essentials.
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-md max-w-sm text-muted-foreground">
            Elevate your daily routine with our meticulously selected premium
            goods and curated essentials.
          </p>
          <Link
            to="/shop"
            className="rounded-full border border-gray-500 px-8 py-4"
          >
            Browse all products
          </Link>
        </div>
      </section>

      {/* ── Produits featured, juste sous le hero ─────────────────── */}
      <section className="mt-16">
        <div className="grid gap-5 md:grid-cols-3">
          {featuredProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ── Browse by categories : mosaïque asymétrique ───────────── */}
      <section className="mt-24">
        <h2 className="font-heading text-4xl font-semibold">
          Browse by categories
        </h2>
        <p className="mt-4 max-w-sm text-sm text-muted-foreground">
          Explore our diverse range of categories tailored to meet your specific
          needs and interests.
        </p>

        {/* 2 colonnes : la carte "All products" occupe les 2 rangées
            de gauche (lg:row-span-2), la droite empile Displays puis
            le duo Headphones/Phones. */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* All products — grande carte verticale */}
          <Link
            to="/shop"
            className="flex flex-col gap-6 rounded-4xl bg-muted transition-colors hover:bg-muted/70 lg:row-span-2"
          >
            <h3 className="mt-8 ml-8 font-heading text-2xl font-medium">
              All products
            </h3>
            <p className="ml-8 max-w-sm text-sm text-muted-foreground">
              Discover endless possibilities with our All Products category.
              Shop now for everything you need in one convenient place.
            </p>
            <span
              className={cn(
                buttonVariants({ variant: "outline" }),
                "ml-8 w-fit bg-background"
              )}
            >
              Browse all products
            </span>
            <img
              src="https://framerusercontent.com/images/yD047Kl5EbewEFW5RyrRcTsrA.png"
              alt="Watches collection"
              className="mt-auto w-full rounded-3xl object-cover"
            />
          </Link>

          {/* Displays — carte large : texte à gauche, image à droite */}
          <div className="flex flex-col items-center gap-6 rounded-4xl bg-muted p-8 transition-colors hover:bg-muted/70 md:flex-row">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-2xl font-medium">Displays</h3>
              <p className="text-sm text-muted-foreground">
                Experience crystal-clear clarity and vibrant visuals with our
                Displays.
              </p>
              <Link
                to={"/shop/displays"}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-15 w-fit bg-background"
                )}
              >
                Check displays
              </Link>
            </div>
            <img
              src="/laptop_noir.png"
              alt="Laptop display"
              className="w-full rounded-3xl object-cover md:w-1/2"
            />
          </div>

          {/* Duo Headphones / Phones : image + étiquette pilule */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "Headphones",
                image: "/Headphones-w96c.avif",
              },
              {
                title: "Phones",
                image: "/2iphones.png",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="relative overflow-hidden rounded-4xl bg-muted p-6 transition-colors hover:bg-muted/70"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="aspect-square w-full object-cover"
                />
                <Link
                  to="/shop"
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-background px-8 py-4"
                >
                  {card.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our articles and news ──────────────────────────────────── */}
      <section className="mt-24">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-4xl font-semibold">
            Our articles and news
          </h2>
          <Link
            to="/blog"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Check all
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.title}
              to={article.to}
              className="group flex flex-col gap-4"
            >
              <img
                src={article.image}
                alt={article.title}
                className="aspect-4/3 w-full rounded-4xl object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <p className="max-w-xs font-medium">{article.title}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Newsletter (composant partagé) ─────────────────────────── */}
      <Newsletter />
    </div>
  )
}

export default Home
