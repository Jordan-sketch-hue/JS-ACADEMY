import Link from 'next/link'
import { BRAND } from '@/lib/constants'

interface BookingCTAProps {
  variant?: 'light' | 'dark'
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function BookingCTA({
  variant = 'dark',
  label = 'Book an Appointment',
  size = 'md',
}: BookingCTAProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-xs',
    lg: 'px-8 py-4 text-sm',
  }

  return (
    <Link
      href="/booking"
      className={`inline-flex items-center justify-center font-medium tracking-widest uppercase transition-all ${sizeClasses[size]}`}
      style={{
        backgroundColor: variant === 'dark' ? 'var(--espresso)' : 'transparent',
        color: variant === 'dark' ? 'var(--porcelain)' : 'var(--espresso)',
        border: variant === 'light' ? '1px solid var(--espresso)' : 'none',
        letterSpacing: '0.12em',
      }}
    >
      {label}
    </Link>
  )
}
