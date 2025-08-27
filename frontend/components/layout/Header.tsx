import React from 'react'
import { Button } from '@/components/ui/button'
import { WalletConnect } from '@/components/ui/WalletConnect'
import { cn } from '@/lib/utils'

interface HeaderProps {
  userType: 'player' | 'admin'
  className?: string
}

export function Header({ userType, className }: HeaderProps) {
  return (
    <header className={cn(
      "border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      "sticky top-0 z-50 w-full",
      className
    )}>
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary" />
            <span className="font-bold text-xl">
              {userType === 'admin' ? 'EtherLuck Admin' : 'EtherLuck'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-sm font-medium transition-colors hover:text-primary">
              Home
            </a>
            <a href="/about" className="text-sm font-medium transition-colors hover:text-primary">
              About
            </a>
            <a href="/support" className="text-sm font-medium transition-colors hover:text-primary">
              Support
            </a>
          </nav>
          
          <WalletConnect />
        </div>
      </div>
    </header>
  )
}
