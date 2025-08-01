# Gemstone NFT Application

## Overview

This is a full-stack web application for an asset-backed gemstone NFT platform. The application allows users to submit gemstones for AI-powered authentication and grading, mint NFTs representing their gemstones, and participate in a marketplace with trading and auction features.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for UI animations and transitions
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL via Neon serverless (DatabaseStorage implementation)
- **ORM**: Drizzle ORM for database operations
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: Hot reload with Vite middleware integration

### UI Design System
- **Component Library**: shadcn/ui built on Radix UI primitives
- **Theme**: Luxury-inspired design with custom CSS variables
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Animations**: Custom floating gemstone components and entrance animations

## Key Components

### Database Schema
- **Users Table**: Basic user authentication with username/password
- **Drizzle Configuration**: PostgreSQL dialect with migrations support
- **Schema Location**: `shared/schema.ts` for shared type definitions

### Authentication System
- **Storage Interface**: Abstract storage layer with PostgreSQL database implementation
- **User Management**: CRUD operations for user accounts via DatabaseStorage
- **Session Handling**: Express session middleware (configured but not implemented)

### Frontend Pages
- **Landing Page**: Hero section with animated gemstone visuals and feature showcase
- **Component Structure**: Modular UI components with TypeScript interfaces
- **Route Management**: Centralized routing with 404 handling

### API Architecture
- **RESTful Design**: Express routes with `/api` prefix
- **Error Handling**: Centralized error middleware
- **Request Logging**: Custom middleware for API request tracking
- **CORS**: Configured for development environment

## Data Flow

1. **Client Requests**: Frontend makes API calls using fetch with credentials
2. **Server Processing**: Express middleware chain handles authentication, logging, and routing
3. **Database Operations**: Storage interface abstracts database operations
4. **Response Handling**: TanStack Query manages caching and error states
5. **UI Updates**: React components re-render based on query state changes

## External Dependencies

### Core Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Radix UI primitives for accessible components
- **Form Handling**: React Hook Form with Zod validation
- **Date Handling**: date-fns for date manipulation
- **Animation**: Framer Motion for complex animations

### Development Tools
- **Build System**: Vite with React plugin
- **Type Checking**: TypeScript with strict mode
- **Database Migrations**: Drizzle Kit for schema management
- **Development Server**: Express with Vite middleware

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: ESBuild bundles server code to `dist/index.js`
3. **Database Setup**: Drizzle push for schema deployment
4. **Environment Variables**: DATABASE_URL required for production

### Production Configuration
- **Server**: Node.js with bundled Express server
- **Static Files**: Served from `dist/public` directory
- **Database**: PostgreSQL via connection string
- **Process Management**: PM2 or similar for production deployment

### Development Environment
- **Hot Reload**: Vite dev server with Express middleware
- **Database**: Local PostgreSQL or Neon development database
- **Type Checking**: Real-time TypeScript compilation
- **Error Handling**: Runtime error overlay for debugging

## Changelog

```
Changelog:
- July 03, 2025. Initial setup with basic authentication and landing page
- July 03, 2025. Steps 1-3: Landing page, authentication, gemstone submission with AI grading
- July 03, 2025. Steps 4-10: Complete NFT platform implementation
  * Step 4: NFT minting with blockchain simulation and metadata generation
  * Step 5: Marketplace with auctions, fixed price listings, and trading features
  * Step 6: 3D jewelry designer with real-time preview and material selection
  * Step 7: Achievement system with gamification, badges, and leaderboards
  * Step 8: Educational academy with courses, articles, quizzes, and certificates
  * Step 9: Social features with community feed, user profiles, and interactions
  * Step 10: Comprehensive portfolio dashboard with analytics and performance tracking
- Database schema expanded with NFT, marketplace, social, and educational tables
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```