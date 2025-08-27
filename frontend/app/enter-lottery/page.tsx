'use client'

import React, { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { 
  Ticket, 
  Clock, 
  Users, 
  Coins, 
  ArrowLeft,
  Info,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

interface LotteryInfo {
  poolAmount: string
  timeRemaining: string
  totalPlayers: number
  ticketPrice: string
  maxTickets: number
}

export default function EnterLotteryPage() {
  const [lotteryInfo, setLotteryInfo] = useState<LotteryInfo>({
    poolAmount: '0.00 ETH',
    timeRemaining: '00:00:00',
    totalPlayers: 0,
    ticketPrice: '0.01 ETH',
    maxTickets: 10
  })

  const [formData, setFormData] = useState({
    ticketCount: 1
  })

  const [isLoading, setIsLoading] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [purchaseSuccess, setPurchaseSuccess] = useState(false)

  useEffect(() => {
    // Simulate fetching lottery info
    const fetchLotteryInfo = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setLotteryInfo({
        poolAmount: '15.8 ETH',
        timeRemaining: '18:32:45',
        totalPlayers: 189,
        ticketPrice: '0.01 ETH',
        maxTickets: 10
      })
    }

    fetchLotteryInfo()

    // Update countdown timer
    const timer = setInterval(() => {
      setLotteryInfo(prev => {
        const [hours, minutes, seconds] = prev.timeRemaining.split(':').map(Number)
        let totalSeconds = hours * 3600 + minutes * 60 + seconds - 1
        
        if (totalSeconds <= 0) {
          return { ...prev, timeRemaining: '00:00:00' }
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

  const handleTicketCountChange = (value: number) => {
    const newCount = Math.max(1, Math.min(value, lotteryInfo.maxTickets))
    setFormData(prev => ({ ...prev, ticketCount: newCount }))
  }

  const calculateTotalCost = () => {
    const ticketPrice = parseFloat(lotteryInfo.ticketPrice.split(' ')[0])
    return (ticketPrice * formData.ticketCount).toFixed(2)
  }

  const handlePurchase = () => {
    setShowConfirmation(true)
  }

  const confirmPurchase = async () => {
    setIsLoading(true)
    setShowConfirmation(false)
    
    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setPurchaseSuccess(true)
      
      // Redirect to dashboard after success
      setTimeout(() => {
        window.location.href = '/dashboard'
      }, 3000)
    } catch (error) {
      console.error('Purchase failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="player" />
      
      <main className="max-w-4xl mx-auto p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link 
            href="/dashboard" 
            className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">Enter Lottery</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lottery Info Card */}
          <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center space-x-2">
                <Ticket className="h-6 w-6" />
                <span>Current Lottery Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                  <span className="text-blue-100">Pool Amount</span>
                  <span className="text-2xl font-bold">{lotteryInfo.poolAmount}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                  <span className="text-blue-100">Time Remaining</span>
                  <span className="text-xl font-mono">{lotteryInfo.timeRemaining}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                  <span className="text-blue-100">Total Players</span>
                  <span className="text-xl font-bold">{lotteryInfo.totalPlayers}</span>
                </div>
              </div>
              
              <div className="text-center">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  Active Lottery
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Purchase Form */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-xl">Buy Lottery Tickets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="ticketCount">Number of Tickets</Label>
                  <div className="flex items-center space-x-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTicketCountChange(formData.ticketCount - 1)}
                      disabled={formData.ticketCount <= 1}
                    >
                      -
                    </Button>
                    
                    <Input
                      id="ticketCount"
                      type="number"
                      min="1"
                      max={lotteryInfo.maxTickets}
                      value={formData.ticketCount}
                      onChange={(e) => handleTicketCountChange(parseInt(e.target.value) || 1)}
                      className="text-center w-20"
                    />
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTicketCountChange(formData.ticketCount + 1)}
                      disabled={formData.ticketCount >= lotteryInfo.maxTickets}
                    >
                      +
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Maximum {lotteryInfo.maxTickets} tickets per purchase
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Ticket Price:</span>
                    <span>{lotteryInfo.ticketPrice}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Quantity:</span>
                    <span>{formData.ticketCount}</span>
                  </div>
                  
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span>Total Cost:</span>
                      <span className="text-lg text-primary">{calculateTotalCost()} ETH</span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handlePurchase}
                  className="w-full h-12"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <>
                      <Ticket className="mr-2 h-4 w-4" />
                      Buy Tickets
                    </>
                  )}
                </Button>
              </div>

              {/* Info Section */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Important Information</p>
                    <ul className="space-y-1 text-xs">
                      <li>• Tickets are non-refundable</li>
                      <li>• Draw happens automatically when time expires</li>
                      <li>• Winners are selected using blockchain randomness</li>
                      <li>• Prizes are paid out immediately after draw</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Winners Preview */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Winners</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { address: '0x1234...5678', prize: '2.5 ETH', round: '#122' },
                { address: '0x8765...4321', prize: '1.8 ETH', round: '#121' },
                { address: '0x9876...5432', prize: '3.2 ETH', round: '#120' }
              ].map((winner, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Round {winner.round}</p>
                  <p className="font-mono text-sm bg-gray-100 px-2 py-1 rounded mb-2">
                    {formatAddress(winner.address)}
                  </p>
                  <p className="text-lg font-bold text-green-600">{winner.prize}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Purchase</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ticket className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Purchase {formData.ticketCount} Ticket{formData.ticketCount > 1 ? 's' : ''}</h3>
              <p className="text-gray-600">
                Total cost: <span className="font-bold text-primary">{calculateTotalCost()} ETH</span>
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                This transaction will be processed on the Ethereum blockchain. 
                Please ensure you have sufficient ETH in your wallet.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmation(false)}>
              Cancel
            </Button>
            <Button onClick={confirmPurchase}>
              Confirm Purchase
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={purchaseSuccess} onOpenChange={setPurchaseSuccess}>
        <DialogContent>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold">Purchase Successful!</h3>
            <p className="text-gray-600">
              You have successfully purchased {formData.ticketCount} ticket{formData.ticketCount > 1 ? 's' : ''} for {calculateTotalCost()} ETH.
            </p>
            <p className="text-sm text-gray-500">
              Redirecting to dashboard...
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
