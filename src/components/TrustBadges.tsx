import { ShippingInfo } from "@/data/products"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
}

// Bande de réassurance (trust badges), réutilisée sur la page produit
// et la page About. Les données viennent de ShippingInfo (data/products).
const TrustBadges = ({ className }: Props) => {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center rounded-2xl bg-gray-100/80 py-15",
        className
      )}
    >
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
        {ShippingInfo.map((info) => (
          <div key={info.title} className="flex items-center gap-3">
            <div className="rounded-md bg-white px-4 py-4">
              <info.icon />
            </div>
            <div>
              <div className="font-semibold">{info.title}</div>
              <div>{info.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrustBadges
