import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Search, Calendar, Trophy, Users, Coins } from 'lucide-react'

interface LotteryResult {
  id: string
  roundNumber: number
  date: string
  winner: string
  prizeAmount: string
  totalPlayers: number
  poolAmount: string
}

interface LotteryHistoryProps {
  results: LotteryResult[]
  className?: string
}

export function LotteryHistory({ results, className }: LotteryHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredResults, setFilteredResults] = useState(results)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (term.trim() === '') {
      setFilteredResults(results)
    } else {
      const filtered = results.filter(result => 
        result.roundNumber.toString().includes(term) ||
        result.winner.toLowerCase().includes(term.toLowerCase()) ||
        result.date.includes(term)
      )
      setFilteredResults(filtered)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by round number, winner address, or date..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Filter by Date
        </Button>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Lottery History ({filteredResults.length} results)
        </h3>
        <Badge variant="outline">
          Total Rounds: {results.length}
        </Badge>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Trophy className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium text-muted-foreground">
                No lottery results found
              </p>
              <p className="text-sm text-muted-foreground">
                {searchTerm ? 'Try adjusting your search terms' : 'Check back later for new results'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredResults.map((result) => (
            <Card key={result.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">#{result.roundNumber}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">Round {result.roundNumber}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(result.date)}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Completed
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Trophy className="h-4 w-4 text-yellow-600" />
                    <div>
                      <p className="text-sm font-medium">Winner</p>
                      <p className="text-sm text-muted-foreground font-mono">
                        {formatAddress(result.winner)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Coins className="h-4 w-4 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">Prize Amount</p>
                      <p className="text-sm text-muted-foreground font-bold">
                        {result.prizeAmount} ETH
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium">Total Players</p>
                      <p className="text-sm text-muted-foreground">
                        {result.totalPlayers}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Pool Amount:</span>
                    <span className="font-medium">{result.poolAmount} ETH</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Pagination */}
      {filteredResults.length > 10 && (
        <div className="flex items-center justify-center space-x-2">
          <Button variant="outline" size="sm">
            Previous
          </Button>
          <div className="flex items-center space-x-1">
            <Button variant="outline" size="sm">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <span className="px-2 text-muted-foreground">...</span>
          </div>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      )}
    </div>
  )
}








