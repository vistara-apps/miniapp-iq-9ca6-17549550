
'use client'

import Image from 'next/image'
import type { MiniApp } from '../types'

interface MiniAppCardProps {
  miniApp: MiniApp
  variant?: 'compact' | 'detailed'
  onClick?: () => void
}

export function MiniAppCard({ miniApp, variant = 'compact', onClick }: MiniAppCardProps) {
  if (variant === 'compact') {
    return (
      <div
        className="card cursor-pointer transform hover:scale-105 transition-transform duration-200"
        onClick={onClick}
      >
        <div className="flex items-center space-x-md">
          <div className="w-12 h-12 rounded-md overflow-hidden bg-surface border border-white/20">
            <Image
              src={miniApp.logoUrl}
              alt={miniApp.name}
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text truncate">{miniApp.name}</h3>
            <p className="text-sm text-muted truncate">{miniApp.description}</p>
            
            <div className="flex items-center space-x-xs mt-xs">
              <span className="tag platform text-xs">{miniApp.platform}</span>
              <span className="text-accent text-sm font-medium">
                {miniApp.trendScore}% trending
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="card cursor-pointer transform hover:scale-105 transition-transform duration-200"
      onClick={onClick}
    >
      <div className="flex flex-col space-y-md">
        <div className="flex items-center space-x-md">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface border border-white/20">
            <Image
              src={miniApp.logoUrl}
              alt={miniApp.name}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="typography-heading text-text">{miniApp.name}</h3>
            <span className="tag platform">{miniApp.platform}</span>
          </div>
        </div>
        
        <p className="typography-body text-muted">{miniApp.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-xs">
            {miniApp.tags.map((tag, index) => (
              <span key={index} className="tag category text-xs">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center space-x-xs">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
            <span className="text-accent font-medium">
              {miniApp.trendScore}% trending
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
