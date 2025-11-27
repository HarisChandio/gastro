# GastroDev Auth - Next.js + Supabase

A complete authentication system for GastroDev built with Next.js 14 (App Router) and Supabase Auth. This is a migration from the original Flask JWT-based authentication system.

## Features

- 🔐 **Email/Password Authentication** - Sign up, sign in, and password reset flows
- 📧 **Email Verification** - Supabase handles email verification automatically
- 🔄 **Password Reset** - Secure password reset via email
- 🛡️ **Protected Routes** - Middleware-based route protection
- 🎨 **GastroDev UI** - Consistent branding with orange gradient buttons and styling
- 🌙 **Dark Mode Ready** - Theme tokens support light and dark modes
- 📱 **Responsive Design** - Mobile-friendly authentication pages

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Install dependencies:
   ```bash
   cd nextjs-supabase-auth
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Supabase Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and anon key from Project Settings > API

### 2. Configure Authentication

1. Go to Authentication > Providers
2. Enable Email provider
3. Configure email templates (optional)

### 3. Configure Redirect URLs

1. Go to Authentication > URL Configuration
2. Add your site URL: `http://localhost:3000` (development)
3. Add redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/auth/reset-password`

## Project Structure

```
nextjs-supabase-auth/
├── app/
│   ├── auth/
│   │   ├── callback/           # OAuth callback handler
│   │   ├── forgot-password/    # Password reset request
│   │   ├── login/              # Sign in page
│   │   ├── reset-password/     # Set new password
│   │   ├── signup/             # Sign up page
│   │   └── verify-email/       # Email verification page
│   ├── dashboard/              # Protected dashboard
│   ├── globals.css             # GastroDev theme styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── ui/                     # shadcn/ui components
│   └── logout-button.tsx       # Logout component
├── hooks/
│   └── use-toast.ts            # Toast notifications
├── lib/
│   ├── auth/
│   │   └── auth-provider.tsx   # Auth context & hook
│   ├── supabase/
│   │   ├── client.ts           # Browser Supabase client
│   │   ├── middleware.ts       # Auth middleware helpers
│   │   └── server.ts           # Server Supabase client
│   └── utils.ts                # Utility functions
├── middleware.ts               # Route protection
└── public/
    └── assets/images/          # GastroDev logo
```

## Authentication Flow

### Sign Up
1. User enters email and password
2. Supabase creates user and sends verification email
3. User is redirected to verification page
4. User clicks email link to verify
5. Callback route handles verification and redirects to dashboard

### Sign In
1. User enters email and password
2. Supabase validates credentials
3. Session is created and stored
4. User is redirected to dashboard

### Password Reset
1. User requests password reset
2. Supabase sends reset email
3. User clicks link in email
4. Callback route handles token
5. User sets new password

## GastroDev Branding

The UI follows GastroDev's design system:

- **Primary Orange**: `#FF6B35` to `#E55A2B` gradient
- **Backgrounds**: Subtle slate gradients
- **Cards**: Frosted glass effect with backdrop blur
- **Inputs**: Orange focus states
- **Logo**: GastroDev logo on all auth pages

## Migrating from Flask

This project replaces the Flask JWT authentication with Supabase Auth:

| Flask (Original) | Supabase (New) |
|-----------------|----------------|
| `/api/auth/login` | `supabase.auth.signInWithPassword()` |
| `/api/auth/register` | `supabase.auth.signUp()` |
| `/api/auth/logout` | `supabase.auth.signOut()` |
| `/api/auth/user` | `supabase.auth.getUser()` |
| JWT tokens in localStorage | Supabase handles sessions automatically |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT
