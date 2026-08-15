import { CreditCard, Headset, ShieldCheck, Truck, Undo2 } from "lucide-react"

export interface Product {
  slug: string
  name: string
  price: number
  category: "headphones" | "displays" | "watches" | "phones"
  images: string[]
  featured?: boolean
}

// Descriptions du site modèle — identiques pour tous les produits d'une même
// catégorie, d'où un Record plutôt qu'un champ répété 16 fois.
// Record<K, V> = objet dont les clés sont exactement les catégories : si on
// ajoute une catégorie au type Product, TS exigera sa description ici.
export const categoryDescriptions: Record<Product["category"], string> = {
  headphones:
    "Whether you're on the move or powering through your workout, these headphones are designed to keep up with your active lifestyle effortlessly.",
  displays:
    "Upgrade your workspace with the eDisplay and take your productivity to new heights.",
  watches:
    "Stay connected, organized, and motivated with eWatch. Enjoy seamless connectivity, comprehensive fitness tracking, stylish design, and convenient smart features—all in one sleek package.",
  phones:
    "Power, elegance and performance — the iPhone 15 elevates every moment of your day.",
}

// ── Section "features" des pages produit ─────────────────────────────
// Sur le template, la grande image lifestyle et les 3 blocs varient par
// catégorie — même logique que categoryDescriptions : un Record.
// Images servies depuis le CDN du template ; remplaçables par des
// fichiers locaux dans /public plus tard, comme pour les produits.
type CategoryFeatures = {
  hero: string
  features: { image: string; title: string; text: string }[]
}

export const categoryFeatures: Record<Product["category"], CategoryFeatures> = {
  headphones: {
    hero: "https://framerusercontent.com/images/PvVvljR60ypOs95fZGfhv6uEds.png",
    features: [
      {
        image:
          "https://framerusercontent.com/images/emnb7hGXlDqx0JHXDvMujQzIE.png",
        title: "Sound Superiority, Anywhere",
        text: "Experience top-tier audio quality. Whether you're into rock or classical, these buds deliver exceptional sound across all genres.",
      },
      {
        image:
          "https://framerusercontent.com/images/DifPnGCF8PobjLFuJ88myBNvDYc.png",
        title: "Power on the Move",
        text: "Stay charged with portable capsule, giving you 4 full charges for your headphones wherever you roam.",
      },
      {
        image:
          "https://framerusercontent.com/images/zm5ko4c7zRSNPFpfGAnupzCROhA.png",
        title: "Tailored Comfort",
        text: "With 6 tips in varying sizes, our headphones ensures a perfect fit for every ear, guaranteeing comfort during extended wear.",
      },
    ],
  },
  watches: {
    hero: "https://framerusercontent.com/images/RiNZlkhQq5KJMgJ9h29AVJcY.png",
    features: [
      {
        image:
          "https://framerusercontent.com/images/GQc8wzhsAnx06Ey5kIRqijBsM.png",
        title: "Fitness Tracking",
        text: "Monitor your health and fitness goals with precision, tracking your activity, heart rate, and more.",
      },
      {
        image:
          "https://framerusercontent.com/images/OrdqA422DbHRpQqyh8EJLPI0A.png",
        title: "Versatile Design",
        text: "Elevate your look with a sleek and modern design that seamlessly transitions from the gym to the boardroom.",
      },
      {
        image:
          "https://framerusercontent.com/images/SPdnPNzTs78G5a9x0FmrDaToKk.png",
        title: "Effortless Connectivity",
        text: "Seamlessly stay in touch with your world, receiving notifications and calls directly on your wrist.",
      },
    ],
  },
  displays: {
    hero: "https://framerusercontent.com/images/hvO6FS5AyzdfvLMhR53gjJaQpE.png",
    features: [
      {
        image:
          "https://framerusercontent.com/images/0Mv1S1VOHrjLcFeYEryZJX7MI.png",
        title: "Crystal Clear Visuals",
        text: "Experience stunning clarity and vibrant colors on the eDisplay, bringing your content to life like never before.",
      },
      {
        image:
          "https://framerusercontent.com/images/dANjTsHxc1GZxsNeLRAQa7Plnk8.png",
        title: "Seamless Connectivity",
        text: "Effortlessly connect to your Mac, iPad, or other devices with Thunderbolt and USB-C ports for enhanced productivity.",
      },
      {
        image:
          "https://framerusercontent.com/images/sCxESX7wIjCZtlUfqcT6wGPIFI.png",
        title: "Sleek Design",
        text: "With its slim profile and edge-to-edge glass, the eDisplay adds a modern touch to any workspace while maximizing your viewing area.",
      },
    ],
  },
  phones: {
    hero: "https://framerusercontent.com/images/NceriVb6ZtpMyj6ovkzMs3u5Q.png",
    features: [
      {
        image:
          "https://framerusercontent.com/images/pcoR9IjeCO94uHjgzbkbSxTs.png",
        title: "Powerful Performance",
        text: "Experience lightning-fast processing speeds and smooth multitasking, empowering you to tackle any task with ease and efficiency.",
      },
      {
        image:
          "https://framerusercontent.com/images/qHcUXZy7VevzgIeA9YtstN0.png",
        title: "Innovative Features",
        text: "Explore a wealth of innovative features and apps designed to streamline your daily life, from augmented reality experiences to voice-activated assistants.",
      },
      {
        image:
          "https://framerusercontent.com/images/RtSKEEkawrY38amaFCJfyEH8ugM.png",
        title: "Sleek Design",
        text: "Make a statement with the iPhone's sleek and elegant design, crafted from premium materials for a sophisticated look and feel.",
      },
    ],
  },
}

// ── Témoignages clients, également par catégorie ─────────────────────
export const categoryTestimonials: Record<
  Product["category"],
  { quote: string; author: string }[]
> = {
  headphones: [
    {
      quote:
        "I couldn't be happier with my purchase from this store. The headphones I bought exceeded my expectations in terms of sound quality and comfort. Plus, the customer service was excellent. Highly recommend!",
      author: "Alex K.",
    },
    {
      quote:
        "I was skeptical about buying headphones online, but I'm so glad I did. These headphones are fantastic! They're comfortable to wear for long periods, and the sound quality is amazing. Definitely worth every penny.",
      author: "Emily J.",
    },
    {
      quote:
        "I've been searching for the perfect pair of headphones for ages, and I finally found them here. Not only do they sound incredible, but they're also durable and well-designed. I use them every day and couldn't be happier with my purchase.",
      author: "Michael S.",
    },
  ],
  watches: [
    {
      quote:
        "I was skeptical about wearing a smartwatch at first, but the eWatch has truly won me over. It's become an essential part of my daily routine, helping me stay connected and productive wherever I go.",
      author: "Ryan I.",
    },
    {
      quote:
        "I've tried other smartwatches before, but none compare to my eWatch. The sleek design and intuitive interface make it a joy to use, and the fitness tracking features have motivated me to stay active like never before.",
      author: "Peter K.",
    },
    {
      quote:
        "I can't imagine my day without my eWatch now. It's not just a timepiece; it's my personal assistant, keeping me organized and on track throughout the day.",
      author: "Tomas B.",
    },
  ],
  displays: [
    {
      quote:
        "The eDisplay monitor I purchased from this store has completely transformed my work setup. The display quality is stunning, and I love how seamless it is to connect to my devices. It's made a noticeable difference in my productivity and overall workflow.",
      author: "Sarah C.",
    },
    {
      quote:
        "I was hesitant to invest in a new monitor, but I'm so glad I did. The eDisplay monitor exceeded my expectations in terms of both performance and design. It's sleek, it's vibrant, and it's made my gaming and movie-watching experiences so much more immersive.",
      author: "Jason M.",
    },
    {
      quote:
        "I've been using the eDisplay monitor for a few weeks now, and I'm blown away by its versatility. Whether I'm editing photos or streaming videos, the colors are always accurate and vibrant. It's definitely raised the bar for what I expect from a monitor.",
      author: "Emily K.",
    },
  ],
  phones: [
    {
      quote:
        "The iPhone has been an absolute game-changer for me. From its seamless performance to its stunning camera quality, it's exceeded all my expectations. I can't imagine ever going back to another smartphone.",
      author: "John J.",
    },
    {
      quote:
        "I've been a loyal iPhone user for years, and the latest model continues to impress. The battery life is phenomenal, the interface is intuitive, and the overall experience is simply unmatched. It's truly the best smartphone on the market.",
      author: "Isabel O.",
    },
    {
      quote:
        "I was hesitant to switch to the iPhone at first, but now I can't imagine my life without it. The reliability, the speed, and the sleek design are just some of the reasons why I'm a proud iPhone owner. It's more than just a phone; it's a lifestyle.",
      author: "Caroline P.",
    },
  ],
}

