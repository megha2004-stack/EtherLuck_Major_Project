# EtherLuck Testing Guide

## 🧪 Overview

This guide provides comprehensive testing strategies and examples for the EtherLuck decentralized lottery system, covering smart contract testing, frontend testing, and integration testing.

## 📋 Testing Strategy

### Testing Pyramid
```
    E2E Tests (Few)
   /            \
Integration Tests
   \            /
    Unit Tests (Many)
```

### Test Types
1. **Unit Tests**: Individual function testing
2. **Integration Tests**: Contract interaction testing
3. **End-to-End Tests**: Complete user flow testing
4. **Security Tests**: Vulnerability and attack testing

## 🏗️ Smart Contract Testing

### Test Setup

#### Test Configuration
```javascript
// test/EtherLuck.test.js
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EtherLuck", function () {
  let etherLuck;
  let owner;
  let player1;
  let player2;
  let vrfCoordinatorV2Mock;

  beforeEach(async function () {
    [owner, player1, player2] = await ethers.getSigners();
    
    // Deploy mock VRF coordinator
    const VRFCoordinatorV2Mock = await ethers.getContractFactory("VRFCoordinatorV2Mock");
    vrfCoordinatorV2Mock = await VRFCoordinatorV2Mock.deploy(0, 0);
    await vrfCoordinatorV2Mock.deployed();

    // Deploy EtherLuck contract
    const EtherLuck = await ethers.getContractFactory("EtherLuck");
    etherLuck = await EtherLuck.deploy(
      vrfCoordinatorV2Mock.address,
      1, // subscriptionId
      "0x79d3d8832d904592c0bf9818b621522c988bb8b0c05cdc3b15aea1b6e8db0c15", // keyHash
      ethers.utils.parseEther("0.01"), // entranceFee
      500000 // callbackGasLimit
    );
    await etherLuck.deployed();
  });
});
```

### Unit Tests

#### Constructor Tests
```javascript
describe("Constructor", function () {
  it("Should set the correct entrance fee", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    expect(entranceFee).to.equal(ethers.utils.parseEther("0.01"));
  });

  it("Should set the correct owner", async function () {
    expect(await etherLuck.owner()).to.equal(owner.address);
  });

  it("Should set lottery state to OPEN", async function () {
    expect(await etherLuck.getLotteryState()).to.equal(0); // OPEN
  });
});
```

#### Lottery Entry Tests
```javascript
describe("enterLottery", function () {
  it("Should allow players to enter with correct fee", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    
    await expect(etherLuck.connect(player1).enterLottery({ value: entranceFee }))
      .to.emit(etherLuck, "LotteryEnter")
      .withArgs(player1.address);

    expect(await etherLuck.getNumberOfPlayers()).to.equal(1);
    expect(await etherLuck.getPlayer(0)).to.equal(player1.address);
  });

  it("Should reject entry with insufficient fee", async function () {
    const insufficientFee = ethers.utils.parseEther("0.005");
    
    await expect(
      etherLuck.connect(player1).enterLottery({ value: insufficientFee })
    ).to.be.revertedWith("Not enough ETH to enter lottery");
  });

  it("Should reject entry when lottery is calculating", async function () {
    // Enter lottery
    const entranceFee = await etherLuck.getEntranceFee();
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    
    // Request random winner (sets state to CALCULATING)
    await etherLuck.requestRandomWinner();
    
    // Try to enter again
    await expect(
      etherLuck.connect(player2).enterLottery({ value: entranceFee })
    ).to.be.revertedWith("Lottery is not open");
  });
});
```

#### Winner Selection Tests
```javascript
describe("Winner Selection", function () {
  it("Should allow owner to request random winner", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    
    await expect(etherLuck.requestRandomWinner())
      .to.emit(etherLuck, "RequestedLotteryWinner");
    
    expect(await etherLuck.getLotteryState()).to.equal(1); // CALCULATING
  });

  it("Should reject random winner request from non-owner", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    
    await expect(
      etherLuck.connect(player1).requestRandomWinner()
    ).to.be.revertedWith("Ownable: caller is not the owner");
  });

  it("Should reject random winner request with no players", async function () {
    await expect(etherLuck.requestRandomWinner())
      .to.be.revertedWith("No players in lottery");
  });
});
```

