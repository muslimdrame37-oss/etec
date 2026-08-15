import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { categoryFeatures, type Product } from "@/data/products"

type Props = {
  category: Product["category"]
}

const ProductFeatures = ({ category }: Props) => {
  const { hero, features } = categoryFeatures[category]

  const heroRef = useRef<HTMLDivElement>(null)

  // L'image s'arrête de bouger pile quand elle est au milieu de l'écran.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "center center"],
  })

  // L'image entre agrandie, coins droits, puis reprend sa taille
  // et ses coins arrondis en arrivant au centre.
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1])
  const borderRadius = useTransform(scrollYProgress, [0, 1], [0, 32])

  return (
    <section className="mt-16 flex flex-col gap-6">
      <div ref={heroRef}>
        <motion.img
          src={hero}
          alt=""
          style={{ scale, borderRadius, transformOrigin: "top" }}
          className="aspect-video w-full object-cover"
        />
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="flex flex-col gap-3">
            <img
              src={feature.image}
              alt={feature.title}
              className="aspect-square w-full rounded-3xl object-cover"
            />
            <h3 className="mt-2 font-heading text-lg font-medium">
              {feature.title}
            </h3>
            <p className="text-sm text-muted-foreground">{feature.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductFeatures
