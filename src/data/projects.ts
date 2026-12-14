import type { Project } from '../types'

/**
 * Verified from the public repositories at github.com/wineithinzar41-lang.
 * Descriptions are based on repository metadata and inspected source code.
 * No live demo URLs are declared because none were verified.
 */
export const projects: Project[] = [
  {
    id: 'recycle-discovery-platform',
    name: 'Recycle Discovery Platform',
    description:
      'An interactive platform that explores how different waste materials can become useful new products.',
    about:
      'A multi-page recycling discovery experience built with React, TypeScript, and Tailwind CSS. The app includes a material catalog, product showcases, a process guide, an impact view, and an interactive quiz, along with search, favorites, theming, and English/Myanmar language support.',
    category: 'Web Development',
    cover: 'recycle',
    role: 'Developer and repository author',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'React Router',
      'i18next',
      'Motion',
    ],
    features: [
      'Browse waste materials and the products they can become',
      'Search across materials and products',
      'Save favorites for later',
      'Recycling process and impact pages',
      'Interactive knowledge quiz',
      'English and Myanmar language support',
      'Light and dark theme options',
    ],
    sourceUrl:
      'https://github.com/wineithinzar41-lang/recycle-discovery-platform',
  },
  {
    id: 'coffeeshops',
    name: 'CoffeeShops',
    description:
      'A cozy coffee shop website with a polished UI, interactive menu, and a full e-commerce API behind it.',
    about:
      'A full-stack coffee shop project with a React and TypeScript client and an Express + MongoDB server. The server exposes authentication, product, and order routes, while the client provides the storefront experience and data visualisation with Recharts.',
    category: 'Full-Stack',
    cover: 'coffee',
    role:
      'Collaborative team project; repository hosted on my GitHub profile',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Express.js',
      'MongoDB',
      'Axios',
      'Recharts',
    ],
    features: [
      'Storefront with an interactive menu experience',
      'Authentication routes with session support',
      'Product catalog API',
      'Order placement and personal order history',
      'Admin order listing and status updates',
      'Charting support with Recharts',
    ],
    sourceUrl: 'https://github.com/wineithinzar41-lang/CoffeeShops',
  },
  {
    id: 'fourzero',
    name: 'FourZero',
    description:
      'A digital wallet concept with authentication, account creation, money transfers, and transaction history.',
    about:
      'A full-stack wallet concept built with a React and TypeScript client backed by an Express API and Prisma. The interface covers onboarding, login, a send-money flow, history, and settings views.',
    category: 'Full-Stack',
    cover: 'wallet',
    role: 'Developer and repository author',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'React Query',
      'Axios',
      'Express.js',
      'Prisma',
    ],
    features: [
      'Login and account creation screens',
      'Send-money flow',
      'Transaction history view',
      'Settings page',
      'Express authentication feature with Prisma backend',
    ],
    sourceUrl: 'https://github.com/wineithinzar41-lang/FourZero',
  },
  {
    id: 'hackathon',
    name: 'Hackathon Fintech Landing',
    description:
      'A hackathon landing experience for a fintech product, with a responsive sidebar and marketing sections.',
    about:
      'A React and TypeScript landing page created for a hackathon. It combines a responsive sidebar, a fintech-focused hero, and marketing sections using Tailwind CSS, DaisyUI, and Lucide icons.',
    category: 'Web Development',
    cover: 'hackathon',
    role: 'Full-stack developer in a hackathon team',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'Lucide React'],
    features: [
      'Responsive sidebar navigation',
      'Fintech hero and landing-page sections',
      'Reusable component structure',
      'Mobile-friendly interface',
    ],
    sourceUrl: 'https://github.com/wineithinzar41-lang/HACKATHON',
  },
  {
    id: 'mamas-spoon',
    name: "Mama's Spoon",
    description:
      'An early multi-page restaurant website — my first front-end project, built while learning the fundamentals.',
    about:
      "A restaurant website with landing, home, menu, about, and detail views. The repository is described as a first project built with HTML, CSS, and JavaScript, and the source has since been organised as a React + Vite application.",
    category: 'Other',
    cover: 'restaurant',
    role: 'Developer and repository author; first front-end project',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
    features: [
      'Landing and home views',
      'Menu and detail views',
      'About page',
      'Reusable page components',
    ],
    sourceUrl: 'https://github.com/wineithinzar41-lang/Mama-s-Spoon',
  },
]

export const projectCategories = [
  'All',
  'Full-Stack',
  'Web Development',
  'Hardware / IoT',
  'Other',
] as const

export type ProjectFilter = (typeof projectCategories)[number]