#### VRF Integration Tests
```javascript
describe("VRF Integration", function () {
  it("Should fulfill random words and select winner", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    await etherLuck.connect(player2).enterLottery({ value: entranceFee });
    
    // Request random winner
    const tx = await etherLuck.requestRandomWinner();
    const receipt = await tx.wait();
    const requestId = receipt.events[0].args.requestId;
    
    // Fulfill random words
    const randomWords = [123]; // Mock random number
    await vrfCoordinatorV2Mock.fulfillRandomWords(requestId, etherLuck.address);
    
    // Check winner was selected
    const winner = await etherLuck.getRecentWinner();
    expect(winner).to.be.oneOf([player1.address, player2.address]);
    
    // Check lottery state reset
    expect(await etherLuck.getLotteryState()).to.equal(0); // OPEN
    expect(await etherLuck.getNumberOfPlayers()).to.equal(0);
  });
});
```

### Integration Tests

#### Complete Lottery Flow
```javascript
describe("Complete Lottery Flow", function () {
  it("Should complete full lottery cycle", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    const initialBalance = await player1.getBalance();
    
    // Multiple players enter
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    await etherLuck.connect(player2).enterLottery({ value: entranceFee });
    await etherLuck.connect(player3).enterLottery({ value: entranceFee });
    
    expect(await etherLuck.getNumberOfPlayers()).to.equal(3);
    
    // Request winner
    await etherLuck.requestRandomWinner();
    
    // Fulfill random words
    const randomWords = [1]; // Will select player at index 1
    await vrfCoordinatorV2Mock.fulfillRandomWords(1, etherLuck.address);
    
    // Check winner received prize
    const finalBalance = await player2.getBalance();
    expect(finalBalance.gt(initialBalance)).to.be.true;
    
    // Check lottery reset
    expect(await etherLuck.getNumberOfPlayers()).to.equal(0);
    expect(await etherLuck.getLotteryState()).to.equal(0);
  });
});
```

## 🎨 Frontend Testing

### Component Testing

#### Wallet Connection Component
```javascript
// frontend/__tests__/WalletConnection.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import WalletConnection from '../components/WalletConnection';

describe('WalletConnection', () => {
  it('should show connect button when wallet is not connected', () => {
    render(<WalletConnection isConnected={false} onConnect={jest.fn()} />);
    
    expect(screen.getByText('Connect Wallet')).toBeInTheDocument();
  });

  it('should show disconnect button when wallet is connected', () => {
    render(<WalletConnection isConnected={true} onDisconnect={jest.fn()} />);
    
    expect(screen.getByText('Disconnect')).toBeInTheDocument();
  });

  it('should call onConnect when connect button is clicked', () => {
    const mockConnect = jest.fn();
    render(<WalletConnection isConnected={false} onConnect={mockConnect} />);
    
    fireEvent.click(screen.getByText('Connect Wallet'));
    expect(mockConnect).toHaveBeenCalled();
  });
});
```

#### Lottery Interface Component
```javascript
// frontend/__tests__/LotteryInterface.test.js
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LotteryInterface from '../components/LotteryInterface';

describe('LotteryInterface', () => {
  const mockContract = {
    enterLottery: jest.fn(),
    getEntranceFee: jest.fn(),
    getNumberOfPlayers: jest.fn(),
  };

  beforeEach(() => {
    mockContract.getEntranceFee.mockResolvedValue('10000000000000000'); // 0.01 ETH
    mockContract.getNumberOfPlayers.mockResolvedValue('5');
  });

  it('should display current lottery information', async () => {
    render(<LotteryInterface contract={mockContract} />);
    
    await waitFor(() => {
      expect(screen.getByText('Entrance Fee: 0.01 ETH')).toBeInTheDocument();
      expect(screen.getByText('Players: 5')).toBeInTheDocument();
    });
  });

  it('should call enterLottery when enter button is clicked', async () => {
    mockContract.enterLottery.mockResolvedValue({ wait: jest.fn() });
    
    render(<LotteryInterface contract={mockContract} />);
    
    fireEvent.click(screen.getByText('Enter Lottery'));
    
    await waitFor(() => {
      expect(mockContract.enterLottery).toHaveBeenCalledWith({
        value: '10000000000000000'
      });
    });
  });
});
```

### Integration Testing

#### Contract Integration
```javascript
// frontend/__tests__/contractIntegration.test.js
import { ethers } from 'ethers';
import { connectToContract } from '../utils/contract';

describe('Contract Integration', () => {
  let provider;
  let signer;
  let contract;

  beforeEach(async () => {
    provider = new ethers.providers.JsonRpcProvider('http://localhost:8545');
    signer = provider.getSigner();
    contract = await connectToContract(signer);
  });

  it('should connect to contract successfully', () => {
    expect(contract.address).toBeDefined();
  });

  it('should get entrance fee from contract', async () => {
    const fee = await contract.getEntranceFee();
    expect(fee.gt(0)).toBe(true);
  });

  it('should enter lottery successfully', async () => {
    const fee = await contract.getEntranceFee();
    const tx = await contract.enterLottery({ value: fee });
    await tx.wait();
    
    const playerCount = await contract.getNumberOfPlayers();
    expect(playerCount.toNumber()).toBe(1);
  });
});
```

## 🔒 Security Testing

### Reentrancy Attack Tests
```javascript
describe("Security Tests", function () {
  it("Should prevent reentrancy attacks", async function () {
    // Deploy malicious contract that tries to reenter
    const MaliciousContract = await ethers.getContractFactory("MaliciousContract");
    const malicious = await MaliciousContract.deploy(etherLuck.address);
    
    const entranceFee = await etherLuck.getEntranceFee();
    
    // Try to attack
    await expect(
      malicious.attack({ value: entranceFee })
    ).to.be.revertedWith("ReentrancyGuard: reentrant call");
  });
});
```

### Access Control Tests
```javascript
describe("Access Control", function () {
  it("Should only allow owner to request random winner", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    
    await expect(
      etherLuck.connect(player1).requestRandomWinner()
    ).to.be.revertedWith("Ownable: caller is not the owner");
  });

  it("Should allow owner to request random winner", async function () {
    const entranceFee = await etherLuck.getEntranceFee();
    await etherLuck.connect(player1).enterLottery({ value: entranceFee });
    
    await expect(etherLuck.requestRandomWinner())
      .to.emit(etherLuck, "RequestedLotteryWinner");
  });
});
```

## 🚀 End-to-End Testing

### Complete User Journey
```javascript
// e2e/lottery-flow.test.js
describe('Complete Lottery Flow', () => {
  it('should allow user to enter and win lottery', async () => {
    // 1. Connect wallet
    await page.goto('http://localhost:3000');
    await page.click('[data-testid="connect-wallet"]');
    
    // 2. Enter lottery
    await page.click('[data-testid="enter-lottery"]');
    await page.waitForSelector('[data-testid="transaction-success"]');
    
    // 3. Wait for winner selection
    await page.waitForSelector('[data-testid="winner-announced"]');
    
    // 4. Verify winner display
    const winner = await page.textContent('[data-testid="winner-address"]');
    expect(winner).toBeDefined();
  });
});
```

## 📊 Test Coverage

### Coverage Configuration
```javascript
// hardhat.config.js
module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  gasReporter: {
    enabled: process.env.REPORT_GAS !== undefined,
    currency: "USD",
  },
  coverage: {
    enabled: true,
    exclude: [
      "test/",
      "scripts/",
      "coverage/",
    ],
  },
};
```

### Coverage Goals
- **Smart Contracts**: >90% line coverage
- **Frontend Components**: >80% line coverage
- **Integration Tests**: >70% coverage

## 🛠️ Test Commands

### Running Tests
```bash
# Run all tests
npm test

# Run specific test file
npx hardhat test test/EtherLuck.test.js

# Run with coverage
npx hardhat coverage

# Run frontend tests
cd frontend && npm test

# Run E2E tests
npm run test:e2e
```

### Test Scripts
```json
{
  "scripts": {
    "test": "hardhat test",
    "test:coverage": "hardhat coverage",
    "test:gas": "REPORT_GAS=true hardhat test",
    "test:frontend": "cd frontend && npm test",
    "test:e2e": "playwright test"
  }
}
```

## 📝 Best Practices

### Test Organization
- Group related tests using `describe` blocks
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Mock external dependencies

### Test Data
- Use fixtures for consistent test data
- Clean up state between tests
- Use realistic test values
- Test edge cases and error conditions

### Continuous Integration
- Run tests on every commit
- Enforce minimum coverage thresholds
- Use different environments for testing
- Automate test reporting

## 🚨 Common Issues

### Gas Limit Issues
```javascript
// Increase gas limit for complex tests
const tx = await contract.complexFunction({
  gasLimit: 1000000
});
```

### Network Issues
```javascript
// Use local network for testing
npx hardhat test --network localhost
```

### Async/Await Issues
```javascript
// Always await async operations
await expect(contract.function()).to.be.reverted;
```

## 📚 Additional Resources

- [Hardhat Testing Guide](https://hardhat.org/tutorial/testing-contracts)
- [Chai Assertion Library](https://www.chaijs.com/)
- [Jest Testing Framework](https://jestjs.io/)
- [Playwright E2E Testing](https://playwright.dev/) 