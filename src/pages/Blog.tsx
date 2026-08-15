import { Link } from "react-router-dom"

import Newsletter from "@/components/Newsletter"
import { articles } from "@/data/articles"

// La liste du blog — structurellement identique à Shop : des données,
// un map, des cartes qui lient vers /blog/:slug.
const Blog = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="font-heading text-6xl font-semibold">Blog</h1>
      <p className="mt-6 text-muted-foreground">
        Stay informed with our bite-sized articles.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {articles.map((article) => (
          <Link
            key={article.slug}
            to={`/blog/${article.slug}`}
            className="group flex flex-col gap-4"
          >
            <img
              src={article.image}
              alt={article.title}
              className="aspect-4/3 w-full rounded-4xl object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <p className="max-w-xs font-medium">{article.title}</p>
            <p className="-mt-2 text-sm text-muted-foreground">
              {article.date}
            </p>
          </Link>
        ))}
      </div>

      <Newsletter />
    </div>
  )
}

export default Blog