export const products: Product[] = [
  {
    slug: "eDisplay-XG",
    name: "eDisplay XG",
    price: 649.99,
    category: "displays",
    images: [
      "/eDisplay-XG.avif",
      "/eDisplay-XG-1.avif",
      "/eDisplay-XG-2.avif",
      "/eDisplay-XG-3.avif",
    ],
    featured: false,
  },

  {
    slug: "Headphones-or-27n",
    name: "Headphones or-27n",
    price: 97.99,
    category: "headphones",
    images: [
      "/Headphones-or27n-0.avif",
      "/headphone-or27n-1.webp",
      "/headphone-or27n-2.webp",
      "/headphone-or27n-3.webp",
    ],
    featured: false,
  },

  {
    slug: "iPhone-15-Black",
    name: "iPhone 15 Black",
    price: 799.99,
    category: "phones",
    images: [
      "/iPhone-15-Black.avif",
      "/iPhone-15-Black-1.avif",
      "/iPhone-15-Black-2.avif",
      "/iPhone-15-Black-3.avif",
    ],
    featured: false,
  },

  {
    slug: "Headphones-w-96c",
    name: "Headphones w-96c",
    price: 129.99,
    category: "headphones",
    images: [
      "/Headphones-w96c.avif",
      "/Headphones-w96c-1.webp",
      "/Headphones-w96c-2.webp",
      "/Headphones-w96c-3.webp",
    ],
    featured: false,
  },

  {
    slug: "eDisplay-XE",
    name: "eDisplay XE",
    price: 649.99,
    category: "displays",
    images: [
      "/eDisplay-XE.avif",
      "/eDisplay-XE-1.webp",
      "/eDisplay-XE-2.avif",
      "/eDisplay-XE-3.avif",
    ],
    featured: false,
  },

  {
    slug: "Headphones-z-23c",
    name: "Headphones z-23c",
    price: 149.99,
    category: "headphones",
    images: [
      "/Headphones-z23c.avif",
      "/Headphones-z23c-1.webp",
      "/Headphones-z23c-2.webp",
      "/Headphones-z23c-3.webp",
    ],
    featured: false,
  },

  {
    slug: "iPhone-15-Red",
    name: "iPhone 15 Red",
    price: 799.99,
    category: "phones",
    images: [
      "/iPhone-15-Red.avif",
      "/iPhone-15-Red-1.avif",
      "/iPhone-15-Red-2.webp",
      "/iPhone-15-Red-3.webp",
    ],
    featured: false,
  },

  {
    slug: "iPhone-15-White",
    name: "iPhone 15 White",
    price: 799.99,
    category: "phones",
    images: [
      "/iPhone-15-White.avif",
      "/iPhone-15-White-1.avif",
      "/iPhone-15-White-2.avif",
      "/iPhone-15-White-3.avif",
    ],
    featured: false,
  },

  {
    slug: "eWatch-SF-3-Black",
    name: "eWatch SF 3 Black",
    price: 319.99,
    category: "watches",
    images: [
      "/eWatch-SF-3-Black.avif",
      "/eWatch-SF-3-Black-1.avif",
      "/eWatch-SF-3-Black-2.avif",
      "/eWatch-SF-3-Black-3.avif",
    ],
    featured: false,
  },

  {
    slug: "eWatch-SF-3-White",
    name: "eWatch SF 3 White",
    price: 319.99,
    category: "watches",
    images: [
      "/eWatch-SF-3-White.avif",
      "/eWatch-SF-3-White-1.webp",
      "/eWatch-SF-3-White-2.avif",
      "/eWatch-SF-3-White-3.avif",
    ],
    featured: false,
  },

  {
    slug: "eDisplay-XS",
    name: "eDisplay XS",
    price: 649.99,
    category: "displays",
    images: [
      "/eDisplay-XS.avif",
      "/eDisplay-XS-1.webp",
      "/eDisplay-XS-2.webp",
      "/eDisplay-XS-3.webp",
    ],
    featured: false,
  },

  {
    slug: "Headphones-w-99",
    name: "Headphones w-99",
    price: 129.99,
    category: "headphones",
    images: [
      "/Headphones-w99.avif",
      "/Headphones-w-99-1.webp",
      "/Headphones-w-99-2.webp",
      "/Headphones-w-99-3.webp",
    ],
    featured: false,
  },

  {
    slug: "Headphones-e-11g",
    name: "Headphones e-11g",
    price: 97.99,
    category: "headphones",
    images: [
      "/Headphones-e11g.avif",
      "/Headphones-e-11g-1.webp",
      "/Headphones-e-11g-2.webp",
      "/Headphones-e-11g-3.webp",
    ],
    featured: false,
  },

  {
    slug: "headphones-x-28m",
    name: "Headphones x-28m",
    price: 149.99,
    category: "headphones",
    images: [
      "/Headphones-x28m.avif",
      "/Headphones-x-28m-1.avif",
      "/Headphones-x-28m-2.avif",
      "/Headphones-x-28m-3.avif",
    ],
    featured: true,
  },

  {
    slug: "eWatch-SF-4",
    name: "eWatch SF 4",
    price: 349.99,
    category: "watches",
    images: [
      "/eWatch-SF-4.avif",
      "/eWatch-SF-4-1.avif",
      "/eWatch-SF-4-2.avif",
      "/eWatch-SF-4-3.avif",
    ],
    featured: true,
  },

  {
    slug: "eDisplay-XR",
    name: "eDisplay XR",
    price: 649.99,
    category: "displays",
    images: [
      "/eDisplay-XR.avif",
      "/eDisplay-XR-1.webp",
      "/eDisplay-XR-2.webp",
      "/eDisplay-XR-3.webp",
    ],
    featured: true,
  },
]

