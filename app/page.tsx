'use client'

import { useEffect, useState } from 'react'
import { getConnectedAccounts, SocialAccount } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Video, Camera, Hash, Plus, TrendingUp } from 'lucide-react'

export default function Home() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAccounts()
  }, [])

  async function loadAccounts() {
    const data = await getConnectedAccounts()
    setAccounts(data)
    setLoading(false)
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': 
        return <Video className="h-8 w-8 text-red-500" />
      case 'instagram': 
        return <Camera className="h-8 w-8 text-pink-500" />
      case 'twitter': 
        return <Hash className="h-8 w-8 text-blue-400" />
      default: 
        return <TrendingUp className="h-8 w-8 text-gray-500" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Social Media Analytics
          </h1>
          <p className="text-gray-600 text-lg mt-2">
            Track your performance in one dashboard
          </p>
        </div>

        {accounts.length === 0 ? (
          <Card className="border-2 border-dashed shadow-xl">
            <CardHeader className="text-center py-16">
              <div className="mx-auto mb-6 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Plus className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl mb-3">No Accounts Connected</CardTitle>
              <CardDescription className="mb-8 text-lg">
                Connect your first account to start tracking
              </CardDescription>
              <Link href="/connect">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
                  <Plus className="h-6 w-6" />
                  Connect Account
                </Button>
              </Link>
            </CardHeader>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-semibold">Connected Accounts</h2>
              <Link href="/connect">
                <Button variant="outline" className="gap-2">
                  <Plus className="h-5 w-5" />
                  Add Account
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accounts.map((account) => (
                <Card key={account.id} className="hover:shadow-xl transition-all border-2 hover:border-blue-400">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gray-100 rounded-xl">
                        {getPlatformIcon(account.platform)}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{account.account_name}</CardTitle>
                        <CardDescription className="capitalize">{account.platform}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Connected: {new Date(account.connected_at).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 mt-8">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardDescription>Total Accounts</CardDescription>
                  <CardTitle className="text-4xl text-blue-600">{accounts.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-l-4 border-l-purple-500">
                <CardHeader>
                  <CardDescription>Platforms</CardDescription>
                  <CardTitle className="text-4xl text-purple-600">
                    {new Set(accounts.map(a => a.platform)).size}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardDescription>Status</CardDescription>
                  <CardTitle className="text-4xl text-green-600">Active</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}