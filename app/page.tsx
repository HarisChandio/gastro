import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="relative w-[200px] h-[56px]">
            <Image
              src="/assets/images/gastrodev-logo.jpg"
              alt="GastroDev"
              fill
              className="object-contain"
              sizes="200px"
              priority
            />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-slate-900">
            Welcome to GastroDev
          </h1>
          <p className="text-lg text-slate-600 max-w-md mx-auto">
            A complete authentication system built with Next.js 14 and Supabase
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-[#FF6B35] to-[#E55A2B] hover:from-[#E55A2B] hover:to-[#D4491F] text-white font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
            <Link href="/auth/login">Sign In</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-slate-200 hover:bg-slate-50 hover:border-[#FF6B35] transition-colors">
            <Link href="/auth/signup">Create Account</Link>
          </Button>
        </div>

        <div className="pt-8">
          <p className="text-sm text-slate-500">
            Already signed in?{' '}
            <Link href="/dashboard" className="text-[#FF6B35] hover:text-[#E55A2B] hover:underline transition-colors">
              Go to Dashboard
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