export const productInfos = [
  {
    title: "Warranty",
    icon: ShieldCheck,
    content:
      "Etec offers a two-year manufacturer warranty on all new headphones purchased from authorized retailers in most countries. Refurbished products purchased from authorized retailers are covered by a one-year manufacturer warranty. If you believe your product is faulty and is within the warranty period, please fill out this form to submit a warranty claim here.After you’ve completed and submitted the warranty claim form our customer service team will proceed with your claim within two business days. If you are required to return your product prior to approval, you will receive an email with a prepaid return shipping label. Please do not mail your product to etec without a prepaid return label provided by Etec as this will delay the claims process. If no further information is needed, you’ll receive an approval confirmation email, followed by a shipping confirmation email with a tracking number for your replacement headphones once they have been shipped. Please do not discard your faulty headphones until you receive your replacement.",
  },
  {
    title: "Shipping & delivery",
    icon: Truck,
    content:
      "For all orders exceeding a value of 100USD shipping is offered for free. Returns will be accepted for up to 10 days of Customer’s receipt or tracking number on unworn items. You, as a Customer, are obliged to inform us via email before you return the item. Otherwise, standard shipping charges apply. Check out our delivery Terms & Conditions for more details.",
  },
  { title: "Support", icon: Headset, content: "..." },
]

export const ShippingInfo = [
  {
    icon: Truck,
    title: "Free Shipping",
    text: "$24+ orders ship free",
  },

  {
    icon: CreditCard,
    title: "Secure Payments",
    text: "Trusted payment options",
  },

  {
    icon: Undo2,
    title: "45 Days Free Return",
    text: "Easy, risk-free returns",
  },
]
