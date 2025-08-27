# 🏗️ Modular Component-Based Architecture

## 📋 Overview

EtherLuck follows a **modular, component-based architecture** where smart contracts handle blockchain logic while the frontend provides a consistent, reusable interface. This ensures proper separation of concerns, reusability, and easier integration across different user types.

## 🎯 Key Principles

- **Single Responsibility**: Each component has one clear purpose
- **Reusability**: Components can be used across different user types
- **Consistency**: Layout and navigation remain the same across all pages
- **Maintainability**: Easy to update and extend functionality
- **Scalability**: New features and user types can be added easily

## 📁 Directory Structure

```
EtherLuck/
├── contracts/                    # Smart contracts
│   ├── EtherLuck.sol            # Main lottery contract
│   ├── interfaces/              # Contract interfaces
│   └── libraries/               # Custom libraries
├── frontend/                    # Next.js application
│   ├── app/                     # Next.js App Router pages
│   │   ├── dashboard/           # User dashboard pages
│   │   ├── lottery/             # Lottery interaction pages
│   │   ├── admin/               # Admin pages (future)
│   │   └── api/                 # API routes
│   ├── components/              # Reusable components
│   │   ├── layouts/             # Layout components
│   │   │   ├── AppLayout.tsx    # Main layout (header + sidebar + content)
│   │   │   └── DashboardLayout.tsx # Dashboard layout
│   │   ├── lottery/             # Lottery-specific components
│   │   │   ├── LotteryDashboard.tsx # Dashboard content
│   │   │   ├── LotteryForm.tsx  # Lottery entry form
│   │   │   ├── LotteryHistory.tsx # History content
│   │   │   └── LotteryStats.tsx # Statistics content
│   │   ├── ui/                  # Reusable UI components
│   │   │   ├── WalletConnect.tsx # Wallet connection
│   │   │   ├── StatsCard.tsx    # Statistics display
│   │   │   └── StatusBadge.tsx  # Status indicators
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── index.ts             # Component exports
│   ├── hooks/                   # Custom React hooks
│   │   ├── useWallet.ts         # Wallet connection hook
│   │   ├── useContract.ts       # Contract interaction hook
│   │   ├── useLottery.ts        # Lottery state management
│   │   └── index.ts             # Hook exports
│   └── config/                  # Configuration files
│       └── navigation.ts        # Navigation configuration
├── scripts/                     # Deployment scripts
├── test/                        # Smart contract tests
└── docs/                        # Documentation
```

## 🧩 Core Components

### 1. **AppLayout** (`components/layouts/AppLayout.tsx`)

The main layout component that provides:
- **Header**: Logo, wallet connection, notifications
- **Sidebar**: Navigation with glassmorphism design
- **Content Area**: Where page-specific content is rendered

```tsx
<AppLayout
  pageTitle="Lottery Dashboard"
  pageDescription="Enter and monitor your lottery tickets"
  userType="player"
  showSidebar={true}
  showHeader={true}
>
  <LotteryDashboard />
</AppLayout>
```

**Props:**
- `children`: Page content component
- `pageTitle`: Page title (displayed in header)
- `pageDescription`: Page description (displayed in header)
- `userType`: User type for navigation (auto-detected if not provided)
- `showSidebar`: Whether to show sidebar (default: true)
- `showHeader`: Whether to show header (default: true)

### 2. **Content Components** (`components/lottery/`)

Each page has its own content component:

- **LotteryDashboard**: Dashboard statistics and overview
- **LotteryForm**: Form for entering lottery
- **LotteryHistory**: Lottery history and past winners
- **LotteryStats**: Statistics and analytics

### 3. **Sidebar** (`components/Sidebar.tsx`)

Glassmorphism navigation sidebar with:
- Dynamic navigation based on user type
- Collapsible design
- Active state indicators
- Smooth animations

### 4. **UI Components** (`components/ui/`)

Reusable UI components:
- **WalletConnect**: MetaMask wallet connection
- **StatsCard**: Display statistics with icons and trends
- **StatusBadge**: Status indicators with color coding

## 🔧 Custom Hooks

### 1. **useWallet** (`hooks/useWallet.ts`)

Manages wallet connection and state:
```tsx
const { account, connect, disconnect, isConnected } = useWallet();
```

### 2. **useContract** (`hooks/useContract.ts`)

Manages smart contract interactions:
```tsx
const { contract, enterLottery, getLotteryInfo } = useContract();
```

### 3. **useLottery** (`hooks/useLottery.ts`)

Manages lottery-specific data and state:
```tsx
const { lotteryInfo, players, recentWinner, enterLottery } = useLottery();
```

## ⚙️ Configuration

### Navigation Configuration (`config/navigation.ts`)

Defines navigation items for different user types:

```tsx
export const navigationConfigs = {
  player: {
    items: [
      { title: "Dashboard", href: "/dashboard", icon: Home },
      { title: "Enter Lottery", href: "/lottery/enter", icon: Ticket },
      { title: "History", href: "/lottery/history", icon: Clock },
      { title: "Statistics", href: "/lottery/stats", icon: BarChart3 }
    ]
  },
  admin: {
    items: [
      { title: "Admin Dashboard", href: "/admin/dashboard", icon: Shield },
      { title: "Manage Lottery", href: "/admin/lottery", icon: Settings }
    ]
  }
};
```

