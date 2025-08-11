
'use client'

import { useMiniKit, useAddFrame, useNotification } from '@coinbase/onchainkit/minikit'
import { useCallback, useState } from 'react'

interface QuizResultsProps {
  score: number
  totalQuestions: number
  onRestart: () => void
  onViewTrending: () => void
}

export function QuizResults({ 
  score, 
  totalQuestions, 
  onRestart, 
  onViewTrending 
}: QuizResultsProps) {
  const { context } = useMiniKit()
  const addFrame = useAddFrame()
  const sendNotification = useNotification()
  const [isSharing, setIsSharing] = useState(false)

  const percentage = Math.round((score / totalQuestions) * 100)
  
  const getIQLevel = (percentage: number) => {
    if (percentage >= 90) return { level: 'Mini App Genius', color: 'text-accent' }
    if (percentage >= 80) return { level: 'App Expert', color: 'text-primary' }
    if (percentage >= 60) return { level: 'App Enthusiast', color: 'text-green-400' }
    if (percentage >= 40) return { level: 'App Explorer', color: 'text-yellow-400' }
    return { level: 'App Beginner', color: 'text-orange-400' }
  }

  const iqLevel = getIQLevel(percentage)

  const handleAddFrame = useCallback(async () => {
    try {
      const result = await addFrame()
      if (result) {
        console.log('Frame added:', result.url, result.token)
        await sendNotification({
          title: 'Welcome to MiniApp IQ! 🧠',
          body: `Your Mini App IQ: ${iqLevel.level} (${percentage}%)`
        })
      }
    } catch (error) {
      console.error('Failed to add frame:', error)
    }
  }, [addFrame, sendNotification, iqLevel.level, percentage])

  const handleShare = useCallback(async () => {
    setIsSharing(true)
    try {
      await sendNotification({
        title: 'New MiniApp IQ Score! 🎯',
        body: `Just scored ${percentage}% and earned "${iqLevel.level}" status!`
      })
    } catch (error) {
      console.error('Failed to share score:', error)
    } finally {
      setIsSharing(false)
    }
  }, [sendNotification, percentage, iqLevel.level])

  return (
    <div className="card text-center animate-slide-up">
      <div className="mb-6">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{percentage}%</span>
        </div>
        
        <h2 className="typography-display mb-2">Quiz Complete!</h2>
        <p className="text-lg text-muted mb-4">
          You scored <span className="text-accent font-semibold">{score}</span> out of{' '}
          <span className="font-semibold">{totalQuestions}</span>
        </p>
        
        <div className="mb-6">
          <h3 className="typography-heading mb-2">Your Mini App IQ Level:</h3>
          <span className={`text-xl font-bold ${iqLevel.color}`}>
            {iqLevel.level}
          </span>
        </div>
      </div>

      <div className="space-y-md">
        {context && !context.client.added && (
          <button
            onClick={handleAddFrame}
            className="btn-primary w-full"
          >
            Save to My Apps
          </button>
        )}
        
        <button
          onClick={handleShare}
          disabled={isSharing}
          className="btn-secondary w-full"
        >
          {isSharing ? 'Sharing...' : 'Share Score'}
        </button>
        
        <div className="grid grid-cols-2 gap-md">
          <button
            onClick={onRestart}
            className="btn-secondary"
          >
            Retry Quiz
          </button>
          
          <button
            onClick={onViewTrending}
            className="btn-primary"
          >
            View Trending
          </button>
        </div>
      </div>
    </div>
  )
}
