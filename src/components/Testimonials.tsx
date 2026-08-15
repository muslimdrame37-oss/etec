import { categoryTestimonials, type Product } from "@/data/products"

type Props = {
  category: Product["category"]
}

// Section "What customers are saying" : 3 cartes de témoignages,
// piochées par catégorie dans le Record.
const Testimonials = ({ category }: Props) => {
  const testimonials = categoryTestimonials[category]

  return (
    <section className="mt-20 border-b pb-20">
      {/* En-tête : titre à gauche, intro à droite (comme le template) */}
      <div className="mb-10 grid gap-6 md:grid-cols-2">
        <h2 className="font-heading text-4xl font-semibold">
          What customers <br />
          <span className="text-muted-foreground">are saying</span>
        </h2>
        <p className="self-end text-sm text-muted-foreground md:max-w-sm md:justify-self-end">
          Experience the convenience and satisfaction shared by our thriving
          community of shoppers who trust our ecommerce store for their every
          purchase.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.author}
            className="flex flex-col justify-between gap-6 rounded-4xl bg-muted p-6"
          >
            {/* blockquote/figcaption : le HTML sémantique des citations */}
            <blockquote className="text-sm">{t.quote}</blockquote>
            <figcaption className="text-sm font-medium">{t.author}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
