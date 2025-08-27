'use client'

import React, { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { 
  BarChart3, 
  Users, 
  Coins, 
  Clock,
  TrendingUp,
  Activity,
  Settings,
  Play,
  Square,
  Plus
} from 'lucide-react'

interface AdminStats {
  totalRevenue: string
  totalPlayers: number
  totalDraws: number
  activeLottery: boolean
}

interface AdminActivity {
  id: string
  type: 'draw_started' | 'draw_ended' | 'withdrawal' | 'settings_changed'
  description: string
  timestamp: string
  amount?: string
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats>({
    totalRevenue: '0.00 ETH',
    totalPlayers: 0,
    totalDraws: 0,
    activeLottery: false
  })

  const [recentActivity] = useState<AdminActivity[]>([
    {
      id: '1',
      type: 'draw_started',
      description: 'Started new lottery draw #124',
      timestamp: '2 minutes ago'
    },
    {
      id: '2',
      type: 'draw_ended',
      description: 'Completed lottery draw #123',
      timestamp: '1 hour ago',
      amount: '15.6 ETH'
    },
    {
      id: '3',
      type: 'withdrawal',
      description: 'Admin withdrawal processed',
      timestamp: '3 hours ago',
      amount: '2.5 ETH'
    },
    {
      id: '4',
      type: 'settings_changed',
      description: 'Updated lottery settings',
      timestamp: '1 day ago'
    }
  ])

  const [showStartDraw, setShowStartDraw] = useState(false)
  const [showEndDraw, setShowEndDraw] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Simulate fetching admin stats
    const fetchStats = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setStats({
        totalRevenue: '156.8 ETH',
        totalPlayers: 1247,
        totalDraws: 123,
        activeLottery: true
      })
    }

    fetchStats()
  }, [])

  const handleStartDraw = async () => {
    setIsLoading(true)
    setShowStartDraw(false)
    
    try {
      // Simulate starting a new draw
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update stats
      setStats(prev => ({
        ...prev,
        totalDraws: prev.totalDraws + 1,
        activeLottery: true
      }))
      
      console.log('New draw started successfully')
    } catch (error) {
      console.error('Failed to start draw:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEndDraw = async () => {
    setIsLoading(true)
    setShowEndDraw(false)
    
    try {
      // Simulate ending the current draw
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update stats
      setStats(prev => ({
        ...prev,
        activeLottery: false
      }))
      
      console.log('Draw ended successfully')
    } catch (error) {
      console.error('Failed to end draw:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'draw_started':
        return <Play className="h-4 w-4 text-green-500" />
      case 'draw_ended':
        return <Square className="h-4 w-4 text-blue-500" />
      case 'withdrawal':
        return <Coins className="h-4 w-4 text-purple-500" />
      case 'settings_changed':
        return <Settings className="h-4 w-4 text-orange-500" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'draw_started':
        return 'text-green-600'
      case 'draw_ended':
        return 'text-blue-600'
      case 'withdrawal':
        return 'text-purple-600'
      case 'settings_changed':
        return 'text-orange-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="admin" />
      
      <div className="flex">
        <Sidebar userType="admin" />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 mt-1">
                  Manage lottery operations and monitor platform performance
                </p>
              </div>
              
              <Badge variant="outline" className="text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                Admin Access
              </Badge>
            </div>

            {/* Admin Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Total Revenue',
                  value: stats.totalRevenue,
                  icon: Coins,
                  description: 'Platform earnings',
                  color: 'text-green-600',
                  bgColor: 'bg-green-50'
                },
                {
                  title: 'Total Players',
                  value: stats.totalPlayers.toString(),
                  icon: Users,
                  description: 'Registered users',
                  color: 'text-blue-600',
                  bgColor: 'bg-blue-50'
                },
                {
                  title: 'Total Draws',
                  value: stats.totalDraws.toString(),
                  icon: BarChart3,
                  description: 'Completed rounds',
                  color: 'text-purple-600',
                  bgColor: 'bg-purple-50'
                },
                {
                  title: 'Active Lottery',
                  value: stats.activeLottery ? 'Active' : 'Inactive',
                  icon: Clock,
                  description: 'Current status',
                  color: stats.activeLottery ? 'text-green-600' : 'text-red-600',
                  bgColor: stats.activeLottery ? 'bg-green-50' : 'bg-red-50'
                }
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.title} className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                        <Icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-2">
                  <TrendingUp className="h-6 w-6" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={() => setShowStartDraw(true)}
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-gray-100 flex-1"
                    disabled={stats.activeLottery || isLoading}
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Start New Draw
                  </Button>
                  
                  <Button 
                    onClick={() => setShowEndDraw(true)}
                    size="lg"
                    variant="secondary"
                    className="bg-white/20 text-white border-white/30 hover:bg-white/30 flex-1"
                    disabled={!stats.activeLottery || isLoading}
                  >
                    <Square className="mr-2 h-5 w-5" />
                    End Current Draw
                  </Button>
                </div>
                
                <div className="text-center">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    {stats.activeLottery ? 'Lottery Active' : 'No Active Lottery'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Recent Admin Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Recent Admin Activity</span>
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
                      
                      {activity.amount && (
                        <Badge variant="secondary" className={getActivityColor(activity.type)}>
                          {activity.amount}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 text-center">
                  <Button variant="outline" size="sm">
                    View All Activity
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="font-medium text-green-800">Smart Contract</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">Operational</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="font-medium text-green-800">Database</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">Connected</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="font-medium text-green-800">API Services</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">Online</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Start Draw Dialog */}
      <Dialog open={showStartDraw} onOpenChange={setShowStartDraw}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Start New Lottery Draw</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Confirm New Draw</h3>
              <p className="text-gray-600">
                This will start a new lottery round. Are you sure you want to proceed?
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                Starting a new draw will:
                <br />• Close the current round (if active)
                <br />• Reset the prize pool
                <br />• Begin accepting new ticket purchases
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStartDraw(false)}>
              Cancel
            </Button>
            <Button onClick={handleStartDraw} disabled={isLoading}>
              {isLoading ? 'Starting...' : 'Start Draw'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* End Draw Dialog */}
      <Dialog open={showEndDraw} onOpenChange={setShowEndDraw}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End Current Lottery Draw</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Square className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Confirm Draw End</h3>
              <p className="text-gray-600">
                This will end the current lottery round and select a winner. Are you sure?
              </p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                Ending the current draw will:
                <br />• Stop accepting new tickets
                <br />• Select a winner using blockchain randomness
                <br />• Distribute the prize pool
                <br />• This action cannot be undone
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEndDraw(false)}>
              Cancel
            </Button>
            <Button onClick={handleEndDraw} disabled={isLoading} variant="destructive">
              {isLoading ? 'Ending...' : 'End Draw'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}


