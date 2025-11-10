# Purefy Luxembourg - Water Softener Solutions

## Overview
Purefy Luxembourg is a web application designed for a water treatment company, specializing in water softeners. The platform aims to serve as a marketing and lead generation tool for residential, business, and industrial clients in Luxembourg. It features a multi-page application with seven pages showcasing company expertise, values, testimonials, and a quote request system. The design emphasizes trust, transparency, and conversion optimization, positioning Purefy as a professional service provider with a strong local identity.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React 18 and TypeScript, utilizing Wouter for routing and Vite for fast builds. Styling is managed with Tailwind CSS and custom design tokens, complemented by Shadcn/ui (based on Radix UI) for accessible UI components. State management is handled by TanStack Query, and forms use React Hook Form with Zod validation. The architecture follows a component-based structure, emphasizes responsive design with a mobile-first approach, and uses strict TypeScript for type checking. All images are optimized to WebP format for performance.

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

### Date & Time
- **date-fns:** Lightweight date manipulation library.