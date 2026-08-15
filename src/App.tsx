import { Route, Routes } from "react-router-dom"

import About from "./pages/About"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Blog from "./pages/Blog"
import BlogPost from "./pages/BlogPost"
import FAQ from "./pages/Faq"
import NotFound from "./pages/NotFound"
import ShopRouter from "./pages/ShopRouter"
import HomeLayout from "./layouts/HomeLayout"
import ScrollToTop from "./components/ScrollToTop"
import Panier from "./pages/Panier"
import Commande from "./pages/Commande"

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<Home />} />
          {/* Une seule route pour /shop, /shop/phones ET /shop/edisplay-xg :
              le ? rend le param optionnel, et ShopRouter aiguille entre
              la boutique (catégorie) et la page produit (slug). */}
          <Route path="/shop/:slug?" element={<ShopRouter />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/commande" element={<Commande />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
