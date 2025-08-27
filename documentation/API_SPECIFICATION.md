# EtherLuck API Specification

## 📋 Overview

This document provides detailed specifications for all APIs in the EtherLuck decentralized lottery system, including smart contract functions and frontend integration points.

## 🏗️ Smart Contract API

### Contract: EtherLuck.sol

#### Constructor
```solidity
constructor(
    address vrfCoordinatorV2,
    uint64 subscriptionId,
    bytes32 gasLane,
    uint256 entranceFee,
    uint32 callbackGasLimit
)
```

**Parameters:**
- `vrfCoordinatorV2`: Chainlink VRF Coordinator address
- `subscriptionId`: VRF subscription ID
- `gasLane`: Gas lane key hash for VRF
- `entranceFee`: Cost to enter lottery (in wei)
- `callbackGasLimit`: Gas limit for VRF callback

#### Public Functions

##### enterLottery()
```solidity
function enterLottery() public payable nonReentrant
```

**Description:** Allows users to enter the lottery by paying the entrance fee.

**Parameters:** None (uses `msg.value` for payment)

**Requirements:**
- `msg.value >= entranceFee`
- `lotteryState == OPEN`

**Events Emitted:**
- `LotteryEnter(address indexed player)`

**Returns:** None

##### getEntranceFee()
```solidity
function getEntranceFee() public view returns (uint256)
```

**Description:** Returns the current entrance fee for the lottery.

**Parameters:** None

**Returns:** `uint256` - Entrance fee in wei

##### getLotteryState()
```solidity
function getLotteryState() public view returns (LotteryState)
```

**Description:** Returns the current state of the lottery.

**Parameters:** None

**Returns:** `LotteryState` - Current lottery state (OPEN or CALCULATING)

##### getNumberOfPlayers()
```solidity
function getNumberOfPlayers() public view returns (uint256)
```

**Description:** Returns the number of players currently in the lottery.

**Parameters:** None

**Returns:** `uint256` - Number of players

##### getRecentWinner()
```solidity
function getRecentWinner() public view returns (address)
```

**Description:** Returns the address of the most recent winner.

**Parameters:** None

**Returns:** `address` - Winner's address

##### getPlayer(uint256 index)
```solidity
function getPlayer(uint256 index) public view returns (address)
```

**Description:** Returns the address of a player at a specific index.

**Parameters:**
- `index`: Player index in the players array

**Returns:** `address` - Player's address

##### getPlayers()
```solidity
function getPlayers() public view returns (address[] memory)
```

**Description:** Returns the complete array of player addresses.

**Parameters:** None

**Returns:** `address[]` - Array of all player addresses

##### getLastTimeStamp()
```solidity
function getLastTimeStamp() public view returns (uint256)
```

**Description:** Returns the timestamp of the last lottery draw.

**Parameters:** None

**Returns:** `uint256` - Last draw timestamp

#### Owner Functions

##### requestRandomWinner()
```solidity
function requestRandomWinner() external onlyOwner
```

**Description:** Triggers the random winner selection process using Chainlink VRF.

**Parameters:** None

**Requirements:**
- Caller must be contract owner
- `players.length > 0`
- `lotteryState == OPEN`

**Events Emitted:**
- `RequestedLotteryWinner(uint256 indexed requestId)`

**Returns:** None

#### Internal Functions

##### fulfillRandomWords(uint256 requestId, uint256[] memory randomWords)
```solidity
function fulfillRandomWords(uint256 requestId, uint256[] memory randomWords) internal override
```

**Description:** Callback function called by Chainlink VRF to process random number and select winner.

**Parameters:**
- `requestId`: VRF request ID
- `randomWords`: Array of random numbers from VRF

**Events Emitted:**
- `WinnerPicked(address indexed winner)`

**Returns:** None

## 🎨 Frontend API

### Wallet Connection

#### connectWallet()
```javascript
async function connectWallet() {
    // Connect to MetaMask or other wallet
    // Returns: { success: boolean, account: string, error?: string }
}
```

