# FoodPortal Frontend

A production-ready Next.js frontend for the FoodPortal food delivery platform.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + daisyUI + shadcn/ui
- **State Management**: Zustand (client) + React Query (server)
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18+
- Backend server running on http://localhost:4040

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Public
- Browse meals with filters (category, price, search)
- View meal details
- Browse provider profiles

### Customer
- Shopping cart (Zustand persisted)
- Checkout & order placement
- Order tracking with status updates
- Profile management
- Reviews

### Provider
- Dashboard with statistics
- Manage meals (CRUD)
- View & update order status

### Admin
- Dashboard with statistics
- Manage users
- Manage orders
- Manage categories

## User Roles

| Role | Description |
|------|-------------|
| CUSTOMER | Can browse, order, and track meals |
| PROVIDER | Can manage meals and update orders |
| ADMIN | Full access to all features |

## API Integration

The frontend communicates with the backend running on `http://localhost:4040`:

- Authentication via BetterAuth (cookies)
- REST API endpoints under `/api/v1/*`
- Session-based authentication

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── (auth)/         # Login, Register
│   ├── admin/          # Admin dashboard
│   ├── provider/       # Provider dashboard
│   ├── meals/          # Browse & details
│   ├── providers/      # Provider profiles
│   ├── orders/         # Customer orders
│   ├── cart/           # Shopping cart
│   └── checkout/       # Checkout
├── components/         # Reusable UI components
│   └── ui/            # shadcn/daisyUI components
├── hooks/              # React Query hooks
├── lib/                # Utilities
├── services/           # API service functions
├── store/              # Zustand stores
└── types/              # TypeScript types
```

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:4040
```

## License

MIT
