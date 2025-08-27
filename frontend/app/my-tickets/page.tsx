'use client'

import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Ticket, 
  Clock, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Filter,
  Search
} from 'lucide-react'
import Link from 'next/link'

interface TicketData {
  id: string
  roundNumber: number
  purchaseDate: string
  status: 'active' | 'expired' | 'won' | 'lost'
  prize?: string
  ticketNumber: string
  drawDate: string
}

export default function MyTicketsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'expired'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const [tickets] = useState<TicketData[]>([
    {
      id: '1',
      roundNumber: 123,
      purchaseDate: '2024-01-15 14:30:00',
      status: 'active',
      ticketNumber: 'TKT-001',
      drawDate: '2024-01-20 18:00:00'
    },
    {
      id: '2',
      roundNumber: 122,
      purchaseDate: '2024-01-10 09:15:00',
      status: 'won',
      prize: '2.5 ETH',
      ticketNumber: 'TKT-002',
      drawDate: '2024-01-15 18:00:00'
    },
    {
      id: '3',
      roundNumber: 121,
      purchaseDate: '2024-01-05 16:45:00',
      status: 'lost',
      ticketNumber: 'TKT-003',
      drawDate: '2024-01-10 18:00:00'
    },
    {
      id: '4',
      roundNumber: 120,
      purchaseDate: '2024-01-01 11:20:00',
      status: 'expired',
      ticketNumber: 'TKT-004',
      drawDate: '2024-01-05 18:00:00'
    },
    {
      id: '5',
      roundNumber: 119,
      purchaseDate: '2023-12-28 13:10:00',
      status: 'won',
      prize: '1.8 ETH',
      ticketNumber: 'TKT-005',
      drawDate: '2024-01-01 18:00:00'
    },
    {
      id: '6',
      roundNumber: 118,
      purchaseDate: '2023-12-25 10:30:00',
      status: 'expired',
      ticketNumber: 'TKT-006',
      drawDate: '2023-12-28 18:00:00'
    }
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Active</Badge>
      case 'expired':
        return <Badge variant="secondary">Expired</Badge>
      case 'won':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Won</Badge>
      case 'lost':
        return <Badge variant="destructive">Lost</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Clock className="h-5 w-5 text-blue-600" />
      case 'expired':
        return <XCircle className="h-5 w-5 text-gray-600" />
      case 'won':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'lost':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Ticket className="h-5 w-5 text-gray-600" />
    }
  }

  const filteredTickets = tickets.filter(ticket => {
    const matchesFilter = activeFilter === 'all' || ticket.status === activeFilter
    const matchesSearch = searchQuery === '' || 
      ticket.ticketNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.roundNumber.toString().includes(searchQuery)
    
    return matchesFilter && matchesSearch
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
              <span className="text-gray-900 font-medium">My Tickets</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Tickets</h1>
              <p className="text-gray-600 mt-1">
                View and manage your lottery tickets
              </p>
            </div>

            {/* Filter Bar */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  {/* Filter Tabs */}
                  <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    {[
                      { key: 'all', label: 'All Tickets', count: tickets.length },
                      { key: 'active', label: 'Active', count: tickets.filter(t => t.status === 'active').length },
                      { key: 'expired', label: 'Expired', count: tickets.filter(t => t.status === 'expired').length }
                    ].map((filter) => (
                      <button
                        key={filter.key}
                        onClick={() => setActiveFilter(filter.key as any)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                          activeFilter === filter.key
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        {filter.label} ({filter.count})
                      </button>
                    ))}
                  </div>

                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search tickets..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tickets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTickets.map((ticket) => (
                <Card key={ticket.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(ticket.status)}
                        <div>
                          <CardTitle className="text-lg">{ticket.ticketNumber}</CardTitle>
                          <p className="text-sm text-gray-500">Round #{ticket.roundNumber}</p>
                        </div>
                      </div>
                      {getStatusBadge(ticket.status)}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Purchase Date:</span>
                        <span className="font-medium">{formatDate(ticket.purchaseDate)}</span>
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Draw Date:</span>
                        <span className="font-medium">{formatDate(ticket.drawDate)}</span>
                      </div>
                      
                      {ticket.prize && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Prize Won:</span>
                          <span className="font-bold text-green-600">{ticket.prize}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-3 border-t">
                      {ticket.status === 'won' && (
                        <Button className="w-full" size="sm">
                          Claim Prize
                        </Button>
                      )}
                      
                      {ticket.status === 'active' && (
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            Share
                          </Button>
                        </div>
                      )}
                      
                      {ticket.status === 'expired' && (
                        <Button variant="outline" size="sm" className="w-full">
                          View Results
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {filteredTickets.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <Ticket className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {searchQuery ? 'No tickets found' : 'No tickets yet'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {searchQuery 
                      ? 'Try adjusting your search or filter criteria.'
                      : 'Start playing by purchasing your first lottery ticket!'
                    }
                  </p>
                  {!searchQuery && (
                    <Button onClick={() => window.location.href = '/enter-lottery'}>
                      Enter Lottery
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Summary Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Ticket Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">
                      {tickets.filter(t => t.status === 'active').length}
                    </p>
                    <p className="text-sm text-blue-600">Active Tickets</p>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">
                      {tickets.filter(t => t.status === 'won').length}
                    </p>
                    <p className="text-sm text-green-600">Winning Tickets</p>
                  </div>
                  
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-600">
                      {tickets.filter(t => t.status === 'expired').length}
                    </p>
                    <p className="text-sm text-gray-600">Expired Tickets</p>
                  </div>
                  
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">
                      {tickets.length}
                    </p>
                    <p className="text-sm text-purple-600">Total Tickets</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}






