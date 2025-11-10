# Purefy Luxembourg - Water Softener Solutions

## Overview

Purefy Luxembourg is a web application for a water treatment company specializing in water softeners (adoucisseurs d'eau). The application serves as a marketing and lead generation platform targeting three customer segments: residential (particuliers), business (entreprises), and industrial (industries) clients in Luxembourg.

The site is built as a modern multi-page application with seven complete pages showcasing company expertise, values, customer testimonials, and providing a quote request system. The design emphasizes trust, transparency, and conversion optimization with clear calls-to-action and professional service positioning.

## Recent Changes

**Date:** November 10, 2025

**Latest Updates:**
- **Dedicated Contact Page Implementation** (replacing homepage quote form)
  - Created new /contact page with comprehensive company information display
  - Company details: TVA LU29266634, contact@purefy.eu, +352 20 21 03 36
  - Full address: 16 Duarrefstrooss, 9990 Wäisswampech, Luxembourg
  - New contact form with enhanced subject selector (DEVIS GRATUIT or Autre demande)
  - Backend API endpoint: POST /api/contact-messages with Zod validation
  - Storage implementation using in-memory MemStorage pattern
  - All quote buttons site-wide now redirect to /contact page (removed /#devis anchor scrolling)
  - Replaced homepage QuoteForm component with final CTA section linking to /contact
  - Updated all navigation buttons (desktop and mobile) to link to /contact
  - End-to-end tested: form submission, validation, success flow, and navigation from all pages
- Completely rebuilt Particuliers page with family-focused content and professional photography integration
  - Added 5 high-quality stock photos throughout the page (family imagery, water usage, kitchen scenes)
  - Luxembourg-specific statistics: +2000 families, +3M liters, 100% satisfaction, lifetime guarantee
  - Benefits section highlighting family health, local service, and cost savings
  - Image gallery with text overlays for visual storytelling
- Completely redesigned Entreprise page (About page) based on Purefy Belgium content adapted for Luxembourg
  - Hero section with professional technician and branded vehicle image
  - Mission statement: "Protéger, équiper et garantir une eau plus saine pour tous"
  - Company statistics: Founded 2013, 15,000+ clients across Luxembourg (removed "et la Grande Région")
  - Three core values with detailed explanations: Garantie à vie, Durabilité, Transparence
  - Team section showcasing organizational structure with professional team photos
  - Company history highlighting 10+ years of expertise
  - Professional images integrated throughout: technician installing softener, technician in professional kitchen, Purefy van
- Completely rebuilt Entreprises page (B2B sector page) based on Purefy Belgium content with Luxembourg localization
  - Hero section with technician installing softener as background image
  - Osmoseur expertise section with localized Luxembourg statistics (300+ installations, +1.2M liters)
  - Three sector solutions: HoReCa, Car-Wash, Bureaux with Luxembourg-specific context (Kirchberg, Luxembourg-Ville)
  - Visual gallery with professional imagery: car wash station and office workspace photos
  - Professional service section with Purefy van image highlighting rapid intervention
  - Kitchen professional image showcasing HoReCa expertise
  - Trust indicators section with Luxembourg-specific stats instead of Belgian partner logos
  - Multiple CTAs throughout the page driving to quote request form
- Enhanced Industries page with professional sector imagery gallery
  - Six service benefit cards covering industrial sectors, performance, maintenance, reporting, rapid intervention, and long-term partnership
  - Visual gallery with 2 professional images showcasing key sectors:
    - Medical hygiene image illustrating hospital/healthcare water purity requirements
    - Food industry facility image demonstrating agroalimentaire sector solutions
  - Responsive 2-column gallery layout (stacks on mobile) positioned after service cards
  - Partners logos section highlighting industrial client trust
- Enhanced blog section with complete visual identity
  - Added professional stock images to all 3 blog articles (car washing, tap water, cooking)
  - Updated all article dates to 2025 (October, September, August)
  - All blog posts now have featured images on both listing and detail pages
- Created reusable PartnersLogos component showcasing 16 prestigious partner brands
  - Added to Homepage with title "Ils nous font confiance"
  - Added to Entreprises page with title "Nos partenaires de confiance"
  - Added to Industries page with title "Nos partenaires de confiance"
  - Both sector pages use consistent subtitle: "Purefy accompagne de nombreuses entreprises au Luxembourg et en Belgique"
  - Features logos from Royal Standard, Novotel, Ibis, ING, Dell, Accor, SNCB, Keolis and more
  - Grayscale effect with color on hover for elegant presentation
  - Fully responsive grid layout adapting to screen sizes
- Enhanced Luxembourg local identity throughout the site
  - Hero emphasizes "Entreprise luxembourgeoise" messaging
  - Footer displays complete Luxembourg address: 16 Duarrefstrooss, 9990 Wäisswampech
  - Removed recruitment section from footer (kept only in Entreprise page)
  - All references to "et la Grande Région" removed for Luxembourg-only focus
  - All content adapted for Luxembourg market while maintaining Belgian inspiration

**Completed Implementation:**
- Built complete homepage with hero section, expertise cards, values grid, featured blog article, customer testimonial video, and CTA section linking to contact
- Implemented backend API with POST/GET endpoints for contact messages with Zod validation and in-memory storage
- Created all sector-specific pages: Particuliers (residential), Entreprises (business), and Industries (industrial solutions)
- Developed blog section with listing page and dynamic article detail pages
- All navigation links are functional with no 404 errors - complete routing system using Wouter
- End-to-end testing completed - quote request flow validated and working
- Professional blue/cyan color scheme (hsl(195, 91%, 42%)) matching Purefy Belgium branding
- Fully responsive design with mobile hamburger menu
- SEO optimized with proper meta tags and semantic HTML structure
- **Performance Optimization:** All images converted to WebP format (24 images total)
  - PNG files: 87-97% file size reduction (generated images, screenshots)
  - JPG files: 8-46% file size reduction (stock photos, professional images)
  - Average overall savings: 30-50% across all image types
  - Significantly improved page load times and Core Web Vitals scores

**Page Structure:**
1. `/` - Homepage with complete conversion funnel and CTA to contact
2. `/contact` - Dedicated contact page with company info and quote request form
3. `/entreprise` - About page with company information
4. `/secteurs/particuliers` - Residential water softener solutions
5. `/secteurs/entreprises` - Business water treatment solutions
6. `/secteurs/industries` - Industrial water treatment systems
7. `/blog` - Blog listing with article cards
8. `/blog/:id` - Dynamic blog article detail pages

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **Build Tool:** Vite with optimized production builds
- **Styling:** Tailwind CSS with custom design system
- **UI Components:** Shadcn/ui component library (Radix UI primitives)
- **State Management:** TanStack Query (React Query) for server state
- **Forms:** React Hook Form with Zod validation

**Design System:**
- Custom Tailwind configuration with extended color palette and design tokens
- Typography system using Inter and DM Sans fonts from Google Fonts
- Component-based architecture with reusable UI primitives
- Responsive design with mobile-first approach
- Design guidelines documented in `design_guidelines.md` specifying spacing, typography hierarchy, and layout systems

**Key Architectural Decisions:**
- Component-based structure with examples folder for development/testing
- Path aliases configured (@/, @shared/, @assets/) for clean imports
- Strict TypeScript configuration with comprehensive type checking
- CSS custom properties for theming and consistent styling across components

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js for HTTP server
- **Development:** tsx for TypeScript execution
- **Build:** esbuild for fast production builds
- **Data Layer:** Drizzle ORM configured for PostgreSQL

**Server Structure:**
- Modular route registration pattern
- In-memory storage implementation (MemStorage) with interface-based design allowing future database integration
- Middleware for JSON parsing, request logging, and error handling
- Custom request logging capturing method, path, status, duration, and response payload

**API Endpoints:**
- `POST /api/contact-messages` - Create new contact message with validation (includes subject field)
- `GET /api/contact-messages` - Retrieve all contact messages

**Key Architectural Decisions:**
- Storage abstraction layer (IStorage interface) enables switching from in-memory to database storage without changing business logic
- Zod schema validation on both client and server sides using shared schema definitions
- Raw body capture for potential webhook integrations
- Environment-based configuration for development vs production modes

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map data structure for rapid prototyping
- UUID-based primary keys for quote requests
- Automatic timestamp generation on record creation

**Database Schema (Configured but not yet connected):**
- **Contact Messages Table:**
  - `id` (varchar, UUID primary key)
  - `name` (text, required)
  - `email` (text, required)
  - `phone` (text, required)
  - `subject` (text, required - "DEVIS GRATUIT" or "Autre demande")
  - `message` (text, optional)
  - `created_at` (timestamp, auto-generated)

**Key Architectural Decisions:**
- Drizzle ORM chosen for type-safe database operations with PostgreSQL dialect
- Neon Database serverless driver configured for PostgreSQL connection
- Schema defined in shared folder for consistency between frontend and backend
- Drizzle-Zod integration for automatic validation schema generation from database schema

### Development & Deployment

**Development Environment:**
- Vite dev server with HMR for rapid development
- Replit-specific plugins for error overlay, cartographer, and dev banner
- Environment variable validation ensuring DATABASE_URL is configured
- Strict file system access controls in Vite configuration

**Build Process:**
- Frontend: Vite builds React app to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- ESM module format throughout the stack
- Production mode strips development-only features

**Key Architectural Decisions:**
- Monorepo structure with client, server, and shared code directories
- Type checking separated from build process for faster iterations
- Asset aliasing for consistent resource references
- Hot module replacement for efficient development workflow

## External Dependencies

### UI Component Libraries
- **Radix UI:** Comprehensive set of accessible, unstyled UI primitives including dialogs, dropdowns, navigation menus, forms, and overlays
- **Lucide React:** Icon library for consistent iconography
- **cmdk:** Command menu component for enhanced UX
- **embla-carousel-react:** Carousel/slider functionality
- **vaul:** Drawer component for mobile-optimized interactions

### Database & ORM
- **@neondatabase/serverless:** PostgreSQL serverless driver optimized for edge environments
- **Drizzle ORM:** Type-safe SQL query builder and schema management
- **drizzle-kit:** CLI tool for database migrations and schema push
- **drizzle-zod:** Automatic Zod schema generation from Drizzle schemas

### Form Management & Validation
- **react-hook-form:** Performant form state management
- **@hookform/resolvers:** Integration layer for validation libraries
- **zod:** TypeScript-first schema validation
- **zod-validation-error:** User-friendly validation error formatting

### State Management & Data Fetching
- **@tanstack/react-query:** Server state management with caching, background updates, and optimistic updates

### Styling & Design
- **Tailwind CSS:** Utility-first CSS framework
- **class-variance-authority:** Type-safe variant handling for components
- **clsx & tailwind-merge:** Conditional className utilities
- **autoprefixer:** CSS vendor prefix automation

### Date & Time
- **date-fns:** Lightweight date manipulation library

### Development Tools
- **@replit/vite-plugin-runtime-error-modal:** Enhanced error display in Replit
- **@replit/vite-plugin-cartographer:** Development tooling integration
- **@replit/vite-plugin-dev-banner:** Development mode indicator

### Session Management
- **connect-pg-simple:** PostgreSQL session store for Express (configured for future use)

**Key Integration Points:**
- All UI components follow Radix UI accessibility patterns
- Form validation schemas shared between client and server via Zod
- React Query handles all server state synchronization
- Tailwind design tokens defined in configuration for consistent theming
- Database schema serves as single source of truth for data validation