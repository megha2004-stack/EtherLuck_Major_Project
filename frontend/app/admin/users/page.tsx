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
  Users, 
  Search, 
  Filter, 
  MoreHorizontal,
  UserCheck,
  UserX,
  Shield,
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
  Plus,
  Mail,
  Calendar,
  Coins
} from 'lucide-react'
import Link from 'next/link'

interface User {
  id: string
  fullName: string
  email: string
  walletAddress: string
  status: 'active' | 'suspended' | 'pending'
  role: 'player' | 'admin' | 'moderator'
  joinDate: string
  lastActive: string
  totalTickets: number
  totalWinnings: string
  isVerified: boolean
}

interface UserFilters {
  search: string
  status: string
  role: string
  verified: string
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [filters, setFilters] = useState<UserFilters>({
    search: '',
    status: '',
    role: '',
    verified: ''
  })
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [showUserDetails, setShowUserDetails] = useState(false)
  const [showSuspendUser, setShowSuspendUser] = useState(false)
  const [showDeleteUser, setShowDeleteUser] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Simulate fetching users
    const fetchUsers = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUsers: User[] = [
        {
          id: '1',
          fullName: 'John Doe',
          email: 'john.doe@example.com',
          walletAddress: '0x1234...5678',
          status: 'active',
          role: 'player',
          joinDate: '2024-01-15',
          lastActive: '2024-01-19 14:30',
          totalTickets: 25,
          totalWinnings: '2.5 ETH',
          isVerified: true
        },
        {
          id: '2',
          fullName: 'Jane Smith',
          email: 'jane.smith@example.com',
          walletAddress: '0x8765...4321',
          status: 'active',
          role: 'player',
          joinDate: '2024-01-10',
          lastActive: '2024-01-19 16:45',
          totalTickets: 18,
          totalWinnings: '1.8 ETH',
          isVerified: true
        },
        {
          id: '3',
          fullName: 'Bob Johnson',
          email: 'bob.johnson@example.com',
          walletAddress: '0x9876...5432',
          status: 'suspended',
          role: 'player',
          joinDate: '2024-01-05',
          lastActive: '2024-01-18 09:15',
          totalTickets: 12,
          totalWinnings: '0.5 ETH',
          isVerified: false
        },
        {
          id: '4',
          fullName: 'Alice Brown',
          email: 'alice.brown@example.com',
          walletAddress: '0x5432...1098',
          status: 'active',
          role: 'moderator',
          joinDate: '2024-01-01',
          lastActive: '2024-01-19 18:20',
          totalTickets: 8,
          totalWinnings: '0.0 ETH',
          isVerified: true
        },
        {
          id: '5',
          fullName: 'Charlie Wilson',
          email: 'charlie.wilson@example.com',
          walletAddress: '0x2109...8765',
          status: 'pending',
          role: 'player',
          joinDate: '2024-01-19',
          lastActive: '2024-01-19 10:00',
          totalTickets: 0,
          totalWinnings: '0.0 ETH',
          isVerified: false
        }
      ]
      
