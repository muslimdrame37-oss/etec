# etec

Site e-commerce de produits électroniques (casques, écrans, montres, téléphones), construit en React + TypeScript avec Vite.

**Démo en ligne** : https://etec-iota.vercel.app/

## Stack

- **React 19** + **TypeScript**
- **Vite** pour le dev server et le build
- **React Router v7** pour la navigation
- **Tailwind CSS v4** + **shadcn/ui** (Base UI) pour l'interface
- **Motion** pour les animations, **lucide-react** / **react-icons** pour les icônes

## Démarrer

```bash
npm install
npm run dev
```

Le site tourne sur http://localhost:5173.

## Scripts

| Commande | Effet |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Vérifie les types (`tsc -b`) puis build en production |
| `npm run preview` | Sert le build de production en local |
| `npm run lint` | Lance ESLint sur le projet |

## Structure

```
src/
  main.tsx           Point d'entrée : BrowserRouter + CartProvider
  App.tsx            Déclaration des routes
  layouts/           HomeLayout (NavBar + Footer autour des pages)
  pages/             Une page par route
  components/        Composants réutilisables
  components/ui/     Composants shadcn/ui (button, card, dialog...)
  context/           CartContext (état du panier)
  data/              Données statiques : products.ts, articles.ts
  lib/               utils.ts (helper `cn`)
```

## Routes

| Chemin | Page |
| --- | --- |
| `/` | Accueil |
| `/shop/:slug?` | Boutique ou fiche produit (voir ci-dessous) |
| `/about` | À propos |
| `/contact` | Contact |
| `/faq` | FAQ |
| `/blog` | Liste des articles |
| `/blog/:slug` | Article |
| `/panier`| Panier |
| `/commande`| Commande |
| `/login` | Connexion (hors layout) |
| `*` | Page 404 |

### Le cas `/shop/:slug?`

/shop/headphones et /shop/iPhone-15-Black ont la même forme, c'est à dire que "headphones" et "iPhone-15-Black" sont toutes des chaînes de caractères et cela rend leur forme d'url identique. En conséquence, le router ne peut pas faire la distinction tout seul et un seul chemin mène vers ShopRouter et c'est cette dernière qui va voir si le slug est absent ou correspond à une des catégories et rendre Shop sinon afficher le produit correspondant. Le "?" permet de faire correspondre /shop à la page boutique en rendant le slug optionnel.

## Fonctionnalités

- Panier `useReducer` + `Context` 
- Persistance `localStorage` 
- Page de commande avec validation 
- Navigation mobile

## Écarts avec le template

Le Framer d'origine n'a ni panier ni page de commande, il passe par Stripe. Ces deux pages sont de moi.

## Limites connues

Pas de backend (produits statiques, commande non envoyée), pas d'authentification réelle sur /login.