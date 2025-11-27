import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { LogoutButton } from '@/components/logout-button'

export default async function DashboardPage() {
  const supabase = createClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="relative w-[140px] h-[40px]">
              <Image
                src="/assets/images/gastrodev-logo.jpg"
                alt="GastroDev"
                fill
                className="object-contain"
                sizes="140px"
                priority
              />
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600">Welcome back!</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-slate-900">User Information</CardTitle>
              <CardDescription>Your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-500">Email</label>
                <p className="text-slate-900">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500">User ID</label>
                <p className="text-slate-900 font-mono text-sm">{user.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500">Email Verified</label>
                <p className="text-slate-900">
                  {user.email_confirmed_at ? 'Yes' : 'No'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-500">Last Sign In</label>
                <p className="text-slate-900">
                  {user.last_sign_in_at
                    ? new Date(user.last_sign_in_at).toLocaleString()
                    : 'N/A'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-slate-900">Quick Actions</CardTitle>
              <CardDescription>Common tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full bg-gradient-to-r from-[#FF6B35] to-[#E55A2B] hover:from-[#E55A2B] hover:to-[#D4491F] text-white font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                Update Profile
              </Button>
              <Button className="w-full border-slate-200 hover:bg-slate-50" variant="outline">
                Change Password
              </Button>
              <Button className="w-full border-slate-200 hover:bg-slate-50" variant="outline">
                Manage Sessions
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-slate-900">Session Information</CardTitle>
            <CardDescription>Current authentication details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-100 rounded-lg p-4 font-mono text-sm overflow-auto">
              <pre>{JSON.stringify(user.user_metadata, null, 2)}</pre>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
