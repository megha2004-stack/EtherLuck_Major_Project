# Frontend Architecture

## Overview

The EtherLuck frontend follows a modular, component-based architecture built with Next.js 14, TypeScript, and Tailwind CSS. This architecture ensures scalability, maintainability, and a consistent user experience.

## Key Principles

- **Modular Design**: Components are self-contained and reusable
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessibility**: WCAG 2.1 AA compliance

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks + Context
- **Web3**: Ethers.js + Wagmi
- **Testing**: Jest + React Testing Library
- **Linting**: ESLint + Prettier

## Directory Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── dashboard/          # Dashboard pages
│   ├── lottery/            # Lottery interaction pages
│   ├── admin/              # Admin pages (future)
│   └── api/                # API routes
├── components/             # Reusable components
│   ├── layouts/            # Layout components
│   ├── lottery/            # Lottery-specific components
│   ├── ui/                 # UI components
│   └── index.ts            # Component exports
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── config/                 # Configuration files
└── utils/                  # Helper functions
```

## Component Architecture

### Layout Components
- **AppLayout**: Main layout with header, sidebar, and content area
- **DashboardLayout**: Dashboard-specific layout

### Content Components
- **LotteryDashboard**: Dashboard statistics and overview
- **LotteryForm**: Lottery entry form
- **LotteryHistory**: Lottery history and past winners
- **LotteryStats**: Statistics and analytics

### UI Components
- **WalletConnect**: MetaMask wallet connection
- **StatsCard**: Statistics display
- **StatusBadge**: Status indicators

## State Management

### Custom Hooks
- **useWallet**: Wallet connection and state
- **useContract**: Smart contract interactions
- **useLottery**: Lottery-specific data and state

### Context Providers
- **WalletProvider**: Global wallet state
- **ContractProvider**: Contract instance management

## Styling System

### Design Tokens
- **Colors**: Primary and secondary palettes
- **Typography**: Inter font family
- **Spacing**: Consistent spacing scale
- **Animations**: Custom keyframes and transitions

### Utility Classes
- **Glassmorphism**: Translucent effects
- **Responsive**: Mobile-first breakpoints
- **Accessibility**: Focus states and ARIA support

## Performance Optimizations

- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Next.js Image component
- **Bundle Analysis**: Webpack bundle analyzer
- **Caching**: Static generation and ISR

## Testing Strategy

- **Unit Tests**: Component and hook testing
- **Integration Tests**: Page and workflow testing
- **E2E Tests**: User journey testing
- **Accessibility Tests**: Screen reader compatibility

## Deployment

### Development
- Hot reloading with Next.js
- TypeScript compilation
- ESLint and Prettier formatting

### Production
- Static generation where possible
- Image optimization
- Bundle optimization
- Simple deployment to Vercel/Netlify

## Future Enhancements

- **PWA Support**: Service workers and offline functionality
- **Internationalization**: Multi-language support
- **Advanced Analytics**: User behavior tracking
- **Performance Monitoring**: Real user monitoring 