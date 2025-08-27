'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Ticket, 
  Users, 
  Trophy, 
  Wallet,
  ArrowRight,
  Star,
  TrendingUp,
  Shield
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">EtherLuck</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The most trusted and transparent blockchain lottery platform. 
            Play fair, win big, and experience the future of gaming.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/enter-lottery">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Ticket className="mr-2 h-5 w-5" />
                Enter Lottery
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg">
                <TrendingUp className="mr-2 h-5 w-5" />
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <CardTitle className="text-lg mb-2">Secure & Transparent</CardTitle>
            <p className="text-gray-600">Blockchain-powered security with provably fair results</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Trophy className="h-6 w-6 text-green-600" />
            </div>
            <CardTitle className="text-lg mb-2">Big Prizes</CardTitle>
            <p className="text-gray-600">Win massive ETH prizes with every draw</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <CardTitle className="text-lg mb-2">Community Driven</CardTitle>
            <p className="text-gray-600">Join thousands of players worldwide</p>
          </Card>

          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Wallet className="h-6 w-6 text-orange-600" />
            </div>
            <CardTitle className="text-lg mb-2">Easy Wallet Connect</CardTitle>
            <p className="text-gray-600">Connect your wallet and start playing instantly</p>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
            <CardTitle className="text-2xl mb-4">Ready to Get Lucky?</CardTitle>
            <p className="text-blue-100 mb-6">
              Join the next draw and take your chance at winning big!
            </p>
            <Link href="/enter-lottery">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  )
}
