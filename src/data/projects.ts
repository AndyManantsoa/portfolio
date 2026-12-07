import type { StaticImageData } from "next/image";
import inventoryImage from "../../public/projects/inventory.webp";
import churchImage from "../../public/projects/church.webp";
import crsImage from "../../public/projects/crs.webp";
import shikderImage from "../../public/projects/shikder.webp";

export const projectStatusLabels = {
  live: "Live",
  project: "Project",
  "in-development": "In development",
  experimental: "Experimental / In development",
  prototype: "Prototype",
  "coming-soon": "Coming soon",
} as const;

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  status: keyof typeof projectStatusLabels;
  image?: StaticImageData;
  technologies: string[];
  demo?: string;
  featured?: boolean;
  year?: number;
  role?: string;
  organization?: string;
  keyFeatures?: string[];
  components?: { title: string; features: string[] }[];
  notes?: string;
  experienceId?: string;
};

// Next.js validates static image imports at build time. Treat incomplete image
// metadata as unavailable so the same rule governs ordering and card fallbacks.
export function hasProjectImage(project: Project): project is Project & { image: StaticImageData } {
  const image = project.image;
  return Boolean(image?.src.trim() && Number.isFinite(image.width) && image.width > 0 && Number.isFinite(image.height) && image.height > 0);
}

export function sortProjectsByImage(entries: readonly Project[]): Project[] {
  return entries
    .map((project, index) => ({ project, index }))
    .sort((a, b) => Number(hasProjectImage(b.project)) - Number(hasProjectImage(a.project)) || a.index - b.index)
    .map(({ project }) => project);
}

