import React from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  className?: string
  children: React.ReactNode
}

export function Card({ className = '', children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-black/5 bg-white/90 shadow-sm backdrop-blur transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#151518]/90',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardContent({ className = '', children }: CardProps) {
  return <div className={cn('p-6', className)}>{children}</div>
}
