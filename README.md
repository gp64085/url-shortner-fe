# URL Shortener

A modern URL shortening service built with React, TypeScript, and Vite. Create short, shareable links and track their analytics.

## Features

- 🔗 Shorten long URLs
- 📊 Dashboard with link analytics
- 🔐 User authentication (Login/Signup)
- 📱 Responsive design with Tailwind CSS
- ⚡ Fast development with Vite

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Icons**: React Icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd url-shortner
```

2. Install dependencies:
```bash
pnpm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your API base URL to `.env`:
```
VITE_API_BASE_URL=your_api_url_here
```

### Development

Start the development server:
```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:
```bash
pnpm build
```

Preview production build:
```bash
pnpm preview
```

## Project Structure

```
src/
├── api/           # API client and endpoints
├── components/    # Reusable UI components
├── constants/     # App constants and routes
├── contexts/      # React contexts
├── hooks/         # Custom hooks
├── layouts/       # Layout components
├── lib/           # Utility libraries
├── pages/         # Page components
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint errors

## License

This project is private and not licensed for public use.