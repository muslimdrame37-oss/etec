import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { categoryFeatures, type Product } from "@/data/products"

type Props = {
  category: Product["category"]
}

// Section "features" : grande image lifestyle + 3 blocs image/titre/texte.
// Le contenu dépend de la catégorie → on le pioche dans le Record.
const ProductFeatures = ({ category }: Props) => {
  const { hero, features } = categoryFeatures[category]

  // useRef : une "étiquette" posée sur un élément du DOM réel, pour que
  // useScroll sache QUEL élément surveiller. Contrairement au state,
  // changer une ref ne re-rend pas le composant.
  const heroRef = useRef<HTMLDivElement>(null)

  // scrollYProgress : un nombre qui va de 0 à 1 pendant que le hero
  // traverse le viewport. offset = les bornes de cette progression :
  // ["start end", "center center"] = de "le haut du hero touche le bas
  // de l'écran" (0) jusqu'à "le centre du hero atteint le centre de
  // l'écran" (1). En remontant, la valeur redescend — d'où l'effet
  // réversible que tu as observé sur le template.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "center center"],
  })

  // useTransform : interpole la progression vers nos valeurs visuelles.
  // Progression 0 (le hero entre en bas de l'écran) → scale 1.1, coins
  // droits : l'image déborde en pleine largeur. Progression 1 (il monte
  // vers le centre) → scale 1, coins arrondis : elle se range dans le
  // conteneur. En remontant, le calcul s'inverse tout seul.
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1])
  const borderRadius = useTransform(scrollYProgress, [0, 1], [0, 32])

  return (
    <section className="mt-16 flex flex-col gap-6">
      {/* Image lifestyle : motion.img = un <img> qui accepte des valeurs
          animées dans style. Pas de re-render à chaque pixel scrollé —
          motion écrit directement dans le DOM, c'est très performant. */}
      <div ref={heroRef}>
        {/* transformOrigin "top" : le haut reste ancré, la croissance
            part vers le bas et les côtés — pas de chevauchement avec
            la section au-dessus. */}
        <motion.img
          src={hero}
          alt=""
          style={{ scale, borderRadius, transformOrigin: "top" }}
          className="aspect-video w-full object-cover"
        />
      </div>

      {/* Les 3 blocs de mise en avant */}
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
