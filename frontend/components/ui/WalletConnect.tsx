import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Wallet, ChevronDown, Copy, LogOut } from 'lucide-react'

interface WalletConnectProps {
  className?: string
}

interface WalletInfo {
  address: string
  balance: string
  isConnected: boolean
}

export function WalletConnect({ className }: WalletConnectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [walletInfo, setWalletInfo] = useState<WalletInfo>({
    address: '',
    balance: '0',
    isConnected: false
  })

  const handleConnect = async (walletType: 'metamask' | 'walletconnect' | 'coinbase') => {
    try {
      // Simulate wallet connection
      const mockAddress = '0x1234...5678'
      const mockBalance = '2.5'
      
      setWalletInfo({
        address: mockAddress,
        balance: mockBalance,
        isConnected: true
      })
      
      setIsOpen(false)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  }

  const handleDisconnect = () => {
    setWalletInfo({
      address: '',
      balance: '0',
      isConnected: false
    })
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(walletInfo.address)
    // You could add a toast notification here
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (walletInfo.isConnected) {
    return (
      <div className={cn("flex items-center space-x-2", className)}>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
          Connected
        </Badge>
        
        <div className="flex items-center space-x-2 text-sm">
          <span className="text-muted-foreground">
            {walletInfo.balance} ETH
          </span>
          <span className="font-mono">
            {formatAddress(walletInfo.address)}
          </span>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="w-80">
            <DialogHeader>
              <DialogTitle>Wallet Connected</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Address:</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyAddress}
                    className="h-6 px-2"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-sm font-mono text-muted-foreground break-all">
                  {walletInfo.address}
                </p>
              </div>
              
              <div className="p-4 bg-muted rounded-lg">
                <span className="text-sm font-medium">Balance:</span>
                <p className="text-lg font-bold text-primary">
                  {walletInfo.balance} ETH
                </p>
              </div>

              <Button
                variant="outline"
                onClick={handleDisconnect}
                className="w-full"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Disconnect Wallet
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className={cn("flex items-center space-x-2", className)}>
          <Wallet className="h-4 w-4" />
          <span>Connect Wallet</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-96">
        <DialogHeader>
          <DialogTitle>Connect Your Wallet</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Choose your preferred wallet to continue
          </p>
        </DialogHeader>
        
        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full h-12 justify-start"
            onClick={() => handleConnect('metamask')}
          >
            <div className="w-8 h-8 mr-3">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.49 4.5c-.84-.51-1.89-.51-2.73 0L16.5 6.5l-2.26-2.26c-.84-.51-1.89-.51-2.73 0L8.5 6.5 5.24 3.24c-.84-.51-1.89-.51-2.73 0L.5 4.5v15c0 .83.67 1.5 1.5 1.5h21c.83 0 1.5-.67 1.5-1.5V4.5l-2.51-2z"/>
              </svg>
            </div>
            <div className="text-left">
              <div className="font-medium">MetaMask</div>
              <div className="text-xs text-muted-foreground">Connect using MetaMask</div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full h-12 justify-start"
            onClick={() => handleConnect('walletconnect')}
          >
            <div className="w-8 h-8 mr-3 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">WC</span>
            </div>
            <div className="text-left">
              <div className="font-medium">WalletConnect</div>
              <div className="text-xs text-muted-foreground">Connect using WalletConnect</div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full h-12 justify-start"
            onClick={() => handleConnect('coinbase')}
          >
            <div className="w-8 h-8 mr-3 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CB</span>
            </div>
            <div className="text-left">
              <div className="font-medium">Coinbase Wallet</div>
              <div className="text-xs text-muted-foreground">Connect using Coinbase Wallet</div>
            </div>
          </Button>
        </div>

        <div className="text-xs text-muted-foreground text-center pt-4">
          By connecting a wallet, you agree to our Terms of Service and Privacy Policy
        </div>
      </DialogContent>
    </Dialog>
  )
}








