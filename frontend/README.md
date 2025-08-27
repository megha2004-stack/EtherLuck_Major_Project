# EtherLuck Frontend

A modern, responsive frontend for the EtherLuck decentralized lottery system built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MetaMask browser extension

### Installation
```bash
# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Edit .env with your values
# NEXT_PUBLIC_CONTRACT_ADDRESS=your_contract_address
# NEXT_PUBLIC_NETWORK_ID=11155111

# Start development server
npm run dev
```

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js App Router pages
├── components/             # Reusable React components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── config/                 # Configuration files
└── utils/                  # Helper functions
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
- `npm run test` - Run tests
- `npm run format` - Format code with Prettier

## 🎨 Styling

This project uses Tailwind CSS for styling with a custom design system including:
- Primary and secondary color palettes
- Custom animations and transitions
- Responsive design utilities
- Glassmorphism effects

## 🔧 Configuration

### Environment Variables
- `NEXT_PUBLIC_CONTRACT_ADDRESS` - Smart contract address
- `NEXT_PUBLIC_NETWORK_ID` - Ethereum network ID
- `NEXT_PUBLIC_API_URL` - API endpoint URL

### TypeScript
- Strict type checking enabled
- Path aliases configured for clean imports
- Next.js types included

### Testing
- Jest configuration for unit testing
- React Testing Library for component testing
- Mock setup for Web3 and Next.js router

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
vercel --prod
```

### Netlify
```bash
# Deploy to Netlify
npm run build
# Upload the 'out' folder to Netlify
```

## 📚 Documentation

- [Architecture Guide](./ARCHITECTURE.md)
- [Component Architecture](./COMPONENT_ARCHITECTURE.md)
- [Getting Started Guide](./GETTING_STARTED.md)

## 🤝 Contributing

1. Follow the established code style
2. Write tests for new features
3. Update documentation as needed
4. Use conventional commit messages

## 📄 License

MIT License - see LICENSE file for details 