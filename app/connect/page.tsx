'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { addSocialAccount } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { Youtube, Instagram, Twitter } from 'lucide-react'

export default function ConnectPage() {
  const router = useRouter()
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)
  const [accountName, setAccountName] = useState('')
  const [accountId, setAccountId] = useState('')
  const [loading, setLoading] = useState(false)

  const platforms = [
    { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'text-red-500', description: 'Connect your YouTube channel' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'text-pink-500', description: 'Connect your Instagram account' },
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'text-blue-400', description: 'Manual entry for Twitter' },
  ]

  async function handleConnect() {
    if (!selectedPlatform || !accountName) {
      alert('Please fill in all required fields')
      return
    }

    setLoading(true)

    const account = await addSocialAccount({
      platform: selectedPlatform as any,
      account_name: accountName,
      account_id: accountId || accountName,
      connected_at: new Date().toISOString(),
    })

    if (account) {
      alert('Account connected successfully!')
      router.push('/')
    } else {
      alert('Failed to connect account')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Connect Social Account
          </h1>
          <p className="text-gray-600">
            Choose a platform and connect your account
          </p>
        </div>

        {!selectedPlatform ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map((platform) => {
              const Icon = platform.icon
              return (
                <Card
                  key={platform.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedPlatform(platform.id)}
                >
                  <CardHeader className="text-center">
                    <Icon className={`h-16 w-16 mx-auto mb-4 ${platform.color}`} />
                    <CardTitle>{platform.name}</CardTitle>
                    <CardDescription>{platform.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Connect {platforms.find(p => p.id === selectedPlatform)?.name}</CardTitle>
              <CardDescription>
                Enter your account details below
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="accountName">Account Name *</Label>
                <Input
                  id="accountName"
                  placeholder="e.g., My YouTube Channel"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="accountId">
                  {selectedPlatform === 'youtube' ? 'Channel ID' : 'Account ID'}
                </Label>
                <Input
                  id="accountId"
                  placeholder={selectedPlatform === 'youtube' ? 'UCxxxxx...' : '@username'}
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                />
                <p className="text-sm text-gray-500 mt-1">
                  {selectedPlatform === 'youtube' && 'Find it in your YouTube Studio URL'}
                  {selectedPlatform === 'instagram' && 'Your Instagram username'}
                  {selectedPlatform === 'twitter' && 'Your Twitter handle'}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleConnect}
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? 'Connecting...' : 'Connect Account'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedPlatform(null)}
                >
                  Back
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}