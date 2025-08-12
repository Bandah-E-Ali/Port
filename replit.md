# Bandaheali Portfolio - Futuristic 3D Portfolio

## Overview

A cutting-edge, futuristic portfolio website featuring a 3D interactive hero section, glassmorphism design, and comprehensive admin dashboard. The application showcases projects, handles contact forms with file uploads, and integrates with Telegram for notifications. Built as a full-stack application with modern web technologies, it combines visual appeal with practical functionality for portfolio management.

**Production Ready**: Configured for deployment on Vercel and Koyeb platforms with Docker support and health monitoring.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18 with TypeScript**: Component-based architecture using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **Styling**: Tailwind CSS with custom glassmorphism design system and CSS variables for theming
- **UI Components**: Shadcn/ui component library for consistent design patterns
- **3D Graphics**: React Three Fiber and Drei for interactive 3D elements and animations
- **Animations**: Framer Motion for smooth transitions and micro-interactions
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Express.js Server**: RESTful API with middleware for authentication, file uploads, and request logging
- **Database Layer**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: JWT-based authentication with HTTP-only cookies for security
- **File Storage**: Multer for handling multipart form data and local file storage
- **Session Management**: Cookie-based sessions with secure configuration

### Database Design
- **PostgreSQL**: Primary database with UUID primary keys for all entities
- **Schema Structure**:
  - `admins`: User authentication and profile management
  - `projects`: Portfolio project information with tags and metadata
  - `contacts`: Contact form submissions with attachment support
- **Relationships**: Simple relational structure with appropriate constraints and indexes
- **Migrations**: Drizzle-kit for database schema management and versioning

### API Architecture
- **RESTful Design**: Standard HTTP methods with consistent response patterns
- **Route Organization**: Modular route handlers with middleware separation
- **Error Handling**: Centralized error handling with appropriate HTTP status codes
- **File Upload**: Dedicated endpoints for handling file uploads with size limits
- **Authentication Middleware**: Reusable middleware for protecting admin routes

### Security Implementation
- **Password Hashing**: bcrypt for secure password storage
- **JWT Tokens**: Secure token generation with configurable expiration
- **Input Validation**: Zod schemas for request validation and type safety
- **File Upload Security**: File type and size restrictions with secure storage
- **CORS Configuration**: Appropriate cross-origin resource sharing settings

## External Dependencies

### Database Services
- **PostgreSQL**: Primary database for persistent data storage
- **Neon Database**: Serverless PostgreSQL provider with connection pooling

### Third-Party APIs
- **Telegram Bot API**: Automated notifications for contact form submissions
  - Sends formatted messages with contact details
  - Supports file attachments for uploaded documents
  - Configurable chat ID for message routing

### Development Tools
- **Drizzle ORM**: Type-safe database operations and schema management
- **Drizzle Kit**: Database migration and schema generation tools

### UI and Design Libraries
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Build and Development
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast bundling for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

### External Assets
- **Google Fonts**: Typography with Inter, Space Grotesk, and JetBrains Mono
- **Unsplash**: Placeholder images for project showcases (development/seeding)

### Runtime Environment
- **Node.js**: Server runtime with ES modules support
- **WebSocket Support**: For database connections via Neon's serverless architecture