      setUsers(mockUsers)
      setFilteredUsers(mockUsers)
    }

    fetchUsers()
  }, [])

  useEffect(() => {
    // Apply filters
    let filtered = users

    if (filters.search) {
      filtered = filtered.filter(user => 
        user.fullName.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.walletAddress.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    if (filters.status) {
      filtered = filtered.filter(user => user.status === filters.status)
    }

    if (filters.role) {
      filtered = filtered.filter(user => user.role === filters.role)
    }

    if (filters.verified) {
      const isVerified = filters.verified === 'true'
      filtered = filtered.filter(user => user.isVerified === isVerified)
    }

    setFilteredUsers(filtered)
  }, [users, filters])

  const handleFilterChange = (field: keyof UserFilters, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
      case 'suspended':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Suspended</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Admin</Badge>
      case 'moderator':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Moderator</Badge>
      case 'player':
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Player</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  const handleSuspendUser = async (userId: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUsers(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, status: user.status === 'suspended' ? 'active' : 'suspended' }
          : user
      ))
      
      setShowSuspendUser(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Failed to update user status:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setUsers(prev => prev.filter(user => user.id !== userId))
      setShowDeleteUser(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Failed to delete user:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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
              <span className="text-gray-900 font-medium">User Management</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
              <p className="text-gray-600 mt-1">
                Manage user accounts, roles, and permissions
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-600">Total Users</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{users.length}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <UserCheck className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-600">Active Users</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {users.filter(u => u.status === 'active').length}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-purple-600" />
                    <span className="text-sm font-medium text-gray-600">Verified Users</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {users.filter(u => u.isVerified).length}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Coins className="h-5 w-5 text-yellow-600" />
                    <span className="text-sm font-medium text-gray-600">Total Winnings</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {users.reduce((sum, user) => {
                      const amount = parseFloat(user.totalWinnings.split(' ')[0]) || 0
                      return sum + amount
                    }, 0).toFixed(1)} ETH
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Filters and Search */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Filters & Search</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 pointer-events-none z-10" />
                    <Input
                      placeholder="Search users..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="pl-10 pr-4 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="status-filter">Status</Label>
                    <select
                      id="status-filter"
                      value={filters.status}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Statuses</option>
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="role-filter">Role</Label>
                    <select
                      id="role-filter"
                      value={filters.role}
                      onChange={(e) => handleFilterChange('role', e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Roles</option>
                      <option value="player">Player</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="verified-filter">Verification</Label>
                    <select
                      id="verified-filter"
                      value={filters.verified}
                      onChange={(e) => handleFilterChange('verified', e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Users</option>
                      <option value="true">Verified Only</option>
                      <option value="false">Unverified Only</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Users ({filteredUsers.length})</CardTitle>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add User
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Role</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Join Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Activity</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                <Users className="h-5 w-5 text-gray-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{user.fullName}</p>
                                <p className="text-sm text-gray-500">{user.email}</p>
                                <p className="text-xs text-gray-400 font-mono">{user.walletAddress}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            {getStatusBadge(user.status)}
                          </td>
                          <td className="py-4 px-4">
                            {getRoleBadge(user.role)}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3 text-gray-400" />
                              <span className="text-sm text-gray-600">{formatDate(user.joinDate)}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-sm text-gray-600">
                              <p>Last: {formatDateTime(user.lastActive)}</p>
                              <p>Tickets: {user.totalTickets}</p>
                              <p>Won: {user.totalWinnings}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedUser(user)
                                  setShowUserDetails(true)
                                }}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedUser(user)
                                  setShowSuspendUser(true)
                                }}
                              >
                                {user.status === 'suspended' ? <UserCheck className="h-4 w-4" /> : <UserX className="h-4 w-4" />}
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedUser(user)
                                  setShowDeleteUser(true)
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* User Details Dialog */}
      <Dialog open={showUserDetails} onOpenChange={setShowUserDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Full Name</Label>
                  <p className="text-gray-900">{selectedUser.fullName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Email</Label>
                  <p className="text-gray-900">{selectedUser.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Wallet Address</Label>
                  <p className="text-gray-900 font-mono">{selectedUser.walletAddress}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Status</Label>
                  {getStatusBadge(selectedUser.status)}
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Role</Label>
                  {getRoleBadge(selectedUser.role)}
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Verified</Label>
                  <Badge className={selectedUser.isVerified ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                    {selectedUser.isVerified ? 'Yes' : 'No'}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Join Date</Label>
                  <p className="text-gray-900">{formatDate(selectedUser.joinDate)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Last Active</Label>
                  <p className="text-gray-900">{formatDateTime(selectedUser.lastActive)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Total Tickets</Label>
                  <p className="text-gray-900">{selectedUser.totalTickets}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Total Winnings</Label>
                  <p className="text-gray-900">{selectedUser.totalWinnings}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Suspend User Dialog */}
      <Dialog open={showSuspendUser} onOpenChange={setShowSuspendUser}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedUser?.status === 'suspended' ? 'Activate User' : 'Suspend User'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-600">
              {selectedUser?.status === 'suspended' 
                ? `Are you sure you want to activate ${selectedUser?.fullName}?`
                : `Are you sure you want to suspend ${selectedUser?.fullName}?`
              }
            </p>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-yellow-800">
                {selectedUser?.status === 'suspended'
                  ? 'Activating the user will restore their access to the platform.'
                  : 'Suspending the user will prevent them from accessing the platform.'
                }
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSuspendUser(false)}>
              Cancel
            </Button>
            <Button 
              onClick={() => selectedUser && handleSuspendUser(selectedUser.id)}
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : (selectedUser?.status === 'suspended' ? 'Activate' : 'Suspend')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete User Dialog */}
      <Dialog open={showDeleteUser} onOpenChange={setShowDeleteUser}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-600">
              Are you sure you want to delete {selectedUser?.fullName}? This action cannot be undone.
            </p>
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>Warning:</strong> Deleting a user will:
                <br />• Remove all their data permanently
                <br />• Cancel any active tickets
                <br />• This action cannot be undone
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteUser(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={() => selectedUser && handleDeleteUser(selectedUser.id)}
              disabled={isLoading}
            >
              {isLoading ? 'Deleting...' : 'Delete User'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
