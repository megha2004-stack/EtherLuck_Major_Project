import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { Ticket, Coins, Clock, Users, Check } from 'lucide-react'

interface LotteryInfo {
  poolAmount: string
  timeRemaining: string
  totalPlayers: number
  ticketPrice: string
}

interface LotteryFormProps {
  lotteryInfo: LotteryInfo
  onPurchase: (ticketCount: number) => void
  className?: string
}

export function LotteryForm({ lotteryInfo, onPurchase, className }: LotteryFormProps) {
  const [ticketCount, setTicketCount] = useState(1)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const totalCost = (parseFloat(lotteryInfo.ticketPrice) * ticketCount).toFixed(4)
  const maxTickets = 10

  const handlePurchase = async () => {
    setIsLoading(true)
    try {
      await onPurchase(ticketCount)
      setShowConfirmation(false)
    } catch (error) {
      console.error('Purchase failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Lottery Info Card */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Current Lottery Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Coins className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm text-blue-100">Pool Amount</p>
              <p className="text-3xl font-bold">{lotteryInfo.poolAmount}</p>
            </div>
            <div className="text-center">
              <Clock className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm text-blue-100">Time Remaining</p>
              <p className="text-3xl font-bold">{lotteryInfo.timeRemaining}</p>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm text-blue-100">Total Players</p>
              <p className="text-3xl font-bold">{lotteryInfo.totalPlayers}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Purchase Form */}
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Ticket className="h-5 w-5 mr-2" />
            Buy Lottery Tickets
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ticketCount">Number of Tickets</Label>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                disabled={ticketCount <= 1}
              >
                -
              </Button>
              <Input
                id="ticketCount"
                type="number"
                min="1"
                max={maxTickets}
                value={ticketCount}
                onChange={(e) => setTicketCount(Math.min(maxTickets, Math.max(1, parseInt(e.target.value) || 1)))}
                className="text-center"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTicketCount(Math.min(maxTickets, ticketCount + 1))}
                disabled={ticketCount >= maxTickets}
              >
                +
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Maximum {maxTickets} tickets per purchase
            </p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Ticket Price:</span>
              <span>{lotteryInfo.ticketPrice} ETH</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Total Cost:</span>
              <span className="text-lg font-bold text-primary">{totalCost} ETH</span>
            </div>
          </div>

          <Button 
            onClick={() => setShowConfirmation(true)}
            className="w-full"
            size="lg"
          >
            <Ticket className="h-4 w-4 mr-2" />
            Buy {ticketCount} Ticket{ticketCount > 1 ? 's' : ''}
          </Button>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Purchase</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span>Number of Tickets:</span>
                <Badge variant="outline">{ticketCount}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span>Total Cost:</span>
                <span className="font-bold text-primary">{totalCost} ETH</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              This transaction will be processed on the Ethereum blockchain. 
              Please ensure you have sufficient ETH in your wallet.
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmation(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handlePurchase}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Confirm Purchase
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}








