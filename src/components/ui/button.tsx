import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost' | 'outline'
  size?: 'default' | 'icon' | 'lg' | 'sm'
  children: React.ReactNode
}

export function Button({
  variant = 'default',
  size = 'default',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0088cc] disabled:pointer-events-none disabled:opacity-50'

  const variants: Record<string, string> = {
    default:
      'bg-black text-white hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/90',
    ghost:
      'border border-black/10 bg-white/70 backdrop-blur text-black/80 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10',
    outline:
      'border border-black/10 bg-transparent text-black hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/5',
  }

  const sizes: Record<string, string> = {
    default: 'h-10 px-5 py-2',
    icon: 'h-10 w-10',
    lg: 'h-12 px-8 py-3 text-base',
    sm: 'h-8 px-4 py-1 text-xs',
  }

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
