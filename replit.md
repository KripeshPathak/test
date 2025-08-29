# Replit Project Documentation

## Overview

This is a full-stack volleyball club management application called "NVCH" built with a modern tech stack. The application provides both a public-facing website for club information and an admin panel for managing teams, players, schedules, news, and club settings. It features a React frontend with TypeScript, a Node.js/Express backend, and uses PostgreSQL with Drizzle ORM for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Routing**: Wouter for client-side routing with conditional rendering based on authentication
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with separate public and authenticated admin routes
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod schemas shared between frontend and backend

### Authentication & Authorization
- **Provider**: Replit Authentication (OIDC-based)
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Middleware**: Custom authentication middleware for protected routes
- **Security**: HTTP-only cookies with secure flags for session management

### Data Storage
- **Primary Database**: PostgreSQL (Neon serverless)
- **Connection Pooling**: @neondatabase/serverless with WebSocket support
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Session Storage**: Dedicated sessions table in PostgreSQL

### File Structure
- **Monorepo Structure**: Client, server, and shared code in separate directories
- **Shared Schema**: Common TypeScript types and Zod validation schemas
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)

### Development Environment
- **Hot Reload**: Vite dev server with HMR for frontend development
- **Error Handling**: Runtime error overlay for development
- **Build Process**: Separate build commands for client (Vite) and server (esbuild)
- **Type Checking**: Strict TypeScript configuration across all packages

### Key Features
- **Public Website**: Landing page with sections for teams, schedule, news, and contact
- **Admin Panel**: Protected dashboard for managing all club operations
- **Team Management**: CRUD operations for teams and player rosters
- **Schedule System**: Game scheduling with results tracking
- **News System**: Article publishing with categorization
- **Contact Form**: Public contact form with message storage
- **Settings Management**: Club-wide configuration options

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Backend Framework**: Express.js with TypeScript support (tsx)
- **Build Tools**: Vite, esbuild, TypeScript compiler

### Database & ORM
- **Database**: PostgreSQL via Neon serverless (@neondatabase/serverless)
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Migration Tool**: Drizzle Kit for schema management
- **Validation**: Zod for runtime type validation and drizzle-zod integration

### Authentication
- **OIDC Client**: openid-client for Replit authentication
- **Session Store**: connect-pg-simple for PostgreSQL session persistence
- **Passport**: Passport.js with OpenID Connect strategy

### UI & Styling
- **Component Library**: Radix UI primitives (@radix-ui/*)
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Utility Libraries**: clsx, tailwind-merge, class-variance-authority
- **Icons**: Lucide React icon library

### Development Tools
- **Runtime**: WebSocket (ws) for Neon database connections
- **Date Handling**: date-fns for date formatting and manipulation
- **Caching**: memoizee for function result caching
- **Replit Integration**: Custom Replit plugins for development environment

### Production Deployment
- **Environment**: Designed for Replit hosting with automatic provisioning
- **Database**: Expects DATABASE_URL environment variable for PostgreSQL connection
- **Sessions**: Requires SESSION_SECRET for secure session management
- **Build Output**: Static frontend assets served by Express in production