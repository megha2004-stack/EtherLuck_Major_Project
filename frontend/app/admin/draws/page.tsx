'use client'

import React, { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { 
  BarChart3, 
  Clock, 
  Users, 
  Coins,
  ArrowLeft,
  Play,
  Square,
  Settings,
  AlertTriangle
} from 'lucide-react'
import Link from 'next/link'

interface DrawStatus {
  isActive: boolean
  poolAmount: string
  playerCount: number
  timeRemaining: string
  roundNumber: number
  startTime: string
  endTime: string
}

interface DrawSettings {
  duration: number // in hours
  entryFee: string
  maxTickets: number
  minPlayers: number
}

export default function DrawManagementPage() {
  const [drawStatus, setDrawStatus] = useState<DrawStatus>({
    isActive: false,
    poolAmount: '0.00 ETH',
    playerCount: 0,
    timeRemaining: '00:00:00',
    roundNumber: 123,
    startTime: '',
    endTime: ''
  })

  const [drawSettings, setDrawSettings] = useState<DrawSettings>({
    duration: 24,
    entryFee: '0.01',
    maxTickets: 10,
    minPlayers: 5
  })

  const [showStartDraw, setShowStartDraw] = useState(false)
  const [showEndDraw, setShowEndDraw] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Simulate fetching draw status
    const fetchDrawStatus = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setDrawStatus({
        isActive: true,
        poolAmount: '18.5 ETH',
        playerCount: 189,
        timeRemaining: '15:32:45',
        roundNumber: 124,
        startTime: '2024-01-15 10:00:00',
        endTime: '2024-01-16 10:00:00'
      })
    }

    fetchDrawStatus()

    // Update countdown timer
    const timer = setInterval(() => {
      setDrawStatus(prev => {
        if (!prev.isActive) return prev
        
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

  const handleStartDraw = async () => {
    setIsLoading(true)
    setShowStartDraw(false)
    
    try {
      // Simulate starting a new draw
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update draw status
      const now = new Date()
      const endTime = new Date(now.getTime() + drawSettings.duration * 60 * 60 * 1000)
      
      setDrawStatus(prev => ({
        ...prev,
        isActive: true,
        roundNumber: prev.roundNumber + 1,
        poolAmount: '0.00 ETH',
        playerCount: 0,
        timeRemaining: `${drawSettings.duration.toString().padStart(2, '0')}:00:00`,
        startTime: now.toISOString(),
        endTime: endTime.toISOString()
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
      
      // Update draw status
      setDrawStatus(prev => ({
        ...prev,
        isActive: false,
        timeRemaining: '00:00:00'
      }))
      
      console.log('Draw ended successfully')
    } catch (error) {
      console.error('Failed to end draw:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not set'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const calculatePoolPercentage = () => {
    if (!drawStatus.isActive) return 0
    const [hours] = drawStatus.timeRemaining.split(':').map(Number)
    const totalDuration = drawSettings.duration
    const elapsed = totalDuration - hours
    return Math.round((elapsed / totalDuration) * 100)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="admin" />
      
      <div className="flex">
        <Sidebar userType="admin" />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex items-center space-x-4 mb-8">
              <Link 
                href="/admin" 
                className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Admin Dashboard
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Draw Management</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">Draw Management</h1>
              <p className="text-gray-600 mt-1">
                Control lottery draws and monitor current status
              </p>
            </div>

            {/* Current Draw Status */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6" />
                  <span>Current Draw Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                    <span className="text-blue-100">Status</span>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {drawStatus.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                    <span className="text-blue-100">Round #{drawStatus.roundNumber}</span>
                    <span className="text-xl font-bold">{drawStatus.poolAmount}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                    <span className="text-blue-100">Players</span>
                    <span className="text-xl font-bold">{drawStatus.playerCount}</span>
                  </div>
                </div>

                {drawStatus.isActive && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-blue-100 mb-2">Time Remaining</p>
                      <p className="text-4xl font-mono font-bold">{drawStatus.timeRemaining}</p>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div 
                        className="bg-white h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${calculatePoolPercentage()}%` }}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-blue-100">Start Time:</span>
                        <p className="font-medium">{formatDate(drawStatus.startTime)}</p>
                      </div>
                      <div>
                        <span className="text-blue-100">End Time:</span>
                        <p className="font-medium">{formatDate(drawStatus.endTime)}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Draw Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Draw Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Start Draw Form */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <Play className="h-5 w-5 text-green-600" />
                      <span>Start New Draw</span>
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="duration">Duration (hours)</Label>
                        <Input
                          id="duration"
                          type="number"
                          min="1"
                          max="168"
                          value={drawSettings.duration}
                          onChange={(e) => setDrawSettings(prev => ({ 
                            ...prev, 
                            duration: parseInt(e.target.value) || 24 
                          }))}
                          disabled={drawStatus.isActive}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="entryFee">Entry Fee (ETH)</Label>
                        <Input
                          id="entryFee"
                          type="number"
                          step="0.001"
                          min="0.001"
                          value={drawSettings.entryFee}
                          onChange={(e) => setDrawSettings(prev => ({ 
                            ...prev, 
                            entryFee: e.target.value 
                          }))}
                          disabled={drawStatus.isActive}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="maxTickets">Max Tickets per Player</Label>
                        <Input
                          id="maxTickets"
                          type="number"
                          min="1"
                          max="100"
                          value={drawSettings.maxTickets}
                          onChange={(e) => setDrawSettings(prev => ({ 
                            ...prev, 
                            maxTickets: parseInt(e.target.value) || 10 
                          }))}
                          disabled={drawStatus.isActive}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="minPlayers">Minimum Players</Label>
                        <Input
                          id="minPlayers"
                          type="number"
                          min="1"
                          value={drawSettings.minPlayers}
                          onChange={(e) => setDrawSettings(prev => ({ 
                            ...prev, 
                            minPlayers: parseInt(e.target.value) || 5 
                          }))}
                          disabled={drawStatus.isActive}
                        />
                      </div>
                    </div>
                    
                    <Button 
                      onClick={() => setShowStartDraw(true)}
                      className="w-full"
                      disabled={drawStatus.isActive || isLoading}
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Start New Draw
                    </Button>
                  </div>

                  {/* End Draw Section */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <Square className="h-5 w-5 text-red-600" />
                      <span>End Current Draw</span>
                    </h3>
                    
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-start space-x-2">
                        <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                        <div className="text-sm text-red-800">
                          <p className="font-medium mb-1">Warning</p>
                          <p>Ending a draw will:</p>
                          <ul className="list-disc list-inside mt-1 space-y-1">
                            <li>Stop accepting new tickets</li>
                            <li>Select a winner using blockchain randomness</li>
                            <li>Distribute the prize pool</li>
                            <li>This action cannot be undone</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      onClick={() => setShowEndDraw(true)}
                      variant="destructive"
                      className="w-full"
                      disabled={!drawStatus.isActive || isLoading}
                    >
                      <Square className="mr-2 h-4 w-4" />
                      End Current Draw
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Draw History */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Draws</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { round: 123, status: 'Completed', winner: '0x1234...5678', prize: '15.6 ETH', players: 156, date: '2024-01-15' },
                    { round: 122, status: 'Completed', winner: '0x8765...4321', prize: '14.2 ETH', players: 142, date: '2024-01-10' },
                    { round: 121, status: 'Completed', winner: '0x9876...5432', prize: '18.9 ETH', players: 189, date: '2024-01-05' }
                  ].map((draw) => (
                    <div key={draw.round} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <BarChart3 className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Round #{draw.round}</h4>
                          <p className="text-sm text-gray-600">{draw.date}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          {draw.status}
                        </Badge>
                        <p className="text-sm text-gray-600 mt-1">
                          Winner: {draw.winner}
                        </p>
                        <p className="font-semibold text-green-600">{draw.prize}</p>
                        <p className="text-xs text-gray-500">{draw.players} players</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Start Draw Confirmation Dialog */}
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
              <h3 className="text-lg font-semibold mb-2">Confirm New Draw Settings</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-medium">{drawSettings.duration} hours</span>
              </div>
              <div className="flex justify-between">
                <span>Entry Fee:</span>
                <span className="font-medium">{drawSettings.entryFee} ETH</span>
              </div>
              <div className="flex justify-between">
                <span>Max Tickets:</span>
                <span className="font-medium">{drawSettings.maxTickets} per player</span>
              </div>
              <div className="flex justify-between">
                <span>Min Players:</span>
                <span className="font-medium">{drawSettings.minPlayers}</span>
              </div>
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

      {/* End Draw Confirmation Dialog */}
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
                This will end Round #{drawStatus.roundNumber} and select a winner.
              </p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>Current Status:</strong>
                <br />• Pool Amount: {drawStatus.poolAmount}
                <br />• Players: {drawStatus.playerCount}
                <br />• Time Remaining: {drawStatus.timeRemaining}
              </p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>This action will:</strong>
                <br />• Stop accepting new tickets immediately
                <br />• Select a winner using blockchain randomness
                <br />• Distribute the prize pool
                <br />• <strong>This action cannot be undone</strong>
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


