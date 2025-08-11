'use client'

import { useMiniKit, useAddFrame, useOpenUrl, useClose, useViewProfile } from '@coinbase/onchainkit/minikit'
import { useEffect, useState, useCallback } from 'react'
import QuizCard from './components/QuizCard'
import TrendingFeed from './components/TrendingFeed'
import ProgressBar from './components/ProgressBar'

const SAMPLE_QUIZ = {
  id: 1,
  title: 'Base Mini Apps Quiz',
  description: 'Test your knowledge of popular Base mini apps',
  difficulty: 'beginner',
  questions: [
    {
      id: 1,
      prompt: 'Which mini app is known for social trading on Base?',
      options: ['Uniswap', 'Friend.tech', 'OpenSea', 'Coinbase Wallet'],
      correctAnswer: 1
    },
    {
      id: 2,
      prompt: 'What is the primary purpose of Base network?',
      options: ['NFT marketplace', 'Layer 2 scaling', 'DeFi lending', 'Gaming platform'],
      correctAnswer: 1
    },
    {
      id: 3,
      prompt: 'Which company created Base?',
      options: ['Meta', 'Coinbase', 'Google', 'Twitter'],
      correctAnswer: 1
    }
  ]
}

export default function HomePage() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [currentView, setCurrentView] = useState<'quiz' | 'trending'>('quiz')
  const [quizStarted, setQuizStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [userAnswers, setUserAnswers] = useState<number[]>([])
  
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()
  const close = useClose()
  const viewProfile = useViewProfile()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  const handleAddFrame = useCallback(async () => {
    const result = await addFrame()
    if (result) {
      console.log('Frame added:', result.url, result.token)
    }
  }, [addFrame])

  const handleViewProfile = useCallback(() => {
    viewProfile()
  }, [viewProfile])

  const startQuiz = () => {
    setQuizStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setQuizCompleted(false)
    setUserAnswers([])
  }

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...userAnswers, answerIndex]
    setUserAnswers(newAnswers)
    
    if (answerIndex === SAMPLE_QUIZ.questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (currentQuestion < SAMPLE_QUIZ.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setQuizCompleted(true)
      }
    }, 1500)
  }

  const resetQuiz = () => {
    setQuizStarted(false)
    setCurrentQuestion(0)
    setScore(0)
    setQuizCompleted(false)
    setUserAnswers([])
  }

  const calculateIQ = () => {
    const percentage = (score / SAMPLE_QUIZ.questions.length) * 100
    if (percentage >= 90) return 'Genius'
    if (percentage >= 70) return 'Expert'
    if (percentage >= 50) return 'Intermediate'
    return 'Beginner'
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="container max-w-md w-full mx-auto px-4">
        {/* Header */}
        <header className="flex justify-between items-center py-4 border-b border-white/10">
          <h1 className="text-xl font-bold">MiniApp IQ</h1>
          <div className="flex items-center space-x-2">
            {context && !context.client.added && (
              <button
                onClick={handleAddFrame}
                className="bg-accent text-bg px-3 py-1 rounded text-sm font-semibold hover:bg-accent/90 transition-colors"
              >
                SAVE
              </button>
            )}
            <button
              onClick={handleViewProfile}
              className="text-muted text-sm font-semibold hover:text-text transition-colors"
            >
              PROFILE
            </button>
            <button
              onClick={close}
              className="text-muted text-sm font-semibold hover:text-text transition-colors"
            >
              CLOSE
            </button>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex space-x-4 py-4">
          <button
            onClick={() => setCurrentView('quiz')}
            className={`px-4 py-2 rounded-md font-semibold transition-colors ${
              currentView === 'quiz' 
                ? 'bg-primary text-white' 
                : 'text-muted hover:text-text'
            }`}
          >
            Quiz
          </button>
          <button
            onClick={() => setCurrentView('trending')}
            className={`px-4 py-2 rounded-md font-semibold transition-colors ${
              currentView === 'trending' 
                ? 'bg-primary text-white' 
                : 'text-muted hover:text-text'
            }`}
          >
            Trending
          </button>
        </nav>

        {/* Main Content */}
        <main className="pb-8">
          {currentView === 'quiz' && (
            <div className="space-y-6">
              {!quizStarted ? (
                <div className="card text-center animate-fade-in">
                  <h2 className="text-2xl font-bold mb-4">Test Your Mini App Knowledge</h2>
                  <p className="text-muted mb-6">
                    Challenge yourself with questions about the hottest mini apps on Base and beyond.
                  </p>
                  <button
                    onClick={startQuiz}
                    className="btn-primary text-lg px-8 py-3"
                  >
                    Start Quiz
                  </button>
                </div>
              ) : quizCompleted ? (
                <div className="card text-center animate-fade-in">
                  <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-accent mb-2">
                      {score}/{SAMPLE_QUIZ.questions.length}
                    </div>
                    <div className="text-lg text-muted mb-2">
                      Your Mini App IQ: <span className="text-accent font-semibold">{calculateIQ()}</span>
                    </div>
                    <div className="text-sm text-muted">
                      {Math.round((score / SAMPLE_QUIZ.questions.length) * 100)}% correct
                    </div>
                  </div>
                  <div className="space-y-3">
                    <button
                      onClick={resetQuiz}
                      className="btn-primary w-full"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={() => openUrl('https://base.org')}
                      className="w-full px-4 py-2 border border-accent text-accent rounded-md hover:bg-accent hover:text-bg transition-colors"
                    >
                      Learn More About Base
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 animate-slide-up">
                  <ProgressBar 
                    current={currentQuestion + 1} 
                    total={SAMPLE_QUIZ.questions.length} 
                  />
                  <QuizCard
                    question={SAMPLE_QUIZ.questions[currentQuestion]}
                    onAnswer={handleAnswer}
                    userAnswer={userAnswers[currentQuestion]}
                  />
                </div>
              )}
            </div>
          )}

          {currentView === 'trending' && (
            <TrendingFeed />
          )}
        </main>
      </div>
    </div>
  )
}
