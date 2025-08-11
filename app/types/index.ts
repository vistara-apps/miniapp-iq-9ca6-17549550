
export interface User {
  userId: string
  username: string
  farcasterId: string
  quizScore: number
  achievements: string[]
}

export interface MiniApp {
  miniAppId: string
  name: string
  logoUrl: string
  description: string
  platform: string
  tags: string[]
  trendScore: number
}

export interface Quiz {
  quizId: string
  title: string
  description: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
}

export interface Question {
  questionId: string
  quizId: string
  prompt: string
  optionsJson: string[]
  correctAnswer: string
}

export interface QuizAttempt {
  attemptId: string
  userId: string
  quizId: string
  score: number
  timestamp: Date
}

export interface QuizState {
  currentQuestion: number
  selectedAnswer: string | null
  score: number
  showResult: boolean
  userAnswers: string[]
  isComplete: boolean
}
