/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Gem, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Package, 
  CreditCard,
  AlertCircle,
  CheckCircle,
  Clock,
  QrCode,
  FileText,
  Vault,
  Eye
} from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

// Mock user data - replace with actual user context
const mockUser = {
  id: 1,
  username: "Tylorj44",
  email: "testing@gmail.com",
  firstName: "Tylor",
  lastName: "Rounsville",
  profileImage: null,
  joinDate: new Date('2024-01-15'),
  balance: 15420.50,
  stakedBalance: 8750.00,
  membershipTier: "Premium"
};

const mockLoans = [
  {
    id: 1,
    gemstoneId: 1,
    amount: 5000,
    interestRate: 8.5,
    duration: 90,
    startDate: new Date('2024-11-01'),
    dueDate: new Date('2025-01-30'),
    totalRepayment: 5106.25,
    status: 'active' as const,
    gemstone: {
      name: 'Royal Blue Sapphire',
      type: 'Sapphire',
      imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
      certification: 'AI-Certified'
    }
  },
  {
    id: 2,
    gemstoneId: 2,
    amount: 3200,
    interestRate: 7.8,
    duration: 60,
    startDate: new Date('2024-10-15'),
    dueDate: new Date('2024-12-14'),
    totalRepayment: 3241.60,
    status: 'active' as const,
    gemstone: {
      name: 'Emerald Cut Diamond',
      type: 'Diamond',
      imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
      certification: 'AI-Certified'
    }
  }
];

const mockInventory = [
  {
    id: 1,
    name: 'Royal Blue Sapphire',
    type: 'Sapphire',
    caratWeight: 3.24,
    certification: 'AI-Certified',
    gradeColor: 'Royal Blue',
    clarity: 'VVS1',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
    price: 18500,
    tokenId: 'CRG-SAP-001',
    listed: true,
    inVault: true,
    marketValue: 19200,
    priceChange: 3.8
  },
  {
    id: 2,
    name: 'Emerald Cut Diamond',
    type: 'Diamond',
    caratWeight: 2.15,
    certification: 'AI-Certified',
    gradeColor: 'D',
    clarity: 'FL',
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    price: 15800,
    tokenId: 'CRG-DIA-002',
    listed: false,
    inVault: true,
    marketValue: 16200,
    priceChange: 2.5
  },
  {
    id: 3,
    name: 'Pigeon Blood Ruby',
    type: 'Ruby',
    caratWeight: 4.12,
    certification: 'AI-Certified',
    gradeColor: 'Pigeon Blood',
    clarity: 'VS1',
    imageUrl: 'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=400',
    price: 24500,
    tokenId: 'CRG-RUB-003',
    listed: true,
    inVault: false,
    marketValue: 25100,
    priceChange: 2.4
  }
];

export default function Dashboard() {
  const totalPortfolioValue = mockInventory.reduce((sum, gem) => sum + gem.marketValue, 0);
  const totalLoansOutstanding = mockLoans.reduce((sum, loan) => sum + loan.totalRepayment, 0);
  const activeLoans = mockLoans.filter(loan => loan.status === 'active');
  const gemsInVault = mockInventory.filter(gem => gem.inVault);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={mockUser.profileImage || undefined} />
              <AvatarFallback className="text-lg font-semibold">
                {mockUser.firstName?.[0]}{mockUser.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {mockUser.firstName}!</h1>
              <p className="text-muted-foreground">
                Member since {formatDate(mockUser.joinDate)} • {mockUser.membershipTier} Member
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
            <p className="text-2xl font-bold text-green-600">{formatPrice(totalPortfolioValue)}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatPrice(mockUser.balance)}</div>
              <p className="text-xs text-muted-foreground">Ready for investment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Staked Balance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatPrice(mockUser.stakedBalance)}</div>
              <p className="text-xs text-green-600">+12.3% this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeLoans.length}</div>
              <p className="text-xs text-muted-foreground">{formatPrice(totalLoansOutstanding)} outstanding</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vault Storage</CardTitle>
              <Vault className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{gemsInVault.length}</div>
              <p className="text-xs text-muted-foreground">Gemstones in secure storage</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="inventory">My Inventory</TabsTrigger>
            <TabsTrigger value="loans">Active Loans</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest transactions and updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Loan approved for Royal Blue Sapphire</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Package className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Gemstone added to vault storage</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <Gem className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">AI certification completed</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Performance</CardTitle>
                  <CardDescription>Your gemstone investments overview</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total Value</span>
                      <span className="font-medium">{formatPrice(totalPortfolioValue)}</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    <p className="text-xs text-green-600">+8.4% from last month</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{mockInventory.length}</p>
                      <p className="text-xs text-muted-foreground">Total Gemstones</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {mockInventory.filter(g => g.listed).length}
                      </p>
                      <p className="text-xs text-muted-foreground">Listed for Sale</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Gemstone Inventory</CardTitle>
                <CardDescription>Manage your certified gemstone collection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInventory.map(gem => (
                    <div key={gem.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <img 
                        src={gem.imageUrl} 
                        alt={gem.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{gem.name}</h3>
                          <Badge variant={gem.inVault ? "default" : "secondary"}>
                            {gem.inVault ? "In Vault" : "With Owner"}
                          </Badge>
                          {gem.listed && <Badge variant="outline">Listed</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {gem.caratWeight} ct • {gem.gradeColor} • {gem.clarity} • {gem.certification}
                        </p>
                        <p className="text-sm font-medium">
                          Market Value: {formatPrice(gem.marketValue)} 
                          <span className="text-green-600 ml-2">+{gem.priceChange}%</span>
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <QrCode className="h-4 w-4 mr-1" />
                          QR Code
                        </Button>
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-1" />
                          Certificate
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="loans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Loans</CardTitle>
                <CardDescription>Monitor your gemstone-backed loans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeLoans.map(loan => (
                    <div key={loan.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <img 
                        src={loan.gemstone.imageUrl} 
                        alt={loan.gemstone.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{loan.gemstone.name}</h3>
                          <Badge variant="default">Active</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {loan.gemstone.type} • {loan.gemstone.certification}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Loan Amount</p>
                            <p className="font-medium">{formatPrice(loan.amount)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Due Date</p>
                            <p className="font-medium">{formatDate(loan.dueDate)}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total Repayment</p>
                        <p className="text-lg font-bold">{formatPrice(loan.totalRepayment)}</p>
                        <p className="text-sm text-red-600">{loan.interestRate}% APR</p>
                        <Button size="sm" className="mt-2">
                          Make Payment
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Manage your account details and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Username</label>
                      <p className="text-sm text-muted-foreground">{mockUser.username}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email Address</label>
                      <p className="text-sm text-muted-foreground">{mockUser.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <p className="text-sm text-muted-foreground">
                        {mockUser.firstName} {mockUser.lastName}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Member Since</label>
                      <p className="text-sm text-muted-foreground">{formatDate(mockUser.joinDate)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Membership Tier</label>
                      <p className="text-sm text-muted-foreground">{mockUser.membershipTier}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Account Status</label>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-600">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 pt-4 border-t">
                  <Button>Edit Profile</Button>
                  <Button variant="outline">Change Password</Button>
                  <Button variant="outline">Security Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}