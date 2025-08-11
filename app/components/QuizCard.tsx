'use client'

import { useState, useEffect } from 'react'

interface Question {
  id: number
  prompt: string
  options: string[]
  correctAnswer: number
}

interface QuizCardProps {
  question: Question
  onAnswer: (answerIndex: number) => void
  userAnswer?: number
}

export default function QuizCard({ question, onAnswer, userAnswer }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    setSelectedAnswer(null)
    setShowResult(false)
  }, [question.id])

  const handleOptionClick = (index: number) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(index)
    setShowResult(true)
    onAnswer(index)
  }

  const getOptionClass = (index: number) => {
    let baseClass = 'quiz-option'
    
    if (!showResult) {
      return baseClass
    }
    
    if (index === question.correctAnswer) {
      return `${baseClass} correct`
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return `${baseClass} incorrect`
    }
    
    return baseClass
  }

  return (
    <div className="card animate-fade-in">
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-4">{question.prompt}</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(index)}
            className={getOptionClass(index)}
            disabled={selectedAnswer !== null}
          >
            <div className="flex items-center">
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center mr-3 text-sm font-semibold">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
            </div>
          </button>
        ))}
      </div>
      
      {showResult && (
        <div className="mt-4 p-4 rounded-md bg-surface/50 animate-slide-up">
          <div className="flex items-center mb-2">
            {selectedAnswer === question.correctAnswer ? (
              <span className="text-green-500 font-semibold">✓ Correct!</span>
            ) : (
              <span className="text-red-500 font-semibold">✗ Incorrect</span>
            )}
          </div>
          <p className="text-sm text-muted">
            The correct answer is: <span className="text-text font-semibold">
              {question.options[question.correctAnswer]}
            </span>
          </p>
        </div>
      )}
    </div>
  )
}
