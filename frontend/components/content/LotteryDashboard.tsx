import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { 
  Coins, 
  Users, 
  Ticket, 
  Clock, 
  TrendingUp,
  ArrowRight
} from 'lucide-react'

interface LotteryStats {
  currentPool: string
  totalPlayers: number
  userTickets: number
  timeRemaining: string
  isActive: boolean
}

interface LotteryDashboardProps {
  stats: LotteryStats
  onEnterLottery: () => void
  className?: string
}

export function LotteryDashboard({ stats, onEnterLottery, className }: LotteryDashboardProps) {
  const statCards = [
    {
      title: 'Current Pool',
      value: stats.currentPool,
      icon: Coins,
      description: 'Total prize pool',
      color: 'text-green-600'
    },
    {
      title: 'Total Players',
      value: stats.totalPlayers.toString(),
      icon: Users,
      description: 'Active participants',
      color: 'text-blue-600'
    },
    {
      title: 'Your Tickets',
      value: stats.userTickets.toString(),
      icon: Ticket,
      description: 'Tickets purchased',
      color: 'text-purple-600'
    },
    {
      title: 'Time Remaining',
      value: stats.timeRemaining,
      icon: Clock,
      description: 'Until next draw',
      color: 'text-orange-600'
    }
  ]

  return (
    <div className={cn("space-y-6", className)}>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className={cn("h-4 w-4", stat.color)} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Current Lottery Card */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Current Lottery</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              {stats.isActive ? 'Active' : 'Inactive'}
            </Badge>
            <TrendingUp className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-blue-100">Pool Amount</p>
              <p className="text-3xl font-bold">{stats.currentPool}</p>
            </div>
            <div>
              <p className="text-sm text-blue-100">Players</p>
              <p className="text-3xl font-bold">{stats.totalPlayers}</p>
            </div>
            <div>
              <p className="text-sm text-blue-100">Time Left</p>
              <p className="text-3xl font-bold">{stats.timeRemaining}</p>
            </div>
          </div>
          
          <Button 
            onClick={onEnterLottery}
            size="lg"
            className="w-full bg-white text-blue-600 hover:bg-gray-100"
          >
            Enter Lottery
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}








