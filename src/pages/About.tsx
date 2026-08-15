import { Link } from "react-router-dom"

import Newsletter from "@/components/Newsletter"
import TrustBadges from "@/components/TrustBadges"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Les 3 valeurs de la marque (images du template) — données + map,
// le pattern habituel.
const values = [
  {
    title: "Exclusive Range",
    text: "Immerse yourself in our meticulously curated selection, backed by over 20 years of industry experience.",
    image:
      "https://framerusercontent.com/images/MiV5wfTsEZQAcSVaX1laZOZkQc.jpg",
  },
  {
    title: "Enduring Innovation",
    text: "Our products transcend fleeting trends, embodying timeless innovation that ensures they remain relevant and cutting-edge for years.",
    image:
      "https://framerusercontent.com/images/7IKyhgRDZPO1UJciT7DCqhB6lo.jpg",
  },
  {
    title: "Ethical Sourcing",
    text: "Shop with confidence knowing that our products are sourced from reputable factories worldwide, adhering to stringent compliance standards.",
    image:
      "https://framerusercontent.com/images/4WDC0QNCxFeWMJczI7Vj0MpK6M.jpg",
  },
]

const About = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* ── Hero : titre 2 lignes + intro ──────────────────────────── */}
      <section>
        <h1 className="max-w-2xl font-heading text-5xl font-semibold leading-tight md:text-5xl">
          Accessible excellence: <br />
          Perfect tech for everyone!
        </h1>
        <p className="mt-6 max-w-lg text-sm text-muted-foreground">
          With over two decades of expertise, we've meticulously crafted
          collections that epitomize enduring quality and technological
          innovation, catering to the diverse needs of our clients.
        </p>
      </section>

      {/* ── Grande image d'ambiance ────────────────────────────────── */}
      <img
        src="https://framerusercontent.com/images/kd4S5H00asijIiOte7mbOgIxBGA.jpg"
        alt="Premium tech products on a desk"
        className="mt-10 aspect-video w-full rounded-4xl object-cover"
      />

      {/* ── Trust badges : composant partagé avec la page produit ──── */}
      <TrustBadges className="mt-10" />

      {/* ── Les 3 valeurs ──────────────────────────────────────────── */}
      <section className="mt-20 grid gap-8 md:grid-cols-3">
        {values.map((value) => (
          <div key={value.title} className="flex flex-col gap-3">
            <img
              src={value.image}
              alt={value.title}
              className="aspect-square w-full rounded-3xl object-cover"
            />
            <h3 className="mt-2 font-heading text-lg font-medium">
              {value.title}
            </h3>
            <p className="text-sm text-muted-foreground">{value.text}</p>
          </div>
        ))}
      </section>

      {/* ── Premium Tech Selection : image gauche, texte droite ────── */}
      <section className="mt-20 grid items-center gap-10 md:grid-cols-2">
        <img
          src="https://framerusercontent.com/images/vQAxeXQWUx7aC8ULw9roRgdzE.jpg"
          alt="Laptop on a clean desk"
          className="aspect-4/3 w-full rounded-4xl object-cover"
        />
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-3xl font-semibold">
            Premium Tech Selection
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Our pursuit of excellence involves extensive exploration of
            top-tier factories globally, ensuring our tech lineup mirrors the
            standards upheld by renowned brands. We forge strong partnerships
            with these facilities, prioritizing factors like sustainability and
            ethical production practices.
          </p>
          <Link to="/shop" className={cn(buttonVariants())}>
            Check our store
          </Link>
        </div>
      </section>

      {/* ── Timeless Tech Solutions : texte gauche, image droite ───── */}
      <section className="mt-20 grid items-center gap-10 md:grid-cols-2">
        {/* Sur mobile, l'image passe AU-DESSUS du texte grâce à order :
            l'ordre DOM (texte d'abord) sert le desktop, order-first
            mobile sert la lecture. */}
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-3xl font-semibold">
            Timeless Tech Solutions
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            At Etec, we eschew passing trends in favor of enduring value and
            utility. Our commitment? To offer tech solutions that seamlessly
            integrate into your life, promising years of reliable performance
            and timeless appeal.
          </p>
          <Link to="/blog" className={cn(buttonVariants())}>
            Check our blog
          </Link>
        </div>
        <img
          src="https://framerusercontent.com/images/5wWlzdU1I5v8dJZjHkXQ0jK0Nf0.jpg"
          alt="Workspace with monitor reading DO MORE"
          className="order-first aspect-4/3 w-full rounded-4xl object-cover md:order-0"
        />
      </section>

      {/* ── Newsletter (composant partagé) ─────────────────────────── */}
      <Newsletter />
    </div>
  )
}

export default About
