# EtherLuck Deployment Guide

## 🚀 Overview

This guide provides step-by-step instructions for deploying the EtherLuck decentralized lottery system across different environments.

## 📋 Prerequisites

### Required Tools
- Node.js (v16 or higher)
- npm or yarn
- Git
- MetaMask browser extension
- Hardhat CLI

### Required Accounts
- [Alchemy](https://www.alchemy.com/) account for blockchain node access
- [Etherscan](https://etherscan.io/) account for contract verification
- [Chainlink](https://chain.link/) account for VRF subscription

## 🔧 Environment Setup

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd EtherLuck
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
```bash
cp env.example .env
```

Edit `.env` file with your credentials:
```env
# Alchemy API Key
SEPOLIA_RPC_URL=https://eth-sepolia.alchemyapi.io/v2/YOUR_API_KEY

# Private Key (NEVER share this!)
PRIVATE_KEY=your_private_key_here

# Etherscan API Key
ETHERSCAN_API_KEY=your_etherscan_api_key_here

# Chainlink VRF Configuration
VRF_COORDINATOR=0x6090Fc0a1b8c4B6F5DE31aA7C8f5b8a8b8b8b8b8
LINK_TOKEN=0x779877A7B0D9E8603169DdbD7836e478b4624789
VRF_KEYHASH=0x474e34a077df58807dbe9c96d3c009b23b3c6d0cce433e59bbf5b34f823bc56c
VRF_FEE=100000000000000000
```

## 🧪 Local Development Deployment

### 1. Start Local Blockchain
```bash
npx hardhat node
```

### 2. Deploy Contracts Locally
```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
```

### 4. Test Local Deployment
- Open browser to `http://localhost:3000`
- Connect MetaMask to local network (127.0.0.1:8545)
- Import test accounts from Hardhat output
- Test lottery functionality

## 🧪 Testnet Deployment (Sepolia)

### 1. Get Testnet ETH
- Visit [Sepolia Faucet](https://sepoliafaucet.com/)
- Request test ETH for your wallet

### 2. Set Up Chainlink VRF
1. Go to [Chainlink VRF](https://vrf.chain.link/)
2. Create a subscription
3. Fund your subscription with LINK tokens
4. Note your subscription ID

### 3. Update Environment Variables
```env
VRF_SUBSCRIPTION_ID=your_subscription_id_here
```

### 4. Deploy to Sepolia
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### 5. Verify Contracts
```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
```

### 6. Deploy Frontend
```bash
cd frontend
npm run build
npm run export
```

### 7. Host Frontend
- Deploy to Vercel, Netlify, or similar
- Update contract addresses in frontend configuration

## 🏭 Production Deployment (Mainnet)

### 1. Security Audit
- Conduct thorough security audit
- Test all functionality extensively
- Review gas optimization

### 2. Prepare Mainnet Environment
```env
# Mainnet RPC URL
MAINNET_RPC_URL=https://eth-mainnet.alchemyapi.io/v2/YOUR_API_KEY

# Mainnet VRF Configuration
MAINNET_VRF_COORDINATOR=0x271682DEB8C4E0901D1a1550aD2e64D568E69909
MAINNET_LINK_TOKEN=0x514910771AF9Ca656af840dff83E8264EcF986CA
MAINNET_VRF_KEYHASH=0x8af398995b04c28e9951adb9721ef74c74f93e6a478f39e7e0777be13527e7ef
```

### 3. Deploy to Mainnet
```bash
npx hardhat run scripts/deploy.js --network mainnet
```

### 4. Verify on Etherscan
```bash
npx hardhat verify --network mainnet <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
```

### 5. Deploy Frontend
```bash
cd frontend
npm run build
npm run export
```

### 6. Production Hosting
- Deploy to production hosting service
- Set up custom domain
- Configure SSL certificates

## 📊 Deployment Scripts

### Basic Deployment Script
```javascript
// scripts/deploy.js
const hre = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const EtherLuck = await hre.ethers.getContractFactory("EtherLuck");
  const etherLuck = await EtherLuck.deploy(
    process.env.VRF_COORDINATOR,
    process.env.VRF_SUBSCRIPTION_ID,
    process.env.VRF_KEYHASH,
    ethers.utils.parseEther("0.01"), // 0.01 ETH entrance fee
    500000 // callback gas limit
  );

  await etherLuck.deployed();
  console.log("EtherLuck deployed to:", etherLuck.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### Advanced Deployment Script
```javascript
// scripts/deploy-with-verification.js
const hre = require("hardhat");

async function main() {
  // Deploy contract
  const EtherLuck = await hre.ethers.getContractFactory("EtherLuck");
  const etherLuck = await EtherLuck.deploy(/* constructor args */);
  await etherLuck.deployed();

  // Wait for deployment confirmation
  await etherLuck.deployTransaction.wait(6);

  // Verify contract
  try {
    await hre.run("verify:verify", {
      address: etherLuck.address,
      constructorArguments: [/* constructor args */],
    });
    console.log("Contract verified successfully");
  } catch (error) {
    console.log("Verification failed:", error);
  }
}
```

## 🔐 Security Checklist

### Pre-Deployment
- [ ] Smart contract security audit completed
- [ ] All tests passing
- [ ] Gas optimization verified
- [ ] Access control properly configured
- [ ] Error handling implemented

### Post-Deployment
- [ ] Contract addresses verified
- [ ] Frontend configuration updated
- [ ] Monitoring setup configured
- [ ] Backup procedures established
- [ ] Emergency procedures documented

## 📈 Monitoring and Maintenance

### Smart Contract Monitoring
```javascript
// Monitor contract events
contract.on("LotteryEnter", (player) => {
  console.log("New player entered:", player);
});

contract.on("WinnerPicked", (winner) => {
  console.log("Winner selected:", winner);
});
```

### Health Checks
- Monitor contract balance
- Track gas usage
- Monitor VRF requests
- Check for failed transactions

### Backup and Recovery
- Regular contract state backups
- Frontend deployment backups
- Environment configuration backups
- Recovery procedures documented

## 🚨 Troubleshooting

### Common Issues

#### Contract Deployment Fails
- Check gas limit settings
- Verify network configuration
- Ensure sufficient balance for deployment

#### VRF Not Working
- Verify subscription is funded
- Check coordinator address
- Ensure proper key hash

#### Frontend Connection Issues
- Verify contract addresses
- Check network configuration
- Ensure MetaMask is connected to correct network

### Support Resources
- [Hardhat Documentation](https://hardhat.org/docs)
- [Chainlink VRF Docs](https://docs.chain.link/vrf/v2/introduction)
- [Etherscan API Docs](https://docs.etherscan.io/)
- [Alchemy Documentation](https://docs.alchemy.com/)

## 📝 Post-Deployment Checklist

### Immediate Actions
- [ ] Verify contract deployment
- [ ] Test all functionality
- [ ] Update documentation
- [ ] Notify team members

### Ongoing Maintenance
- [ ] Monitor contract performance
- [ ] Update dependencies regularly
- [ ] Backup data regularly
- [ ] Review security measures

### Future Considerations
- [ ] Plan for upgrades
- [ ] Consider scaling solutions
- [ ] Monitor gas costs
- [ ] Plan feature additions 