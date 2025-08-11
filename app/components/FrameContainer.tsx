
'use client'

import type { ReactNode } from 'react'

interface FrameContainerProps {
  children: ReactNode
  variant?: 'default'
}

export function FrameContainer({ children, variant = 'default' }: FrameContainerProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-md w-full mx-auto px-4 py-6 animate-fade-in">
        {children}
      </div>
    </div>
  )
}