## 📱 Page Structure

Each page follows this structure:

```tsx
// app/dashboard/page.tsx
import AppLayout from "../../components/layouts/AppLayout";
import LotteryDashboard from "../../components/lottery/LotteryDashboard";

export default function DashboardPage() {
  return (
    <AppLayout
      pageTitle="Lottery Dashboard"
      pageDescription="Monitor your lottery tickets and winnings"
      userType="player"
    >
      <LotteryDashboard />
    </AppLayout>
  );
}
```

## 🎨 Styling & Design

### Glassmorphism Sidebar
- Translucent background with blur effects
- Subtle borders and shadows
- Smooth transitions and animations
- Dark/light mode support

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on smaller screens
- Flexible grid layouts
- Touch-friendly interactions

## 🚀 Benefits

### 1. **Separation of Concerns**
- Smart contract logic is separate from frontend logic
- Each component has a single responsibility
- Easy to test and maintain

### 2. **Reusability**
- Content components can be used in different layouts
- UI components work across all pages
- Hooks can be shared between components

### 3. **Scalability**
- New user types can be added easily
- New pages follow the same pattern
- Configuration-driven navigation

### 4. **Maintainability**
- Clear file structure
- Consistent naming conventions
- Modular architecture makes debugging easier

### 5. **Performance**
- Components are lazy-loaded
- Only necessary code is bundled
- Efficient re-rendering with React hooks

## 🔄 Migration Guide

### From Old Structure to New Structure

**Before:**
```tsx
// Old way - everything in one file
export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <header>...</header>
      <aside>...</aside>
      <main>
        <h1>Dashboard</h1>
        {/* All dashboard content */}
      </main>
    </div>
  );
}
```

**After:**
```tsx
// New way - modular components
import AppLayout from "../../components/layouts/AppLayout";
import LotteryDashboard from "../../components/lottery/LotteryDashboard";

export default function DashboardPage() {
  return (
    <AppLayout
      pageTitle="Dashboard"
      pageDescription="Monitor your lottery tickets"
      userType="player"
    >
      <LotteryDashboard />
    </AppLayout>
  );
}
```

## 🛠️ Development Guidelines

### Adding New Pages

1. **Create the page file** in `app/`:
```tsx
import AppLayout from "../../components/layouts/AppLayout";
import LotteryNewPage from "../../components/lottery/LotteryNewPage";

export default function LotteryNewPageRoute() {
  return (
    <AppLayout
      pageTitle="New Page"
      pageDescription="Description"
      userType="player"
    >
      <LotteryNewPage />
    </AppLayout>
  );
}
```

2. **Create the content component** in `components/lottery/`:
```tsx
export default function LotteryNewPage() {
  return (
    <div className="space-y-6">
      {/* Page content */}
    </div>
  );
}
```

3. **Add navigation** in `config/navigation.ts`:
```tsx
player: {
  items: [
    // ... existing items
    { title: "New Page", href: "/new-page", icon: NewIcon }
  ]
}
```

### Adding New User Types

1. **Create user-specific pages** in `app/[userType]/`
2. **Add navigation config** in `config/navigation.ts`
3. **Create user-specific components** in `components/[userType]/`
4. **Update useWallet hook** if needed

## 🧪 Testing

### Component Testing
```tsx
import { render, screen } from '@testing-library/react';
import LotteryDashboard from '../components/lottery/LotteryDashboard';

test('renders dashboard stats', () => {
  render(<LotteryDashboard />);
  expect(screen.getByText('Total Players')).toBeInTheDocument();
});
```

### Layout Testing
```tsx
import { render, screen } from '@testing-library/react';
import AppLayout from '../components/layouts/AppLayout';

test('renders layout with sidebar', () => {
  render(
    <AppLayout pageTitle="Test" userType="player">
      <div>Test Content</div>
    </AppLayout>
  );
  expect(screen.getByText('Test')).toBeInTheDocument();
  expect(screen.getByText('Test Content')).toBeInTheDocument();
});
```

## 📚 Best Practices

1. **Keep components small and focused**
2. **Use TypeScript for type safety**
3. **Follow consistent naming conventions**
4. **Write meaningful component documentation**
5. **Test components in isolation**
6. **Use custom hooks for complex logic**
7. **Maintain consistent styling patterns**
8. **Optimize for performance and accessibility**

## 🔮 Future Enhancements

- **Theme System**: Advanced theming with CSS variables
- **Internationalization**: Multi-language support
- **Advanced State Management**: Redux/Zustand integration
- **Micro-frontends**: Independent deployment of components
- **Performance Monitoring**: Component-level performance tracking
- **Accessibility**: Enhanced ARIA support and keyboard navigation

---

This architecture provides a solid foundation for building scalable, maintainable, and user-friendly decentralized applications while ensuring consistency across all pages and user types. 