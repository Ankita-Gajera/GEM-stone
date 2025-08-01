# GemVault - AI-Verified Gemstone NFT Marketplace

## Overview

GemVault is a full-stack web application that combines AI-powered gemstone verification with blockchain NFT technology. The platform allows users to authenticate precious gemstones, mint them as NFTs, and trade them in a secure marketplace with vault storage capabilities.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite for fast development and building
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Authentication**: Context-based auth system with local storage persistence
- **Wallet Integration**: Custom wallet provider with support for MetaMask, WalletConnect, and Coinbase

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **File Uploads**: Multer for handling gemstone image uploads
- **Authentication**: bcrypt for password hashing with session-based auth
- **API Design**: RESTful API with comprehensive error handling

## Key Components

### Database Schema
- **Users Table**: Stores user credentials, wallet addresses, and profile information
- **Gemstones Table**: Contains gemstone details, verification status, ownership, and NFT metadata
- **Transactions Table**: Tracks marketplace transactions and blockchain interactions
- **Verification Requests Table**: Manages AI verification workflow and image processing

### Core Features
1. **AI Verification System**: Upload gemstone images for automated authentication and scoring
2. **NFT Marketplace**: Buy, sell, and browse verified gemstone NFTs
3. **Secure Vault Storage**: Physical storage service integrated with digital ownership
4. **Wallet Integration**: Connect Web3 wallets for blockchain transactions
5. **User Dashboard**: Comprehensive view of owned gemstones, transactions, and verification history

### Authentication & Authorization
- Session-based authentication with HTTP-only cookies
- Role-based access control for gemstone ownership
- Wallet linking for blockchain transaction verification
- Protected routes requiring user authentication

## Data Flow

1. **User Registration/Login**: Traditional email/password auth with optional wallet connection
2. **Gemstone Verification**: Upload images → AI processing → Verification score assignment → NFT eligibility
3. **Marketplace Transactions**: Browse listings → Initiate purchase → Blockchain transaction → Ownership transfer
4. **Vault Management**: Store physical gemstones → Generate vault IDs → Track storage status

## External Dependencies

### Frontend Dependencies
- **UI Components**: Radix UI primitives with shadcn/ui styling
- **Form Handling**: React Hook Form with Zod validation
- **Date Utilities**: date-fns for timestamp formatting
- **Icons**: Lucide React for consistent iconography

### Backend Dependencies
- **Database**: Neon Database (PostgreSQL) with connection pooling
- **File Processing**: Multer for image uploads with type validation
- **Security**: bcrypt for password hashing, CORS for cross-origin requests
- **Development**: tsx for TypeScript execution, esbuild for production builds

### Infrastructure
- **Database Hosting**: Neon Database (PostgreSQL compatible)
- **File Storage**: Local filesystem (uploads directory)
- **Build Tools**: Vite for frontend, esbuild for backend bundling

## Deployment Strategy

### Development Environment
- **Frontend**: Vite dev server with HMR and error overlay
- **Backend**: tsx with auto-reload for TypeScript execution
- **Database**: Drizzle migrations with push command for schema updates

### Production Build
- **Frontend**: Static build output to `dist/public` directory
- **Backend**: esbuild bundling to `dist/index.js` with external packages
- **Database**: Automated migrations with Drizzle Kit
- **Environment**: NODE_ENV-based configuration switching

### Configuration Management
- Environment variables for database URLs and API keys
- Separate development and production database configurations
- Replit-specific plugins for development environment integration

## User Preferences

Preferred communication style: Simple, everyday language.

## Changelog

Changelog:
- June 30, 2025. Initial setup