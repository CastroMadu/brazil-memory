# Overview

This is a historical memory game web application focused on Brazilian history. The game presents users with 10 different historical themes from Brazil's past, allowing them to play memory card games for each theme. Players can match pairs of cards with educational historical content - one card shows a historical element and its pair shows the corresponding definition or context. The game features progress tracking, star ratings based on completion time, and multi-language support (Portuguese, English, Spanish).

## Recent Updates (January 2025)

- **Educational Content Enhancement**: Updated all 10 themes with historically accurate content featuring 8 pairs (16 cards) per theme
- **Card Design Improvement**: Implemented unified visual identity with custom logo on card backs featuring "MEMÓRIA HISTÓRICA" branding
- **Text-Based Learning**: Replaced placeholder images with educational text content matching historical elements with their definitions
- **Accessibility Fixes**: Resolved dialog component accessibility warnings for screen readers

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application uses a modern React-based SPA (Single Page Application) architecture:

- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks with local storage persistence
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture

The backend follows a minimal Express.js setup:

- **Server Framework**: Express.js with TypeScript
- **Architecture Pattern**: Simple REST API structure (currently minimal implementation)
- **Storage Interface**: Abstracted storage layer with in-memory implementation
- **Development Setup**: Hot reloading with Vite integration in development mode

## Data Storage Solutions

- **Primary Storage**: Browser localStorage for game progress and user preferences
- **Database Schema**: Drizzle ORM configured for PostgreSQL (prepared but not actively used)
- **Data Models**: Zod schemas for type-safe data validation covering game progress, player data, and theme definitions

## Authentication and Authorization

Currently implements a simple client-side user identification system:
- Players enter their name on the home page
- User preferences (name, language) stored in localStorage
- No traditional authentication system - focused on local single-player experience

## Game Logic Architecture

- **Game State Management**: Custom hooks and state managers for game logic
- **Progress Tracking**: Star rating system (1-3 stars) based on completion time
- **Theme System**: Configurable theme data with card pairs, images, and metadata
- **Internationalization**: Multi-language support with translation keys and dynamic language switching

## External Dependencies

- **UI Framework**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Image Assets**: Unsplash API for historical theme images
- **Database**: Neon serverless PostgreSQL (configured but not actively used)
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Date Handling**: date-fns for time formatting and manipulation
- **Query Management**: TanStack React Query for server state management (prepared for future API integration)
- **Development Tools**: Replit-specific plugins for development environment integration