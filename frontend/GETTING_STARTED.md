# Getting Started with EtherLuck Frontend

This guide will help you set up and run the EtherLuck frontend application locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control
- **MetaMask** browser extension
- **VS Code** or your preferred code editor

## Installation

### 1. Clone the Repository

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy the environment example file
cp env.example .env

# Edit the .env file with your values
```

**Required Environment Variables:**

```env
# Contract Configuration
NEXT_PUBLIC_CONTRACT_ADDRESS=your_deployed_contract_address
NEXT_PUBLIC_NETWORK_ID=11155111

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Blockchain Configuration
NEXT_PUBLIC_CHAIN_ID=11155111
NEXT_PUBLIC_CHAIN_NAME=Sepolia

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_DEBUG=true
```

### 3. Development Server

```bash
# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── dashboard/          # Dashboard pages
│   ├── lottery/            # Lottery interaction pages
│   ├── admin/              # Admin pages (future)
│   └── api/                # API routes
├── components/             # Reusable React components
│   ├── layouts/            # Layout components
│   ├── lottery/            # Lottery-specific components
│   ├── ui/                 # UI components
│   └── index.ts            # Component exports
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── config/                 # Configuration files
└── utils/                  # Helper functions
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript checks |
| `npm run test` | Run tests |
| `npm run format` | Format code with Prettier |

## Development Workflow

### 1. Code Quality

```bash
# Run linting
npm run lint

# Fix linting issues automatically
npm run lint -- --fix

# Run type checking
npm run type-check

# Format code
npm run format
```

### 2. Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test -- --coverage
```

### 3. Building

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Configuration Files

### TypeScript (`tsconfig.json`)
- Strict type checking enabled
- Path aliases configured
- Next.js types included

### Tailwind CSS (`tailwind.config.mjs`)
- Custom color palette
- Responsive breakpoints
- Animation utilities

### ESLint (`eslint.config.mjs`)
- TypeScript support
- React hooks rules
- Next.js specific rules

### Jest (`jest.config.js`)
- React Testing Library setup
- Mock configurations
- Coverage reporting

## Web3 Integration

### Wallet Connection

The application uses MetaMask for wallet connection:

1. **Install MetaMask** browser extension
2. **Connect to Sepolia** testnet
3. **Get test ETH** from a faucet
4. **Connect wallet** through the UI

### Smart Contract Interaction

```typescript
// Example contract interaction
import { useContract } from '@/hooks/useContract';

const { contract, enterLottery } = useContract();

const handleEnterLottery = async () => {
  try {
    await enterLottery();
  } catch (error) {
    console.error('Error entering lottery:', error);
  }
};
```

## Styling

### Tailwind CSS

The project uses Tailwind CSS for styling:

```tsx
// Example component styling
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">Dashboard</h2>
  <p className="text-gray-600">Welcome to EtherLuck!</p>
</div>
```

### Custom Design System

- **Colors**: Primary and secondary palettes
- **Typography**: Inter font family
- **Spacing**: Consistent spacing scale
- **Animations**: Custom keyframes

## Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill the process using port 3000
   npx kill-port 3000
   ```

2. **TypeScript errors**
   ```bash
   # Run type checking
   npm run type-check
   ```

3. **ESLint errors**
   ```bash
   # Fix automatically
   npm run lint -- --fix
   ```

4. **Build errors**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run build
   ```

### MetaMask Issues

1. **Network not supported**
   - Add Sepolia testnet to MetaMask
   - Switch to Sepolia network

2. **Transaction failed**
   - Ensure you have enough test ETH
   - Check gas settings
   - Verify contract address

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod
```



## Contributing

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Run tests and linting**
5. **Submit a pull request**

### Code Standards

- Follow TypeScript best practices
- Use functional components with hooks
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## Support

If you encounter any issues:

1. Check the troubleshooting section
2. Review the documentation
3. Search existing issues
4. Create a new issue with details

## Next Steps

After setting up the frontend:

1. **Deploy smart contracts** to testnet
2. **Update environment variables** with contract addresses
3. **Test wallet connection** and contract interactions
4. **Customize styling** to match your brand
5. **Add additional features** as needed

Happy coding! 🍀 