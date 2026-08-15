import { Link, useParams } from "react-router-dom"
import Newsletter from "@/components/Newsletter"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { articles } from "@/data/articles"
import NotFound from "@/pages/NotFound"
import { DotIcon } from "lucide-react"

// La page article — le MÊME circuit que Product.tsx :
// useParams → find → garde-fou → affichage.
const BlogPost = () => {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return <NotFound />
  }

  // Les 2 autres articles pour la section "Check out other items"
  // — le même filtre que relatedProducts.
  const otherArticles = articles.filter((a) => a.slug !== article.slug)

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Fil d'ariane : Home / Blog / titre */}
      <Breadcrumb className="mb-8 flex items-center justify-center">
        <BreadcrumbList className="text-[0.7rem] lg:text-sm">
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/">Home</Link>} />
          </BreadcrumbItem>
          <DotIcon className="text-gray-300" />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/blog">Blog</Link>} />
          </BreadcrumbItem>
          <DotIcon className="text-gray-300" />
          <BreadcrumbItem>
            <BreadcrumbPage>{article.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* ── En-tête de l'article ───────────────────────────────────── */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-heading text-4xl leading-tight font-semibold md:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">{article.date}</p>
      </div>

      <img
        src={article.image}
        alt={article.title}
        className="mt-10 aspect-video w-full rounded-4xl object-cover"
      />

      {/* ── Corps de l'article : intro + sections mappées ──────────── */}
      <article className="mx-auto mt-12 flex w-full flex-col gap-8 rounded-2xl bg-gray-100 px-10 py-10 lg:px-50">
        <p className="text-muted-foreground">{article.intro}</p>
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-heading text-xl font-semibold">
              {section.heading}
            </h2>
            <p className="mt-3 text-muted-foreground">{section.text}</p>
          </section>
        ))}
      </article>

      {/* ── Les autres articles ────────────────────────────────────── */}
      <section className="mt-20">
        <h2 className="font-heading text-3xl font-semibold">
          Check out other <br />
          <span className="text-muted-foreground">items from our blog</span>
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {otherArticles.map((other) => (
            <Link
              key={other.slug}
              to={`/blog/${other.slug}`}
              className="group flex flex-col gap-4"
            >
              <img
                src={other.image}
                alt={other.title}
                className="aspect-video w-full rounded-4xl object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <p className="max-w-sm font-medium">{other.title}</p>
              <p className="-mt-2 text-sm text-muted-foreground">
                {other.date}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  )
}

export default BlogPost
