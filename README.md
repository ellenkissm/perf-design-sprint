# NuSpend - Spend Tracking Demo

A sophisticated demo application showcasing modern frontend development and executive-friendly design for banking spend tracking, inspired by Nubank's design language.

## 🚀 Quick Start

**Requirements:** Node.js >= 18

```bash
npm install && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Demo Features

### Pages & Navigation
- **Welcome Page** (`/`) - Hero with tilted virtual card and CTAs
- **Dashboard** (`/dashboard`) - Executive overview with KPIs, charts, and recent transactions
- **Categories** (`/categories`) - Spend breakdown by category with budget tracking
- **Category Details** (`/categories/[slug]`) - Deep dive into specific category spending
- **Transactions** (`/transactions`) - Filterable transaction table with search
- **About** (`/about`) - Application information and tech stack

### Key Components
- **KPI Tiles** - Month-over-month trends with visual indicators
- **Donut Chart** - Interactive spend distribution by category
- **Line Chart** - 8-week spending trend visualization
- **Data Table** - Responsive transaction table with hover effects
- **Category Chips** - Color-coded category badges
- **Glass Cards** - Modern glassmorphism design elements

### Design System
- **Colors**: Nubank purple palette (`#8A05BE`, `#6C0399`, `#EED9FB`)
- **Typography**: Inter font family
- **Background**: Subtle gradient with purple accents
- **Motion**: Framer Motion for smooth page transitions
- **Responsive**: Mobile-first design, optimized for 1440px desktop

## 🛠 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui primitives
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animation**: Framer Motion
- **Development**: ESLint, Prettier, PostCSS

## 📊 Mock Data

All data is locally generated and deterministic:
- **6 Categories**: Dining, Groceries, Transport, Bills, Travel, Entertainment
- **80+ Transactions**: Realistic merchants and amounts across 8 weeks
- **Budget Tracking**: Predefined budgets with spent amounts
- **Trend Calculation**: Week-over-week and month-over-month analytics

## 🔒 Privacy & Security

- **Local Only**: No external API calls or data transmission
- **No Tracking**: No analytics, cookies, or user tracking
- **Demo Data**: All transactions and amounts are fictional
- **No Authentication**: Open access, no login required

## 📱 Responsive Design

- **Mobile**: Collapsible sidebar, touch-friendly interactions
- **Tablet**: Optimized grid layouts and touch targets
- **Desktop**: Full sidebar navigation, hover states
- **Large Screens**: Maximized for 1440px+ displays

## ⚡ Performance Features

- **Skeleton Loading**: 400ms delays for realistic loading states
- **Lazy Animations**: Staggered component mounting
- **Optimized Images**: SVG assets and efficient icons
- **Code Splitting**: Next.js automatic optimization

## 🎨 Design Highlights

- **Glass Morphism**: Backdrop blur with subtle transparency
- **Purple Gradients**: Nubank-inspired color schemes
- **Micro Interactions**: Hover states and button feedback
- **Executive Focus**: Clean, professional, data-driven UI
- **Accessibility**: Semantic HTML, focus management, ARIA labels

---

**Note**: This is a demo-only application with local mock data. No real financial data is processed or stored.
