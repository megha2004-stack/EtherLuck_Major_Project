'use client'

import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  History, 
  Trophy, 
  Users, 
  Calendar,
  ArrowLeft,
  Search,
  Filter,
  ExternalLink
} from 'lucide-react'
import Link from 'next/link'

interface LotteryHistory {
  id: string
  roundNumber: number
  date: string
  winnerAddress: string
  prizeAmount: string
  totalPlayers: number
  totalPool: string
  status: 'completed' | 'cancelled'
  transactionHash: string
}

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'round' | 'prize'>('date')

  const [historyData] = useState<LotteryHistory[]>([
    {
      id: '1',
      roundNumber: 123,
      date: '2024-01-15 18:00:00',
      winnerAddress: '0x1234...5678',
      prizeAmount: '2.5 ETH',
      totalPlayers: 156,
      totalPool: '15.6 ETH',
      status: 'completed',
      transactionHash: '0xabcd...efgh'
    },
    {
      id: '2',
      roundNumber: 122,
      date: '2024-01-10 18:00:00',
      winnerAddress: '0x8765...4321',
      prizeAmount: '1.8 ETH',
      totalPlayers: 142,
      totalPool: '14.2 ETH',
      status: 'completed',
      transactionHash: '0xijkl...mnop'
    },
    {
      id: '3',
      roundNumber: 121,
      date: '2024-01-05 18:00:00',
      winnerAddress: '0x9876...5432',
      prizeAmount: '3.2 ETH',
      totalPlayers: 189,
      totalPool: '18.9 ETH',
      status: 'completed',
      transactionHash: '0xqrst...uvwx'
    },
    {
      id: '4',
      roundNumber: 120,
      date: '2024-01-01 18:00:00',
      winnerAddress: '0x5432...1098',
      prizeAmount: '2.1 ETH',
      totalPlayers: 167,
      totalPool: '16.7 ETH',
      status: 'completed',
      transactionHash: '0xyzaa...bbcc'
    },
    {
      id: '5',
      roundNumber: 119,
      date: '2023-12-28 18:00:00',
      winnerAddress: '0x6789...0123',
      prizeAmount: '1.5 ETH',
      totalPlayers: 134,
      totalPool: '13.4 ETH',
      status: 'completed',
      transactionHash: '0xdddd...eeee'
    },
    {
      id: '6',
      roundNumber: 118,
      date: '2023-12-25 18:00:00',
      winnerAddress: '0x1111...2222',
      prizeAmount: '2.8 ETH',
      totalPlayers: 178,
      totalPool: '17.8 ETH',
      status: 'completed',
      transactionHash: '0xffff...gggg'
    }
  ])

  const filteredHistory = historyData
    .filter(item => {
      const matchesSearch = searchQuery === '' || 
        item.roundNumber.toString().includes(searchQuery) ||
        item.winnerAddress.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesDate = dateFilter === '' || 
        item.date.startsWith(dateFilter)
      
      return matchesSearch && matchesDate
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case 'round':
          return b.roundNumber - a.roundNumber
        case 'prize':
          return parseFloat(b.prizeAmount) - parseFloat(a.prizeAmount)
        default:
          return 0
      }
    })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const getStatusBadge = (status: string) => {
    return status === 'completed' 
      ? <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>
      : <Badge variant="destructive">Cancelled</Badge>
  }

  const viewOnEtherscan = (txHash: string) => {
    // This would typically open Etherscan in a new tab
    window.open(`https://etherscan.io/tx/${txHash}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="player" />
      
      <div className="flex">
        <Sidebar userType="player" />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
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
              <span className="text-gray-900 font-medium">History</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">Lottery History</h1>
              <p className="text-gray-600 mt-1">
                Past lottery results and winners
              </p>
            </div>

            {/* Search & Filter Bar */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                  {/* Search */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search by round number..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Date Filter */}
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="w-40"
                    />
                  </div>

                  {/* Sort */}
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-gray-400" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="date">Sort by Date</option>
                      <option value="round">Sort by Round</option>
                      <option value="prize">Sort by Prize</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* History List */}
            <div className="space-y-4">
              {filteredHistory.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                      {/* Left Section */}
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-purple-600" />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-lg font-semibold">
                              Round #{item.roundNumber}
                            </h3>
                            {getStatusBadge(item.status)}
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Date:</span>
                              <p className="font-medium">{formatDate(item.date)}</p>
                            </div>
                            
                            <div>
                              <span className="text-gray-600">Winner:</span>
                              <p className="font-mono font-medium">{formatAddress(item.winnerAddress)}</p>
                            </div>
                            
                            <div>
                              <span className="text-gray-600">Prize:</span>
                              <p className="font-bold text-green-600">{item.prizeAmount}</p>
                            </div>
                            
                            <div>
                              <span className="text-gray-600">Players:</span>
                              <p className="font-medium">{item.totalPlayers}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section */}
                      <div className="flex flex-col items-end space-y-3">
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Total Pool</p>
                          <p className="text-lg font-bold text-blue-600">{item.totalPool}</p>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => viewOnEtherscan(item.transactionHash)}
                          >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View on Etherscan
                          </Button>
                          
                          <Button variant="outline" size="sm">
                            <History className="h-4 w-4 mr-2" />
                            Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {filteredHistory.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <History className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {searchQuery || dateFilter ? 'No results found' : 'No history yet'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {searchQuery || dateFilter 
                      ? 'Try adjusting your search or filter criteria.'
                      : 'Lottery history will appear here after the first draw.'
                    }
                  </p>
                  {!searchQuery && !dateFilter && (
                    <Button onClick={() => window.location.href = '/enter-lottery'}>
                      Enter Lottery
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Statistics Summary */}
            <Card>
              <CardHeader>
                <CardTitle>History Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">
                      {historyData.length}
                    </p>
                    <p className="text-sm text-blue-600">Total Rounds</p>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">
                      {historyData.reduce((sum, item) => sum + parseFloat(item.prizeAmount), 0).toFixed(1)} ETH
                    </p>
                    <p className="text-sm text-green-600">Total Prizes</p>
                  </div>
                  
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">
                      {Math.round(historyData.reduce((sum, item) => sum + item.totalPlayers, 0) / historyData.length)}
                    </p>
                    <p className="text-sm text-purple-600">Avg Players</p>
                  </div>
                  
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <p className="text-2xl font-bold text-orange-600">
                      {historyData.reduce((sum, item) => sum + parseFloat(item.totalPool), 0).toFixed(1)} ETH
                    </p>
                    <p className="text-sm text-orange-600">Total Pool</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pagination */}
            {filteredHistory.length > 0 && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      Showing {filteredHistory.length} of {historyData.length} results
                    </p>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button variant="outline" size="sm" disabled>
                        Next
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}


