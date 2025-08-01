# Classified Rare GemVerse - Replit Configuration

## Overview

Classified Rare GemVerse is a comprehensive gemstone trading platform that combines traditional gemological expertise with modern blockchain technology. The platform features an AI-powered certification system, NFT marketplace, staking mechanisms, and metaverse integration for gemstone trading and collection management.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **3D Rendering**: Three.js integration for gemstone visualization

### Backend Architecture
- **Runtime**: Node.js with TypeScript (tsx for development)
- **Framework**: Express.js for REST API
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **Authentication**: Wallet-based authentication system
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

### Database Schema
- **Users**: Authentication, wallet addresses, balances, staking balances
- **Gemstones**: Comprehensive gemstone data with certification, metadata, and NFT tokenization
- **Transactions**: Trading history and transaction records
- **Staking Positions**: User staking positions and rewards tracking
- **Price History**: Historical pricing data for market analysis

## Key Components

### Gemstone Management
- Advanced gemstone cataloging with certification tracking
- AI-powered color analysis and grading system
- 3D model integration for immersive viewing
- Private inventory management with categorization

### Trading & Marketplace
- NFT-based gemstone trading platform
- Real-time price charts and market analytics
- Advanced filtering and search capabilities
- Custom jewelry design integration

### Certification System
- AI-trained gemological analysis
- Blockchain-based certification with unique IDs
- Integration with traditional certification bodies (GIA, etc.)
- Secure document and image storage

### Financial Services
- CRGV token staking with APR rewards
- Gemstone-backed lending platform
- Certification loan services
- Portfolio tracking and analytics

### Metaverse Integration
- Virtual exhibition halls and galleries
- Interactive 3D gemstone displays
- Virtual trading environments
- Educational exhibits and courses

## Data Flow

1. **User Authentication**: Wallet connection → User creation/lookup → Session establishment
2. **Gemstone Listing**: Upload → AI analysis → Certification → NFT minting → Marketplace listing
3. **Trading**: Browse → Filter → Purchase → Transfer ownership → Transaction recording
4. **Staking**: Deposit → Lock period → Reward calculation → Claim/compound
5. **Certification**: Submit → AI analysis → 3D scanning → Blockchain registration → Certificate issuance

## External Dependencies

### Blockchain & Web3
- **Neon Database**: Serverless PostgreSQL hosting
- **Crossmint**: NFT minting and wallet integration
- **Web3 Libraries**: Ethereum wallet connectivity

### AI & Analytics
- Custom AI gemological analysis system
- Color validation and grading algorithms
- Market price prediction models

### Media & Storage
- Image and 3D model storage
- Document management for certifications
- Video streaming for educational content

### UI & Visualization
- Radix UI for accessible components
- Three.js for 3D gemstone rendering
- Chart.js/Recharts for market analytics

## Deployment Strategy

### Development Environment
- Replit workspace with Node.js 20
- PostgreSQL 16 for local development
- Hot reload with Vite development server
- Port 5000 for backend, proxied through Vite

### Production Build
- Vite build for optimized frontend bundle
- ESBuild for backend compilation
- Static asset serving through Express
- Auto-scaling deployment target

### Environment Configuration
- DATABASE_URL for PostgreSQL connection
- Crossmint API keys for NFT functionality
- Session secrets for authentication
- Development/production environment switching

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- January 7, 2025: Fixed basic color choices layout with grid-based gemstone renderings
- January 7, 2025: Compressed advanced color picker interface for better screen fit
- January 7, 2025: Fixed secondary color display and blending functionality
- January 7, 2025: Improved color grid with visual tone/saturation matrix
- January 7, 2025: Enhanced UI responsiveness with compact controls
- July 3, 2025: Created CAD-type jewelry designer with 3D viewing capabilities
- July 3, 2025: Built interactive jewelry design studio with realistic rendering
- July 3, 2025: Added support for rings, necklaces, earrings, bracelets, and pendants
- July 3, 2025: Implemented gemstone placement and positioning controls
- July 3, 2025: Created advanced gemstone calculator with 3D color picker and realistic gem rendering
- July 3, 2025: Added trade name identification and professional color grading features
- July 3, 2025: Implemented three-dimensional HSL color selection with gemstone-specific presets
- July 3, 2025: Added photo upload capability and digital eyedropper functionality
- July 3, 2025: Enhanced valuation accuracy with color accuracy scoring and rarity assessment
- June 24, 2025: Updated gemstone pricing calculator with 2025 market ranges for 30 gemstone types
- June 24, 2025: Fixed certification process description for vault storage and NFT certificate exchange
- June 24, 2025: Created unified Pricing Tools page combining calculator, inventory, and charts
- June 24, 2025: Implemented Settings page with text scaling and Basic/Advanced view modes
- June 24, 2025: Added comprehensive CSS scaling system and accessibility options
- June 24, 2025: Enhanced navigation structure and fixed DOM nesting issues

## Changelog

- January 7, 2025: Color picker UI improvements and fixes
- June 24, 2025: Initial project setup and architecture