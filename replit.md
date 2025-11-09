# کفش‌مارکت (Persian Shoe E-commerce)

## Overview

کفش‌مارکت is a Persian e-commerce platform for selling shoes and sneakers. The application features a right-to-left (RTL) interface with full Persian language support, including Persian numerals (۰-۹) and the Vazirmatn font family. The platform includes product browsing, shopping cart functionality, and order management with tracking codes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- **React + TypeScript**: Component-based UI with type safety
- **Wouter**: Lightweight client-side routing library
- **Vite**: Modern build tool and development server

**UI Component System**
- **shadcn/ui**: Radix UI primitives styled with Tailwind CSS
- **Component Library**: Extensive set of reusable components (buttons, cards, dialogs, forms, etc.)
- **RTL Support**: All layouts mirror horizontally for Persian right-to-left reading direction

**State Management**
- **TanStack React Query**: Server state management, caching, and data fetching
- **Query Client**: Centralized configuration with disabled refetching and infinite stale time

**Styling**
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **CSS Variables**: Theme system with HSL color values for light/dark mode support
- **Custom Typography**: Vazirmatn font loaded from Google Fonts CDN
- **Design Tokens**: Consistent spacing (2, 4, 6, 8, 12, 16 units) and color system

**Key Features**
- Product catalog with filtering by category
- Shopping cart with quantity management
- Multi-step checkout process
- Order tracking system
- Responsive design (mobile-first approach)
- Persian numeral conversion utility

### Backend Architecture

**Server Framework**
- **Express.js**: Node.js web framework
- **TypeScript**: Type-safe server implementation
- **ESM Modules**: Modern JavaScript module system

**API Design**
- **RESTful Endpoints**: Resource-based API structure
  - `/api/products` - Product listing and details
  - `/api/categories` - Category management
  - `/api/cart` - Shopping cart operations
  - `/api/orders` - Order creation and tracking
- **JSON Communication**: Standard request/response format
- **Error Handling**: Centralized error responses with appropriate HTTP status codes

**Storage Layer**
- **In-Memory Storage**: MemStorage class implementing IStorage interface
- **Data Models**: Products, Categories, Cart Items, Orders
- **Schema Validation**: Drizzle-Zod schemas for type-safe data validation
- **Counter-Based IDs**: Auto-incrementing identifiers for entities

**Middleware**
- **Request Logging**: Custom middleware tracking request duration and responses
- **Body Parsing**: JSON and URL-encoded form data support
- **Raw Body Access**: Available for webhook verification scenarios

**Development Setup**
- **Vite Middleware Mode**: Integrated dev server with HMR
- **Static File Serving**: Production build serving from dist/public
- **Environment-Based Configuration**: Different behavior for development vs production

### Data Storage Solutions

**Current Implementation**
- **MemStorage**: In-memory data store using JavaScript Maps
- **Volatile Storage**: Data resets on server restart (suitable for development)
- **Type-Safe Models**: Shared schema definitions between client and server

**Database Configuration** (Prepared but not active)
- **Drizzle ORM**: Configured for PostgreSQL dialect
- **Connection**: Environment-based DATABASE_URL
- **Migrations**: Schema defined in `shared/schema.ts`, migrations output to `./migrations`
- **Provider Ready**: Neon Database serverless adapter included

**Schema Structure**
- Products: id, name, description, price, image, images[], category, inStock, sizes[], features[]
- Categories: id, name, slug, image, productCount
- Cart Items: id, productId, name, price, image, quantity
- Orders: id, customerName, phone, email, address, postalCode, unit, items[], total, status, trackingCode, createdAt

### External Dependencies

**Core Libraries**
- **@tanstack/react-query** (v5.60.5): Server state management
- **wouter**: Lightweight routing
- **react** + **react-dom**: UI framework
- **express**: Backend server

**UI Components**
- **@radix-ui/***: 20+ accessible component primitives
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management
- **tailwindcss**: Utility-first CSS
- **embla-carousel-react**: Carousel/slider functionality

**Forms & Validation**
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolver
- **zod**: Schema validation
- **drizzle-zod**: Database schema to Zod converter

**Database & ORM**
- **drizzle-orm** (v0.39.1): TypeScript ORM
- **@neondatabase/serverless**: Neon PostgreSQL driver
- **drizzle-kit**: Migration and schema management tools

**Utilities**
- **date-fns**: Date manipulation
- **clsx** + **tailwind-merge**: Class name utilities
- **nanoid**: Unique ID generation

**Development Tools**
- **vite**: Build tool and dev server
- **@vitejs/plugin-react**: React plugin for Vite
- **typescript**: Type system
- **tsx**: TypeScript execution
- **esbuild**: Fast bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development enhancements

**Asset Management**
- **Static Images**: Generated product and category images stored in `attached_assets/generated_images/`
- **Image Mapping**: Dictionary mapping original paths to generated asset paths