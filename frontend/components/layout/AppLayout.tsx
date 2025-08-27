import React from 'react'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { cn } from '@/lib/utils'

interface AppLayoutProps {
  children: React.ReactNode
  pageTitle?: string
  pageDescription?: string
  userType?: 'player' | 'admin'
  className?: string
}

export function AppLayout({ 
  children, 
  pageTitle, 
  pageDescription, 
  userType = 'player',
  className 
}: AppLayoutProps) {
  return (
    <div className={cn("min-h-screen bg-background", className)}>
      <Header userType={userType} />
      <div className="flex">
        <Sidebar userType={userType} />
        <main className="flex-1 p-6">
          {pageTitle && (
            <div className="mb-6">
              <h1 className="text-3xl font-bold tracking-tight">{pageTitle}</h1>
              {pageDescription && (
                <p className="text-muted-foreground mt-2">{pageDescription}</p>
              )}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  )
}




