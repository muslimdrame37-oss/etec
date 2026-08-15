import { useState } from "react"

import { cn } from "@/lib/utils"

type Props = {
  images: string[]
  name: string
}

const ProductGallery = ({ images, name }: Props) => {
  // Aucun reset nécessaire : le parent nous rend avec key={product.slug},
  // donc changer de produit remonte un composant neuf.
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="flex flex-col-reverse gap-5 lg:flex-row">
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
