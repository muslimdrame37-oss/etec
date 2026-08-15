import { Link } from "react-router-dom"
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6"

// Colonnes de liens, pilotées par les données — le pattern habituel.
// FAQ et Blog n'existent pas encore : elles tomberont sur la 404 en
// attendant qu'on crée les pages (elles sont sur la feuille de route).
const linkColumns = [
  {
    heading: "Pages",
    links: [
      { label: "Home", to: "/" },
      { label: "Shop", to: "/shop" },
      { label: "About", to: "/about" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "Contact", to: "/contact" },
      { label: "Product", to: "/shop" },
    ],
  },
]

const socials = [
  { label: "Facebook", icon: FaFacebook, href: "https://facebook.com" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com" },
  { label: "Twitter", icon: FaXTwitter, href: "https://twitter.com" },
]

const Footer = () => {
  return (
    // <footer> : la balise sémantique dédiée — pas un simple <div>.
    <footer className="mx-auto max-w-7xl px-4 pb-6">
      <div className="rounded-4xl bg-gray-100 px-3 py-6 md:px-10">
        <div className="flex items-center justify-center">
          {/* Colonne marque : logo, tagline, réseaux sociaux */}
          <div className="grid items-center gap-8 md:grid-cols-[2fr_1fr_2fr]">
            <div className="flex flex-col gap-4">
              <Link to="/" className="flex w-full justify-center lg:w-24">
                <img src="/etec-logo.png" alt="etec" />
              </Link>
              <p className="border-b pb-4 text-center text-sm text-muted-foreground lg:text-start">
                Selling premium products, designed to elevate your everyday
                experience
              </p>
              <div className="flex justify-center gap-2 lg:justify-normal">
                {socials.map((social) => (
                  // Liens EXTERNES → <a>, pas <Link> : on quitte la SPA.
                  // target="_blank" + rel : nouvel onglet, sans fuite
                  // d'informations vers le site cible (sécurité).
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="rounded-full bg-gray-200 p-3 transition-colors hover:text-muted-foreground"
                  >
                    <social.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Colonnes de liens internes → <Link>, navigation SPA */}
            <div className="flex items-start justify-center gap-20">
              {linkColumns.map((column) => (
                <nav
                  key={column.heading}
                  className="flex flex-col items-center gap-3"
                >
                  <p className="text-sm font-semibold">{column.heading}</p>
                  {column.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="text-sm hover:text-muted-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              ))}
            </div>
            {/* Carte "We are here" du template */}
            <img
              src="https://framerusercontent.com/images/PUBoyXNPzyBAvmIqrRjBvVGFk.png"
              alt="Our location on a map"
              className="w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </div>
      {/* Ligne du bas : copyright + liens légaux */}
      <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          {/* Date dynamique : plus jamais un copyright périmé */}
          {new Date().getFullYear()} © etec — design by{" "}
          <a
            href={"https://www.xarala.co/dashboard/student/portfolio"}
            target="_blank"
            rel="noreferrer"
            className="font-semibold"
          >
            Muslim Drame
          </a>
        </p>
        <div className="flex gap-5">
          <Link to="/faq" className="hover:text-foreground">
            Terms & conditions
          </Link>
          <Link to="/faq" className="hover:text-foreground">
            Cookies
          </Link>
          <Link to="/faq" className="hover:text-foreground">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
