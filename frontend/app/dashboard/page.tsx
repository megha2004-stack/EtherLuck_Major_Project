'use client'

import React, { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { LotteryDashboard } from '@/components/content/LotteryDashboard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  Clock, 
  Users, 
  Activity,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Gift
} from 'lucide-react'

interface LotteryStats {
  currentPool: string
  totalPlayers: number
  userTickets: number
  timeRemaining: string
  isActive: boolean
}

interface RecentActivity {
  id: string
  type: 'ticket_purchase' | 'draw_completed' | 'prize_claimed' | 'ticket_won' | 'ticket_lost' | 'bonus_received'
  description: string
  timestamp: string
  amount?: string
}

export default function DashboardPage() {
  const [stats, setStats] = useState<LotteryStats>({
    currentPool: '0.00 ETH',
    totalPlayers: 0,
    userTickets: 0,
    timeRemaining: '00:00:00',
    isActive: false
  })

  const [showAllActivity, setShowAllActivity] = useState(false)

  const [allActivities] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'ticket_purchase',
      description: 'Purchased 2 lottery tickets',
      timestamp: '2 minutes ago',
      amount: '0.02 ETH'
    },
    {
      id: '2',
      type: 'draw_completed',
      description: 'Lottery draw #123 completed',
      timestamp: '1 hour ago',
      amount: '5.2 ETH'
    },
    {
      id: '3',
      type: 'prize_claimed',
      description: 'Prize claimed by 0x1234...5678',
      timestamp: '3 hours ago',
      amount: '2.1 ETH'
    },
    {
      id: '4',
      type: 'ticket_won',
      description: 'Congratulations! You won 0.5 ETH',
      timestamp: '5 hours ago',
      amount: '0.5 ETH'
    },
    {
      id: '5',
      type: 'ticket_lost',
      description: 'Better luck next time! Draw #122',
      timestamp: '1 day ago',
      amount: '0.01 ETH'
    },
    {
      id: '6',
      type: 'bonus_received',
      description: 'Referral bonus received',
      timestamp: '2 days ago',
      amount: '0.1 ETH'
    }
  ])

  // Show only first 3 activities initially, or all if showAllActivity is true
  const recentActivity = showAllActivity ? allActivities : allActivities.slice(0, 3)

  useEffect(() => {
    // Simulate fetching lottery stats
    const fetchStats = async () => {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setStats({
        currentPool: '12.5 ETH',
        totalPlayers: 156,
        userTickets: 3,
        timeRemaining: '23:45:12',
        isActive: true
      })
    }

    fetchStats()

    // Update countdown timer
    const timer = setInterval(() => {
      setStats(prev => {
        if (!prev.isActive) return prev
        
        // Simple countdown logic (in real app, this would be more sophisticated)
        const [hours, minutes, seconds] = prev.timeRemaining.split(':').map(Number)
        let totalSeconds = hours * 3600 + minutes * 60 + seconds - 1
        
        if (totalSeconds <= 0) {
          return { ...prev, timeRemaining: '00:00:00', isActive: false }
        }
        
        const newHours = Math.floor(totalSeconds / 3600)
        const newMinutes = Math.floor((totalSeconds % 3600) / 60)
        const newSeconds = totalSeconds % 60
        
        return {
          ...prev,
          timeRemaining: `${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}:${newSeconds.toString().padStart(2, '0')}`
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleEnterLottery = () => {
    // This would typically redirect to the enter lottery page
    console.log('Enter lottery clicked')
    window.location.href = '/enter-lottery'
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'ticket_purchase':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'draw_completed':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'prize_claimed':
        return <Users className="h-4 w-4 text-purple-500" />
      case 'ticket_won':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'ticket_lost':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case 'bonus_received':
        return <Gift className="h-4 w-4 text-yellow-500" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'ticket_purchase':
        return 'text-green-600'
      case 'draw_completed':
        return 'text-blue-600'
      case 'prize_claimed':
        return 'text-purple-600'
      case 'ticket_won':
        return 'text-green-600'
      case 'ticket_lost':
        return 'text-red-600'
      case 'bonus_received':
        return 'text-yellow-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="player" />
      
      <div className="flex">
        <Sidebar userType="player" />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">
                  Welcome back! Here's what's happening with your lottery.
                </p>
              </div>
              
              <Badge variant="outline" className="text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                Connected
              </Badge>
            </div>

            {/* Lottery Dashboard Component */}
            <LotteryDashboard 
              stats={stats}
              onEnterLottery={handleEnterLottery}
            />

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div 
                      key={activity.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        {getActivityIcon(activity.type)}
                        <div>
                          <p className="font-medium text-gray-900">
                            {activity.description}
                          </p>
                          <p className="text-sm text-gray-500">
                            {activity.timestamp}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {activity.amount && (
                          <Badge variant="secondary" className={getActivityColor(activity.type)}>
                            {activity.amount}
                          </Badge>
                        )}
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 text-center">
                  <button 
                    onClick={() => setShowAllActivity(!showAllActivity)}
                    className="text-sm text-primary hover:underline flex items-center justify-center mx-auto space-x-1"
                  >
                    <span>{showAllActivity ? 'Show less' : 'View all activity'}</span>
                    <ArrowRight className={`h-4 w-4 transition-transform ${showAllActivity ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Enter Lottery</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Buy tickets for the current lottery round
                  </p>
                  <button 
                    onClick={handleEnterLottery}
                    className="text-sm text-primary hover:underline"
                  >
                    Get Started →
                  </button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">My Tickets</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    View and manage your lottery tickets
                  </p>
                  <button 
                    onClick={() => window.location.href = '/my-tickets'}
                    className="text-sm text-primary hover:underline"
                  >
                    View Tickets →
                  </button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">History</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Check past lottery results and winners
                  </p>
                  <button 
                    onClick={() => window.location.href = '/history'}
                    className="text-sm text-primary hover:underline"
                  >
                    View History →
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}


