import Link from 'next/link'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="space-y-6 pb-8">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-[#FF6B35]/10 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-[#FF6B35]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>

            <div className="text-center space-y-2">
              <CardTitle className="text-2xl font-semibold text-slate-900">
                Check your email
              </CardTitle>
              <CardDescription className="text-slate-600">
                We&apos;ve sent you a verification link. Please check your email to verify your account.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-sm text-slate-500 text-center">
              Didn&apos;t receive the email? Check your spam folder or try signing up again.
            </p>
            <Button asChild variant="outline" className="w-full border-slate-200 hover:bg-slate-50">
              <Link href="/auth/signup">Back to sign up</Link>
            </Button>
            <div className="text-center">
              <Link
                href="/auth/login"
                className="text-sm text-[#FF6B35] hover:text-[#E55A2B] font-medium transition-colors"
              >
                Already verified? Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
