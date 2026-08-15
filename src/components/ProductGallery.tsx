import { useState } from "react"

import { cn } from "@/lib/utils"

// Le contrat du composant : les données arrivent par PROPS depuis le
// parent (Product.tsx), jamais en important le parent lui-même.
type Props = {
  images: string[]
  name: string
}

const ProductGallery = ({ images, name }: Props) => {
  // State de la galerie : l'INDEX de l'image affichée en grand.
  // Plus besoin de useEffect pour le réinitialiser : le parent nous
  // rend avec key={product.slug}, donc changer de produit = nouveau
  // composant = state repart à 0 tout seul.
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="flex flex-col-reverse gap-5 lg:flex-row">
      {/* Vignettes */}
      <div className="grid w-full grid-cols-4 justify-between gap-3 lg:flex lg:w-24 lg:flex-col">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(i)}
            className={cn(
              "overflow-hidden rounded-2xl transition-opacity hover:opacity-100",
              i === selectedImage ? "ring-2 ring-ring" : "opacity-60"
            )}
          >
            <img
              src={img}
              alt={`${name} — view ${i + 1}`}
              className="aspect-square w-full object-cover"
            />
          </button>
        ))}
      </div>
      {/* Image principale */}
      <div className="min-w-0 flex-1">
        <img
          src={images[selectedImage]}
          alt={name}
          className="aspect-square h-full w-full rounded-4xl object-cover"
        />
      </div>
    </div>
  )
}

export default ProductGallery