export const projects: Project[] = [
  {
    slug: "dagomart",
    title: "Dagomart",
    category: "Full-stack Development / System Architecture",
    status: "in-development",
    featured: true,
    description:
      "A grocery delivery ecosystem designed for Madagascar, connecting customer shopping, inventory management, order fulfillment and delivery operations through a shared backend.",
    keyFeatures: [
      "Location-aware product catalog and store selection.",
      "Shopping cart and checkout.",
      "Backend-controlled pricing and stock validation.",
      "Order lifecycle and inventory movement management.",
      "Customer-to-agent order fulfillment integration.",
      "Phone-verified guest order access.",
      "Map and routing integration.",
      "Customer, agent and administration interfaces.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "pnpm", "MapLibre", "OSRM", "Vitest"],
    notes:
      "Customer-to-agent integration is limited to a local integration environment, and some agent functionality is simulated. Employee production authentication remains unfinished; the operational interfaces are still in development.",
  },
  {
    slug: "solfanote-ocr",
    title: "SolfaNote & OCR",
    category: "Artificial Intelligence / Machine Learning",
    status: "experimental",
    featured: true,
    description:
      "A digital workspace for importing, editing and playing tonic sol-fa musical scores, complemented by a deep learning research pipeline for automated musical notation recognition.",
    components: [
      {
        title: "SolfaNote application",
        features: [
          "Image and PDF score imports.",
          "Experimental PaddleOCR recognition.",
          "Manual score editing and correction.",
          "Multi-voice musical playback.",
          "Score navigation and repeats.",
          "Browser-based project storage.",
        ],
      },
      {
        title: "OCR research",
        features: [
          "PyTorch CNN–bidirectional GRU–CTC architecture.",
          "Variable-width grayscale image preprocessing.",
          "Dataset preparation and leakage-aware splitting.",
          "12,062 labeled records: 10,253 training and 1,809 validation records.",
          "Character error rate and exact-cell evaluation.",
          "Training checkpoints and inference.",
        ],
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Express.js", "Python", "FastAPI", "PaddleOCR", "PyTorch", "CNN", "BiGRU", "CTC", "Tone.js", "IndexedDB"],
    notes:
      "The application currently uses PaddleOCR. The separate PyTorch research model is not established as integrated into the application. Cropped-cell research does not establish full-page recognition accuracy; model accuracy and production deployment are not verified.",
  },
  {
    slug: "inventory-management",
    title: "Gentle Park",
    category: "Full-stack Development / Inventory Management",
    status: "live",
    featured: true,
    year: 2026,
    description:
      "A full-stack inventory management platform for clothing retailers, supporting product variants, size-based stock management, inventory movements and staff authentication.",
    image: inventoryImage,
    keyFeatures: [
      "Clothing product management.",
      "Color and size variants.",
      "Product image management.",
      "Sales, cancellations and restocking.",
      "Stock movement history.",
      "Stock quantity validation.",
      "Staff session authentication.",
      "Login rate limiting.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Express.js", "MongoDB", "Mongoose", "Cloudinary", "Tailwind CSS", "Docker"],
    demo: "https://gentle-park-inventory.vercel.app/",
  },
  {
    slug: "elective-course-recommendation",
    title: "Course Recommendation System",
    category: "Recommendation Systems / Full-stack Development",
    status: "prototype",
    featured: true,
    year: 2026,
    description:
      "An academic recommendation project combining a student-facing application prototype with a Python recommendation service that ranks elective courses using academic and interest-based signals.",
    image: crsImage,
    keyFeatures: [
      "Student profile and elective data modeling.",
      "Weighted recommendation algorithm.",
      "Ranking of 12 elective courses.",
      "FastAPI recommendation service.",
      "Pydantic request validation.",
      "Auth0 authentication prototype.",
      "Health endpoint and deployment configuration.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "Pydantic", "PostgreSQL", "Prisma", "Auth0"],
    demo: "https://crs-reccommender.vercel.app/",
    notes:
      "The audited recommendation algorithm is rule-based. The connection between the recommendation API and web application has not been established, so the application prototype and recommendation service are presented as separate components.",
  },
  {
    slug: "shikder-farm",
    title: "Shikder Farm",
    category: "Web Development / Business Showcase",
    status: "project",
    description:
      "A bilingual corporate showcase for Shikder Green Agro Farm, presenting its products, mission, team and agricultural activities.",
    image: shikderImage,
    role: "Collaborative project. My documented contributions include internationalization and UI development.",
    keyFeatures: [
      "English and Bengali internationalization.",
      "Reusable frontend components.",
      "Business and product presentation.",
      "Photo gallery.",
      "Contact form with input validation.",
      "Email integration.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "i18next", "Zod", "Resend"],
  },
  {
    slug: "dynamic-order-of-payment",
    title: "Dynamic Order of Payment — FMF",
    category: "Professional Project / Business Automation",
    status: "project",
    organization: "Fédération Malagasy de Football (FMF)",
    experienceId: "fmf-internship",
    description:
      "A financial administration application developed to streamline payment order generation, beneficiary management, transaction tracking and standardized Excel document production.",
    keyFeatures: [
      "Multi-beneficiary payment orders.",
      "Beneficiary and bank account management.",
      "Monthly financial dashboard.",
      "Transaction history management.",
      "Template-based Excel document generation.",
      "French amount-to-words conversion.",
      "REST API integration.",
    ],
    technologies: ["React", "Vite", "Redux Toolkit", "Express.js", "MongoDB", "Mongoose", "ExcelJS", "JWT", "Tailwind CSS"],
  },
  {
    slug: "church-voting-app",
    title: "Amodar Church",
    category: "Full-stack Development / Community Platform",
    status: "live",
    year: 2026,
    description:
      "A church music and community platform that simplifies liturgical song discovery, choir voting, service preparation and church announcements through role-aware interfaces.",
    image: churchImage,
    role: "Collaborative development of a church music and community platform.",
    keyFeatures: [
      "Liturgical song catalog.",
      "Song submissions and approval workflows.",
      "Choir voting.",
      "Date-based voting management.",
      "Mass and service planning.",
      "Announcements.",
      "Google OAuth.",
      "Persistent user sessions.",
      "Role-aware API access.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Express.js", "MongoDB", "Mongoose", "OAuth", "Tailwind CSS"],
    demo: "https://amodar-church.vercel.app/",
  },
  {
    slug: "kidspark",
    title: "KidSpark",
    category: "Educational Technology",
    status: "coming-soon",
    description: "An educational learning platform designed for children.",
    technologies: [],
  },
];
