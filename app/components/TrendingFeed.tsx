'use client'

import { useState } from 'react'

const TRENDING_APPS = [
  {
    id: 1,
    name: 'Friend.tech',
    description: 'Social trading platform where you can buy and sell shares of your friends',
    platform: 'Base',
    tags: ['Social', 'Trading'],
    trendScore: 95,
    logoUrl: '🔗'
  },
  {
    id: 2,
    name: 'Uniswap',
    description: 'Decentralized exchange for swapping tokens on Base',
    platform: 'Base',
    tags: ['DeFi', 'Exchange'],
    trendScore: 92,
    logoUrl: '🦄'
  },
  {
    id: 3,
    name: 'Coinbase Wallet',
    description: 'Self-custody wallet with built-in dapp browser',
    platform: 'Base',
    tags: ['Wallet', 'DeFi'],
    trendScore: 88,
    logoUrl: '💼'
  },
  {
    id: 4,
    name: 'Aerodrome',
    description: 'Next-generation AMM designed for Base ecosystem',
    platform: 'Base',
    tags: ['DeFi', 'AMM'],
    trendScore: 85,
    logoUrl: '✈️'
  },
  {
    id: 5,
    name: 'Zora',
    description: 'NFT marketplace and creator platform',
    platform: 'Base',
    tags: ['NFT', 'Creator'],
    trendScore: 82,
    logoUrl: '🎨'
  }
]

export default function TrendingFeed() {
  const [selectedApp, setSelectedApp] = useState<number | null>(null)

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Trending Mini Apps</h2>
        <p className="text-muted text-sm mb-4">
          Discover the hottest mini apps gaining traction on Base and other platforms
        </p>
      </div>

      <div className="space-y-3">
        {TRENDING_APPS.map((app) => (
          <div
            key={app.id}
            className="card hover:shadow-hover transition-all duration-200 cursor-pointer"
            onClick={() => setSelectedApp(selectedApp === app.id ? null : app.id)}
          >
            <div className="flex items-start space-x-4">
              <div className="text-2xl">{app.logoUrl}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{app.name}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                      {app.platform}
                    </span>
                    <span className="text-xs text-muted">
                      {app.trendScore}% trending
                    </span>
                  </div>
                </div>
                <p className="text-muted text-sm mb-3">{app.description}</p>
                <div className="flex flex-wrap gap-2">
                  {app.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-surface border border-white/20 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {selectedApp === app.id && (
              <div className="mt-4 pt-4 border-t border-white/10 animate-slide-up">
                <div className="flex space-x-2">
                  <button className="btn-primary text-sm px-4 py-2">
                    Launch App
                  </button>
                  <button className="text-sm px-4 py-2 border border-white/20 rounded-md hover:border-accent transition-colors">
                    Add to Watchlist
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
