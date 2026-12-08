'use client'
import { SignIn } from '@clerk/nextjs'

export default function AdminSignInPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--espresso)' }}
    >
      <div className="mb-8 text-center">
        <p className="font-display text-2xl font-light tracking-widest" style={{ color: 'var(--porcelain)', letterSpacing: '0.2em' }}>
          THE KLAWD EFFECT
        </p>
        <p className="text-xs mt-1 tracking-widest" style={{ color: 'var(--muted-blush)', letterSpacing: '0.15em' }}>
          STUDIO ADMIN
        </p>
      </div>
      <SignIn
        appearance={{
          variables: {
            colorPrimary: '#A77C70',
            colorBackground: '#302522',
            colorText: '#F8F5F0',
            colorTextSecondary: '#D8C1B2',
            colorInputBackground: '#514844',
            colorInputText: '#F8F5F0',
            borderRadius: '0px',
          },
        }}
      />
    </div>
  )
}