#### disconnectWallet()
```javascript
async function disconnectWallet() {
    // Disconnect from wallet
    // Returns: { success: boolean }
}
```

### Contract Interaction

#### enterLottery(entranceFee)
```javascript
async function enterLottery(entranceFee) {
    // Enter the lottery
    // Parameters: entranceFee (string) - Fee in wei
    // Returns: { success: boolean, txHash?: string, error?: string }
}
```

#### getLotteryInfo()
```javascript
async function getLotteryInfo() {
    // Get current lottery information
    // Returns: {
    //   entranceFee: string,
    //   lotteryState: number,
    //   numberOfPlayers: number,
    //   recentWinner: string,
    //   lastTimeStamp: number
    // }
}
```

#### getPlayers()
```javascript
async function getPlayers() {
    // Get all player addresses
    // Returns: { players: string[], error?: string }
}
```

#### requestRandomWinner()
```javascript
async function requestRandomWinner() {
    // Request random winner (owner only)
    // Returns: { success: boolean, txHash?: string, error?: string }
}
```

### Event Listeners

#### onLotteryEnter(callback)
```javascript
function onLotteryEnter(callback) {
    // Listen for lottery entry events
    // Parameters: callback(player: string) => void
}
```

#### onWinnerPicked(callback)
```javascript
function onWinnerPicked(callback) {
    // Listen for winner selection events
    // Parameters: callback(winner: string) => void
}
```

#### onRandomWinnerRequested(callback)
```javascript
function onRandomWinnerRequested(callback) {
    // Listen for random winner request events
    // Parameters: callback(requestId: string) => void
}
```

## 🔧 Error Handling

### Smart Contract Errors

#### Custom Errors
```solidity
error NotEnoughETH();
error LotteryNotOpen();
error NoPlayers();
error TransferFailed();
```

#### Error Messages
- "Not enough ETH to enter lottery"
- "Lottery is not open"
- "No players in lottery"
- "Transfer failed"

### Frontend Error Handling

#### Error Types
```javascript
const ErrorTypes = {
    WALLET_NOT_CONNECTED: 'WALLET_NOT_CONNECTED',
    INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
    TRANSACTION_FAILED: 'TRANSACTION_FAILED',
    CONTRACT_ERROR: 'CONTRACT_ERROR',
    NETWORK_ERROR: 'NETWORK_ERROR'
};
```

#### Error Response Format
```javascript
{
    type: string,
    message: string,
    code?: number,
    details?: any
}
```

## 📊 Data Types

### Smart Contract Types

#### LotteryState Enum
```solidity
enum LotteryState {
    OPEN,        // 0
    CALCULATING  // 1
}
```

#### Events
```solidity
event LotteryEnter(address indexed player);
event RequestedLotteryWinner(uint256 indexed requestId);
event WinnerPicked(address indexed winner);
```

### Frontend Types

#### LotteryInfo Interface
```typescript
interface LotteryInfo {
    entranceFee: string;
    lotteryState: number;
    numberOfPlayers: number;
    recentWinner: string;
    lastTimeStamp: number;
}
```

#### Transaction Status
```typescript
interface TransactionStatus {
    pending: boolean;
    success?: boolean;
    error?: string;
    txHash?: string;
}
```

## 🔐 Security Considerations

### Input Validation
- All user inputs are validated on both frontend and smart contract
- Address validation for wallet connections
- Amount validation for lottery entries

### Access Control
- Owner-only functions for critical operations
- Proper role-based access control
- Secure wallet connection handling

### Error Handling
- Comprehensive error catching and reporting
- User-friendly error messages
- Graceful degradation on failures

## 📈 Performance Considerations

### Gas Optimization
- Efficient data structures
- Minimal storage operations
- Optimized function calls

### Frontend Performance
- Efficient state management
- Minimal re-renders
- Optimized API calls
- Caching strategies 