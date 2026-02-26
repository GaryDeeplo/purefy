# Purefy Luxembourg - Water Softener Solutions

## Overview
Purefy Luxembourg is a web application designed for a water treatment company, specializing in water softeners. The platform aims to serve as a marketing and lead generation tool for residential, business, and industrial clients in Luxembourg. It features a multi-page application with seven pages showcasing company expertise, values, testimonials, and a quote request system. The design follows a modern Lomma Webflow-inspired aesthetic with bento grid layouts, dark/light section alternation, bold uppercase typography, and rounded-2xl cards. The homepage features a full-bleed hero with dark wash and floating stats card, partner logos strip, bento feature hub, testimonial section, milestones stats, sector cards, FAQ accordion, and CTA section.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React 18 and TypeScript, utilizing Wouter for routing and Vite for fast builds. Styling is managed with Tailwind CSS and custom design tokens, complemented by Shadcn/ui (based on Radix UI) for accessible UI components. State management is handled by TanStack Query, and forms use React Hook Form with Zod validation. The architecture follows a component-based structure, emphasizes responsive design with a mobile-first approach, and uses strict TypeScript for type checking. All images are optimized to WebP format for performance.

**Homepage Design (Lomma-inspired):** The homepage uses a modern bento grid layout with:
- Full-bleed hero with dark wash gradient and floating white stats card (650€/an savings)
- Partner logos strip on dark (#171717) background
- Bento grid feature hub with mixed dark/light cards and image overlays
- Testimonial section with quote card and YouTube video embed
- Milestones stats section (650€, 30 years, 98%, 1000+)
- Sectors section with image cards for Particuliers, Entreprises, Industries
- FAQ accordion section with 5 questions about water softeners
- Final CTA section

**Mobile Responsiveness:** Progressive typography scaling across all breakpoints ensures optimal readability:
- Hero titles: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl` (font-black)
- Hero section heights: `min-h-[550px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px]`
- Bento grid cards: Responsive grid with `grid-cols-1 md:grid-cols-2` and `gap-4 md:gap-5`
- Mobile navigation auto-closes when clicking navigation links for better UX

**Animation System:** The site features a comprehensive scroll-triggered animation system using Framer Motion with Intersection Observer API. A reusable `Reveal` component wraps content sections to fade them in as users scroll. The system respects `prefers-reduced-motion` for accessibility, supports configurable delay for stagger effects on card grids, and includes a `ScrollToTop` component that automatically scrolls to the top on route changes. Animation variants (fadeIn, fadeInUp, fadeInDown) are centralized in `client/src/lib/animations.ts` for consistency.

### Backend Architecture
The backend uses Node.js with Express.js and TypeScript. It features a modular route registration pattern and currently employs an in-memory storage solution (MemStorage) with an interface-based design for easy future integration with a database. API endpoints exist for creating and retrieving contact messages, with Zod schema validation applied on both client and server sides. Key decisions include a storage abstraction layer and environment-based configuration.

### Data Storage Solutions
The current implementation uses in-memory storage for rapid prototyping. For future persistence, Drizzle ORM is configured for PostgreSQL, with a defined schema for contact messages including fields for `id`, `name`, `email`, `phone`, `subject`, `message`, and `created_at`. Neon Database serverless driver is set up for PostgreSQL connections, and Drizzle-Zod is used for automatic validation schema generation.

### Development & Deployment
The development environment leverages Vite with HMR for efficient development. The build process uses Vite for the frontend and esbuild for the backend, outputting to a `dist` directory. The project maintains a monorepo structure with client, server, and shared code directories, emphasizing type checking and asset aliasing.

## External Dependencies

### UI Component Libraries
- **Radix UI:** Accessible, unstyled UI primitives.
- **Lucide React:** Icon library.
- **cmdk:** Command menu component.
- **embla-carousel-react:** Carousel/slider functionality.
- **vaul:** Drawer component.

### Database & ORM
- **@neondatabase/serverless:** PostgreSQL serverless driver.
- **Drizzle ORM:** Type-safe SQL query builder.
- **drizzle-kit:** CLI tool for database migrations.
- **drizzle-zod:** Automatic Zod schema generation from Drizzle.

### Form Management & Validation
- **react-hook-form:** Form state management.
- **@hookform/resolvers:** Integration for validation libraries.
- **zod:** TypeScript-first schema validation.
- **zod-validation-error:** User-friendly validation error formatting.

### State Management & Data Fetching
- **@tanstack/react-query:** Server state management.

### Styling & Design
- **Tailwind CSS:** Utility-first CSS framework.
- **class-variance-authority:** Type-safe variant handling.
- **clsx & tailwind-merge:** Conditional className utilities.
- **autoprefixer:** CSS vendor prefix automation.

### Animation & Motion
- **Framer Motion:** Production-ready motion library for React animations.
- **Intersection Observer API:** Native browser API for viewport detection (used by Reveal component).

### Internationalization (i18n)
The site supports three languages - French (fr), Portuguese (pt), and Luxembourgish (lb) - with language-specific URLs:
- **URL-based language detection:** Language is determined from URL first, then localStorage fallback
- **Language-specific URL prefixes:**
  - French (default): No prefix (`/`, `/entreprise`, `/contact`)
  - Portuguese: `/pt` prefix (`/pt`, `/pt/entreprise`, `/pt/contact`)
  - Luxembourgish: `/lu` prefix (`/lu`, `/lu/entreprise`, `/lu/contact`)
- **TranslationProvider:** React Context provider wrapping the entire app in `client/src/lib/i18n.tsx`
- **useTranslation hook:** Provides `{ language, setLanguage, t }` for components
- **Language routing utilities:** Centralized in `client/src/lib/languageRouting.ts`:
  - `detectLanguageFromPath(pathname)`: Detects language from URL prefix
  - `buildLocalizedPath(path, language)`: Builds language-specific URL
  - `stripLanguagePrefix(pathname)`: Removes language prefix from path
- **Language switcher:** Dropdown in Navigation that updates URL prefix when changing language
- **SEO Implementation:** Comprehensive SEO system in `client/src/lib/seo.ts` and `client/src/components/LanguageMeta.tsx`:
  - Dynamic page titles per page and language
  - Meta descriptions in 3 languages
  - Meta keywords in 3 languages
  - Open Graph tags (og:title, og:description, og:url, og:type, og:locale, og:site_name, og:image)
  - Twitter Card tags (summary_large_image)
  - Hreflang alternate links (fr-LU, pt-PT, lb-LU, x-default)
  - Canonical links
  - JSON-LD structured data (Organization, LocalBusiness, WebSite)
  - Dynamic HTML lang attribute
  - Fallback SEO for undefined pages
- **Translation files:** Located in `client/src/locales/` (fr.ts, pt.ts, lb.ts) with organized namespace structure
- **Translation pattern:** Each component defines a `pageContent` or `content` object with `fr`, `pt`, and `lb` translations
- **Supported languages:** French (default), Portuguese (European), Luxembourgish (Lëtzebuergesch)

### Date & Time
- **date-fns:** Lightweight date manipulation library.

## Routing Structure
All pages use Wouter for client-side routing with language-specific URL prefixes:

### French Routes (default, no prefix)
- `/` - Homepage
- `/entreprise` - Company information page
- `/secteurs/particuliers` - Residential customers page
- `/secteurs/entreprises` - Business customers page
- `/secteurs/industries` - Industrial customers page
- `/blog` - Blog listing page
- `/blog/:id` - Individual blog article pages (French slugs)
- `/contact` - Contact form page

### Portuguese Routes (/pt prefix)
- `/pt` - Homepage (Portuguese)
- `/pt/entreprise` - Company information page
- `/pt/secteurs/particuliers` - Residential customers page
- `/pt/secteurs/entreprises` - Business customers page
- `/pt/secteurs/industries` - Industrial customers page
- `/pt/blog` - Blog listing page
- `/pt/blog/:id` - Individual blog article pages (Portuguese slugs)
- `/pt/contact` - Contact form page

### Luxembourgish Routes (/lu prefix)
- `/lu` - Homepage (Luxembourgish)
- `/lu/entreprise` - Company information page
- `/lu/secteurs/particuliers` - Residential customers page
- `/lu/secteurs/entreprises` - Business customers page
- `/lu/secteurs/industries` - Industrial customers page
- `/lu/blog` - Blog listing page
- `/lu/blog/:id` - Individual blog article pages (Luxembourgish slugs)
- `/lu/contact` - Contact form page

### Blog Article URL Slugs (Translated per Language)
Blog articles have fully translated URL slugs for each language:
- **Water Hardness Article:**
  - FR: `/blog/etat-des-lieux-durete-eau-luxembourg`
  - PT: `/pt/blog/situacao-dureza-agua-luxemburgo`
  - LB: `/lu/blog/standbild-waasserhaert-letzebuerg`
- **Osmosis Water Car Wash:**
  - FR: `/blog/utiliser-les-bienfaits-de-leau-osmosee-pour-laver-sa-voiture`
  - PT: `/pt/blog/beneficios-agua-osmotica-lavar-carro`
  - LB: `/lu/blog/virdeeler-osmosewaasser-auto-waschen`
- **Tap Water Taste:**
  - FR: `/blog/comment-ameliorer-le-gout-de-leau-du-robinet`
  - PT: `/pt/blog/dicas-melhorar-sabor-agua-torneira`
  - LB: `/lu/blog/tipps-krunn-waasser-goût-verbesseren`
- **Cooking with Softened Water:**
  - FR: `/blog/peut-on-cuisiner-avec-de-leau-adoucie`
  - PT: `/pt/blog/cozinhar-agua-amaciada`
  - LB: `/lu/blog/kachen-mat-enthaertem-waasser`

Note: Sector pages use the `/secteurs/` prefix by design for better site information architecture. The internal language code 'lb' maps to 'lu' in URLs.