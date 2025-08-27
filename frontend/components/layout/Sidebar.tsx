import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  Home, 
  Ticket, 
  History, 
  Settings, 
  BarChart3, 
  Users,
  Wallet
} from 'lucide-react'

interface SidebarProps {
  userType: 'player' | 'admin'
  className?: string
}

const playerNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/enter-lottery', label: 'Enter Lottery', icon: Ticket },
  { href: '/my-tickets', label: 'My Tickets', icon: Ticket },
  { href: '/history', label: 'History', icon: History },
  { href: '/settings', label: 'Settings', icon: Settings },
]

const adminNavItems = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/draws', label: 'Draw Management', icon: BarChart3 },
  { href: '/admin/users', label: 'User Management', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export function Sidebar({ userType, className }: SidebarProps) {
  const pathname = usePathname()
  const navItems = userType === 'admin' ? adminNavItems : playerNavItems

  return (
    <aside className={cn(
      "w-64 min-h-screen border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      "hidden lg:block",
      className
    )}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            {userType === 'admin' ? 'Admin Panel' : 'Player Portal'}
          </h2>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  )}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </aside>
  )
}
