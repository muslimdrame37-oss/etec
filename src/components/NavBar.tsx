import { Link, NavLink } from "react-router-dom"
import { Menu, ShoppingCart, X } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/CartContext"
import { useState } from "react"

const links = [
  { to: "/shop", label: "All products" },
  { to: "/about", label: "About us" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
]

const NavBar = () => {
  const { items } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between py-4 pr-4">
        <Link to="/" className="w-30 font-heading">
          <img src="/etec-logo.png" alt="logo-etec" />
        </Link>

        {/* Liens de navigation : NavLink sait si sa route est active */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "rounded-3xl px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  isActive && "bg-muted text-foreground"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/panier"
            aria-label="Cart"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "relative"
            )}
          >
            <ShoppingCart />
            {items.length > 0 && (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {items.length}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden",
              "lg:flex"
            )}
          >
            Login
          </Link>

          <button
            type="button"
            className="cursor-pointer lg:hidden"
            aria-label="Mobile menu"
            onClick={() => setIsMenuOpen(!isMenuOpen ? true : false)}
          >
            {isMenuOpen ? (
              <X className="bg-muted text-muted-foreground hover:text-foreground" />
            ) : (
              <Menu className="bg-muted text-muted-foreground hover:text-foreground" />
            )}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="flex w-full flex-col items-center justify-center border-t py-6 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMenuOpen(false)}
              className="w-full rounded-3xl px-3 py-3 text-center text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <div className="my-4 h-px w-full bg-border/50" />
          <NavLink
            to="/login"
            onClick={() => setIsMenuOpen(false)}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Login
          </NavLink>
        </div>
      )}
    </header>
  )
}

export default NavBar
