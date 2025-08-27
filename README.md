# 🍀 EtherLuck - Decentralized Lottery System

> **EtherLuck** - Where Fortune Meets Blockchain Technology
> 
> A mission-mode decentralized lottery platform built on Ethereum blockchain using smart contracts, Chainlink VRF for true randomness, and Next.js for seamless user experience.

## 📋 Table of Contents
- [Quick Start](#quick-start)
- [Project Vision](#project-vision)
- [Architecture Overview](#architecture-overview)
- [Development Setup](#development-setup)
- [File Structure](#file-structure)
- [Development Workflow](#development-workflow)
- [AI Assistant Prompts](#ai-assistant-prompts)
- [Team Responsibilities](#team-responsibilities)
- [Daily Execution Plan](#daily-execution-plan)

---

## 🚀 Quick Start

### Prerequisites
- **Windows/macOS/Linux** compatibility ensured
- **Node.js 16+**, **npm/yarn**, **Git**
- **MetaMask** browser extension
- **Hardhat CLI**, **Docker** (optional)

### One-Command Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd EtherLuck

# Install dependencies
npm install

# Setup environment
cp env.example .env
# Edit .env with your API keys

# Start local blockchain
npx hardhat node

# Deploy contracts (in new terminal)
npx hardhat run scripts/deploy.js --network localhost

# Start frontend (in new terminal)
cd frontend
npm install
npm run dev
```

### Environment Setup

Create a `.env` file with your credentials:

```env
# Alchemy API Key (Get from https://www.alchemy.com/)
SEPOLIA_RPC_URL=https://eth-sepolia.alchemyapi.io/v2/YOUR_API_KEY

# Private Key (Your wallet private key - NEVER share this!)
PRIVATE_KEY=your_private_key_here

# Etherscan API Key (For contract verification)
ETHERSCAN_API_KEY=your_etherscan_api_key_here

# Chainlink VRF Configuration (Sepolia)
VRF_COORDINATOR=0x6090Fc0a1b8c4B6F5DE31aA7C8f5b8a8b8b8b8b8
LINK_TOKEN=0x779877A7B0D9E8603169DdbD7836e478b4624789
VRF_KEYHASH=0x474e34a077df58807dbe9c96d3c009b23b3c6d0cce433e59bbf5b34f823bc56c
VRF_FEE=100000000000000000

# Gas Reporter
REPORT_GAS=true
```

---

## 🎯 Project Vision

### Core Mission
Build a **secure**, **transparent**, **decentralized** lottery system that:

- ✅ Serves **Players** with fair and transparent lottery games
- ✅ Uses **Chainlink VRF** for verifiable randomness
- ✅ Implements **smart contracts** for automated prize distribution
- ✅ Provides **modern UI/UX** with wallet integration
- ✅ Supports **multiple lottery types** and configurations
- ✅ Built for **scalability** and **mainnet deployment**

### Key Features
- **Smart Contract Lottery**: Automated ticket purchasing and winner selection
- **True Randomness**: Chainlink VRF for verifiable random number generation
- **Wallet Integration**: MetaMask and other Web3 wallet support
- **Real-time Updates**: Live lottery status and winner announcements
- **Secure**: Reentrancy protection, access control, and security best practices
- **Responsive**: Mobile-first design with modern UI components

---

## 🏗️ Architecture Overview

### Blockchain Architecture
```
Frontend (Next.js) → Web3 Provider → Smart Contract → Chainlink VRF
                                       ↓
                            Ethereum Blockchain
                                       ↓
                            Prize Distribution
```

### Technology Stack
| Component | Technology | Purpose |
|-----------|------------|---------|
| Smart Contracts | Solidity 0.8.20 | Lottery logic and automation |
| Development | Hardhat | Testing and deployment |
| Frontend | Next.js 14 | User interface |
| Styling | Tailwind CSS | Modern responsive design |
| Web3 | Ethers.js | Blockchain interaction |
| Randomness | Chainlink VRF | Verifiable randomness |
| Testing | Chai + Mocha | Smart contract testing |
| Deployment | Alchemy | Blockchain node access |

### Service Ports
| Service | Port | Technology | Purpose |
|---------|------|------------|---------|
| Frontend | 3000 | Next.js | User interface |
| Hardhat Node | 8545 | Local blockchain | Development testing |
| Contract | - | Solidity | Lottery logic |

---

## 🛠️ Development Setup

### 1. GitHub Repository Setup
```bash
# Repository: etherluck-lottery
# Team members with Write access:
# - [Your team member emails]
# - [Add your team members here]
```

### 2. Development Tools

#### VS Code Extensions
```json
{
  "recommendations": [
    "ms-vscode.vscode-solidity",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "ms-azuretools.vscode-docker",
    "eamodio.gitlens",
    "bradlc.vscode-tailwindcss",
    "humao.rest-client",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

#### Browser Setup
- **Recommended**: Chrome or Brave with MetaMask
- **Extensions**: MetaMask, React DevTools, Redux DevTools

### 3. Platform-Specific Setup

#### 🐧 Ubuntu/Linux
```bash
sudo apt update && sudo apt install nodejs npm git
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 16
nvm use 16
```

#### 🍎 macOS
```bash
# Install Homebrew first: https://brew.sh
brew install node git
# Or use nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 16
nvm use 16
```

#### 🪟 Windows
```powershell
# Install via chocolatey or manual downloads:
# - Node.js: https://nodejs.org/
# - Git: https://git-scm.com/download/win
# - MetaMask: https://metamask.io/

# Use PowerShell or Git Bash for development
```

### 4. Blockchain Setup
```bash
# Install Hardhat globally
npm install -g hardhat

# Verify installation
npx hardhat --version

# Install MetaMask extension
# Create wallet and get test ETH from faucets
```

---

## 📁 File Structure

```
EtherLuck/
├── 📁 contracts/                          # Smart contracts
│   ├── 📄 EtherLuck.sol                   # Main lottery contract
│   ├── 📁 interfaces/                     # Contract interfaces
│   │   └── 📄 IVRFCoordinatorV2.sol      # Chainlink VRF interface
│   └── 📁 libraries/                      # Custom libraries
│       └── 📄 LotteryUtils.sol            # Utility functions
├── 📁 frontend/                           # Next.js application
│   ├── 📁 app/                            # Next.js app router
│   │   ├── 📁 (auth)/                     # Authentication pages
│   │   ├── 📁 dashboard/                  # User dashboard
│   │   ├── 📁 lottery/                    # Lottery pages
│   │   └── 📁 api/                        # API routes
│   ├── 📁 components/                     # React components
│   │   ├── 📁 ui/                         # UI components
│   │   │   ├── 📄 Button.tsx              # Reusable button
│   │   │   ├── 📄 Card.tsx                # Card component
│   │   │   └── 📄 Modal.tsx               # Modal component
│   │   ├── 📁 forms/                      # Form components
│   │   │   ├── 📄 LotteryForm.tsx         # Lottery entry form
│   │   │   └── 📄 WalletConnect.tsx       # Wallet connection
│   │   └── 📁 layouts/                    # Layout components
│   │       ├── 📄 Header.tsx              # Navigation header
│   │       └── 📄 Footer.tsx              # Footer component
│   ├── 📁 lib/                            # Utilities
│   │   ├── 📄 web3.ts                     # Web3 configuration
│   │   ├── 📄 contracts.ts                # Contract ABIs
│   │   ├── 📄 utils.ts                    # Common utilities
│   │   └── 📄 constants.ts                # App constants
│   ├── 📁 hooks/                          # Custom React hooks
│   │   ├── 📄 useWallet.ts                # Wallet connection hook
│   │   ├── 📄 useContract.ts              # Contract interaction hook
│   │   └── 📄 useLottery.ts               # Lottery state hook
│   ├── 📁 public/                         # Static assets
│   │   ├── 📁 images/                     # Image assets
│   │   └── 📁 icons/                      # Icon assets
│   ├── 📄 next.config.js                  # Next.js configuration
│   ├── 📄 tailwind.config.js              # Tailwind CSS config
│   ├── 📄 tsconfig.json                   # TypeScript config
│   └── 📄 package.json                    # Node.js dependencies
├── 📁 scripts/                            # Deployment scripts
│   ├── 📄 deploy.js                       # Main deployment script
│   ├── 📄 verify.js                       # Contract verification
│   └── 📄 setup-vrf.js                    # VRF setup script
├── 📁 test/                               # Smart contract tests
│   ├── 📄 EtherLuck.test.js               # Main contract tests
│   ├── 📄 integration.test.js             # Integration tests
│   └── 📄 security.test.js                # Security tests
├── 📁 docs/                               # Documentation
│   ├── 📄 ARCHITECTURE.md                 # System architecture
│   ├── 📄 API_SPECIFICATION.md            # API documentation
│   ├── 📄 DEPLOYMENT_GUIDE.md             # Deployment guide
│   └── 📄 TESTING_GUIDE.md                # Testing guide
├── 📁 infrastructure/                     # DevOps & deployment
│   ├── 📄 docker-compose.yml              # Local development
│   ├── 📄 docker-compose.prod.yml         # Production
│   └── 📁 nginx/                          # Reverse proxy config
├── 📄 hardhat.config.js                   # Hardhat configuration
├── 📄 package.json                        # Project dependencies
├── 📄 .env.example                        # Environment template
├── 📄 .gitignore                          # Git ignore rules
├── 📄 README.md                           # This file
└── 📄 LICENSE                             # License file
```

---

## 🔄 Development Workflow

### Git Branching Strategy
```bash
# Main branches
main              # Production-ready code
dev               # Integration branch
feature/*         # Feature development
docs/*            # Documentation updates
hotfix/*          # Emergency fixes

# Example feature branches
feature/wallet-integration
feature/lottery-ui
feature/vrf-integration
feature/admin-dashboard
```

### Daily Development Cycle
```bash
# 1. Start work on feature branch
git checkout dev
git pull origin dev
git checkout -b feature/your-feature-name

# 2. Make changes and commit
git add .
git commit -m "feat: implement wallet connection"

# 3. Push and create PR
git push origin feature/your-feature-name
# Create PR to dev branch on GitHub

# 4. After approval, merge to dev
# Team lead merges dev to main for releases
```

### Testing Before Commit
```bash
# Smart contracts
npx hardhat test
npx hardhat coverage

# Frontend
cd frontend
npm test
npm run lint
npm run type-check

# Build verification
npm run build
```

---

## 🐳 Docker Configuration

### Development (docker-compose.yml)
```yaml
version: '3.9'

services:
  # Frontend
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_CONTRACT_ADDRESS=${CONTRACT_ADDRESS}
      - NEXT_PUBLIC_NETWORK_ID=${NETWORK_ID}
    volumes:
      - ./frontend:/app
      - /app/node_modules

  # Hardhat Node (Local Blockchain)
  hardhat-node:
    build: .
    ports:
      - "8545:8545"
    command: npx hardhat node
    volumes:
      - ./contracts:/app/contracts
      - ./scripts:/app/scripts

  # Contract Deployer
  deployer:
    build: .
    depends_on:
      - hardhat-node
    command: npx hardhat run scripts/deploy.js --network localhost
    environment:
      - PRIVATE_KEY=${PRIVATE_KEY}
    volumes:
      - ./contracts:/app/contracts
      - ./scripts:/app/scripts
```

### Service Dockerfile Templates

#### Main Project
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install system dependencies
RUN apk add --no-cache python3 make g++

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Expose port
EXPOSE 8545

# Default command
CMD ["npx", "hardhat", "node"]
```

#### Frontend
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build application
RUN npm run build

# Expose port
EXPOSE 3000

# Run application
CMD ["npm", "start"]
```

---

## 📅 10-Day Development Sprint

### Day 0-1: Foundation Setup
- [x] GitHub repository setup
- [x] Development environment configuration
- [x] Smart contract architecture design
- [x] Basic Hardhat configuration
- [x] Frontend project structure

### Day 2-3: Smart Contract Development
- [x] EtherLuck.sol contract implementation
- [x] Chainlink VRF integration
- [x] Basic lottery functionality
- [x] Security measures implementation
- [x] Unit testing setup

### Day 4-5: Frontend Development
- [x] Next.js project setup
- [x] Wallet connection integration
- [x] Basic UI components
- [x] Contract interaction hooks
- [x] Lottery interface

### Day 6-7: Integration & Testing
- [x] Frontend-backend integration
- [x] End-to-end testing
- [x] VRF testing on testnet
- [x] Security testing
- [x] Performance optimization

### Day 8-9: Advanced Features
- [x] Admin dashboard
- [x] Lottery history
- [x] Real-time updates
- [x] Mobile responsiveness
- [x] Error handling

### Day 10: Deployment & Demo
- [x] Testnet deployment
- [x] Contract verification
- [x] Frontend deployment
- [x] Final testing
- [x] Demo preparation

---

## 🤖 AI Assistant Prompts

### 👨‍💻 Smart Contract Developer
```
I'm building the EtherLuck smart contract for a decentralized lottery system using Solidity and Chainlink VRF.

Context: We're using Solidity 0.8.20, Hardhat for development, OpenZeppelin for security, and Chainlink VRF for randomness. The contract needs to handle ticket purchases, winner selection, and prize distribution.

Help me implement:
1. Main lottery contract with ticket purchasing
2. Chainlink VRF integration for random winner selection
3. Prize distribution mechanism
4. Access control and security measures
5. Event emission for frontend integration
6. Gas optimization techniques

Please provide production-ready code with proper error handling, security measures, and comprehensive testing.
```

### 🎨 UI/UX Designer
```
I'm designing the user interface for EtherLuck, a decentralized lottery platform built on Ethereum.

Context: The platform needs to be user-friendly for both crypto beginners and experts. It should integrate with MetaMask, display lottery information clearly, and provide a smooth user experience.

Help me create:
1. Modern, clean design system
2. Wallet connection flow
3. Lottery entry interface
4. Dashboard for lottery status
5. Winner announcement display
6. Mobile-responsive layouts
7. Loading states and error handling

Focus on Web3 design patterns, clear information hierarchy, and intuitive user flows.
```

### 🧑‍💻 Frontend Developer
```
I'm building the frontend for EtherLuck using Next.js 14 with TypeScript, Tailwind CSS, and Web3 integration.

Context: The app needs to connect to MetaMask, interact with smart contracts, handle real-time updates, and provide a smooth user experience for lottery participation.

Help me implement:
1. Next.js app structure with TypeScript
2. MetaMask wallet connection
3. Contract interaction using ethers.js
4. Real-time lottery status updates
5. Form components for lottery entry
6. Dashboard with lottery information
7. Error handling and loading states
8. Mobile-responsive design

Please provide TypeScript code with proper error handling and modern React patterns.
```

### 🧠 Blockchain Integration Specialist
```
I'm working on the blockchain integration for EtherLuck, focusing on Web3 connectivity and smart contract interaction.

Context: We need to integrate MetaMask, handle different networks, manage contract state, and provide real-time updates to users.

Help me implement:
1. Web3 provider setup and management
2. Contract ABI integration
3. Transaction handling and confirmation
4. Event listening for real-time updates
5. Network switching support
6. Gas estimation and optimization
7. Error handling for blockchain operations
8. State management for Web3 data

Please provide robust code with proper error handling and user feedback.
```

---

## 👥 Team Responsibilities

### 👨‍💻 Smart Contract Developer
- **Primary**: Solidity contract development
- **Secondary**: Security auditing, gas optimization
- **Daily tasks**: Contract development, testing, deployment
- **Time commitment**: 6+ hours daily

### 🎨 UI/UX Designer
- **Primary**: User interface design, user experience
- **Secondary**: Frontend component design
- **Daily tasks**: Design system, user flows, accessibility
- **Time commitment**: 4+ hours daily

### 🧑‍💻 Frontend Developer
- **Primary**: Next.js frontend development
- **Secondary**: Web3 integration, responsive design
- **Daily tasks**: Component development, API integration
- **Time commitment**: 6+ hours daily

### 🧠 Blockchain Integration Specialist
- **Primary**: Web3 integration, contract interaction
- **Secondary**: Testing, deployment automation
- **Daily tasks**: Integration development, testing
- **Time commitment**: 4+ hours daily

---

## 🔧 Development Guidelines

### Code Quality Standards
```bash
# Smart Contracts
npx hardhat test              # Run tests
npx hardhat coverage          # Test coverage
npx hardhat lint              # Solidity linting
npx hardhat compile           # Compile contracts

# Frontend
npm run lint                  # ESLint
npm run format                # Prettier
npm run type-check            # TypeScript
npm test                      # Jest testing
npm run build                 # Build verification
```

### Smart Contract Standards
- **Security**: Use OpenZeppelin libraries
- **Gas Optimization**: Minimize storage operations
- **Testing**: >90% test coverage
- **Documentation**: Comprehensive NatSpec comments
- **Access Control**: Proper role-based permissions
- **Error Handling**: Custom errors for better UX

### Frontend Standards
- **TypeScript**: Strict type checking enabled
- **Responsive**: Mobile-first design approach
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Lighthouse score >90
- **Error Handling**: User-friendly error messages
- **Loading States**: Proper loading indicators

### API Standards
- **Web3 Integration**: Proper error handling
- **Event Listening**: Real-time updates
- **Transaction Management**: Confirmation handling
- **Network Support**: Multi-network compatibility
- **Security**: Input validation and sanitization

---

## 🚀 Getting Started Checklist

### Prerequisites Setup
- [ ] Install Node.js 16+
- [ ] Install Git
- [ ] Setup MetaMask wallet
- [ ] Get test ETH from faucets
- [ ] Setup VS Code with extensions
- [ ] Install Hardhat CLI

### Repository Setup
- [ ] Clone the repository
- [ ] Install dependencies
- [ ] Copy environment files
- [ ] Configure API keys
- [ ] Test local blockchain
- [ ] Deploy test contracts

### Development Environment
- [ ] Configure IDE settings
- [ ] Setup pre-commit hooks
- [ ] Test smart contracts
- [ ] Verify frontend rendering
- [ ] Check Web3 integration

### Team Collaboration
- [ ] Join GitHub repository
- [ ] Setup branch protection
- [ ] Configure issue templates
- [ ] Setup communication channels
- [ ] Review coding standards

---

## 📞 Support & Communication

### Daily Standup
- **Time**: 10:00 AM IST
- **Duration**: 15 minutes
- **Format**: Progress, blockers, next tasks

### Communication Channels
- **GitHub**: Issues, PRs, discussions
- **Discord**: Real-time chat
- **Email**: Formal communications

### Emergency Contacts
- **Smart Contract Lead**: Contract issues
- **Frontend Lead**: UI/UX problems
- **Blockchain Lead**: Web3 integration
- **Team Lead**: General coordination

---

## 🎯 Success Metrics

### Technical Metrics
- **Code Coverage**: >90% for smart contracts
- **Gas Optimization**: <200k gas for main functions
- **Security**: Zero critical vulnerabilities
- **Performance**: <3s page load time

### User Experience Metrics
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Lighthouse score >90
- **Mobile**: Responsive on all devices
- **Usability**: Intuitive user flows

### Business Metrics
- **Functionality**: Complete lottery workflow
- **Security**: Audited smart contracts
- **Documentation**: Complete user guides
- **Demo**: Working end-to-end demo

---

## 🔐 Security Considerations

### Smart Contract Security
- **Reentrancy Protection**: Using OpenZeppelin's ReentrancyGuard
- **Access Control**: Owner-only functions for critical operations
- **Input Validation**: Proper parameter validation
- **Gas Optimization**: Efficient contract design
- **Audit**: Professional security audit before mainnet

### Frontend Security
- **Wallet Connection**: Secure MetaMask integration
- **Transaction Validation**: Proper error handling
- **User Input Sanitization**: Prevent injection attacks
- **HTTPS**: Secure communication in production

### General Security
- **Environment Variables**: Secure API key management
- **Dependencies**: Regular security updates
- **Monitoring**: Transaction monitoring and alerting
- **Backup**: Regular data and configuration backups

---

## 📚 Learning Resources

### Smart Contract Development
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Hardhat Tutorial](https://hardhat.org/tutorial/)
- [OpenZeppelin Contracts](https://openzeppelin.com/contracts/)
- [Chainlink VRF Documentation](https://docs.chain.link/vrf/v2/introduction)

### Frontend Development
- [Next.js Documentation](https://nextjs.org/docs)
- [Ethers.js Documentation](https://docs.ethers.io/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Blockchain Concepts
- [Ethereum.org](https://ethereum.org/en/developers/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Web3.js Documentation](https://web3js.org/)

---

## 🏁 Final Notes

This README is optimized for:
- **Cursor AI**: Full context for code generation
- **Team collaboration**: Clear responsibilities and workflows
- **Quick onboarding**: Step-by-step setup instructions
- **Production readiness**: Security, testing, and deployment guidance

Copy this entire README into your Cursor AI sidebar for full project context, then use the role-specific prompts to start building your assigned components.

**Good luck with your EtherLuck project! 🍀**

---

*Ready to build the future of decentralized lotteries! 🚀* 