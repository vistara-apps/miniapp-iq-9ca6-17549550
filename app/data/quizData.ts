
import type { Quiz, Question, MiniApp } from '../types'

export const sampleQuizzes: Quiz[] = [
  {
    quizId: 'base-fundamentals',
    title: 'Base Mini Apps Fundamentals',
    description: 'Test your knowledge of popular Base ecosystem mini apps',
    difficulty: 'Easy'
  },
  {
    quizId: 'defi-apps',
    title: 'DeFi Mini Apps Master',
    description: 'Advanced quiz on DeFi applications in the mini app space',
    difficulty: 'Hard'
  }
]

export const sampleQuestions: Question[] = [
  {
    questionId: 'q1',
    quizId: 'base-fundamentals',
    prompt: 'Which popular DEX is commonly integrated into Base mini apps?',
    optionsJson: ['Uniswap', 'SushiSwap', 'PancakeSwap', 'Curve'],
    correctAnswer: 'Uniswap'
  },
  {
    questionId: 'q2',
    quizId: 'base-fundamentals',
    prompt: 'What is the native token of the Base network?',
    optionsJson: ['BASE', 'ETH', 'USDC', 'CBETH'],
    correctAnswer: 'ETH'
  },
  {
    questionId: 'q3',
    quizId: 'base-fundamentals',
    prompt: 'Which company developed the Base blockchain?',
    optionsJson: ['Coinbase', 'Meta', 'Google', 'Microsoft'],
    correctAnswer: 'Coinbase'
  },
  {
    questionId: 'q4',
    quizId: 'base-fundamentals',
    prompt: 'Base is built on which underlying technology?',
    optionsJson: ['Optimism', 'Arbitrum', 'Polygon', 'Solana'],
    correctAnswer: 'Optimism'
  },
  {
    questionId: 'q5',
    quizId: 'base-fundamentals',
    prompt: 'What type of scaling solution is Base?',
    optionsJson: ['Layer 1', 'Layer 2', 'Sidechain', 'State Channel'],
    correctAnswer: 'Layer 2'
  }
]

export const trendingMiniApps: MiniApp[] = [
  {
    miniAppId: 'friend-tech',
    name: 'Friend.tech',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=friendtech',
    description: 'Social trading platform where you can buy and sell shares of your friends',
    platform: 'Base',
    tags: ['Social', 'Trading'],
    trendScore: 95
  },
  {
    miniAppId: 'aerodrome',
    name: 'Aerodrome',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=aerodrome',
    description: 'Next-generation AMM designed to serve as Base\'s central liquidity hub',
    platform: 'Base',
    tags: ['DeFi', 'AMM'],
    trendScore: 88
  },
  {
    miniAppId: 'moonwell',
    name: 'Moonwell',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=moonwell',
    description: 'Open lending and borrowing protocol on Base',
    platform: 'Base',
    tags: ['DeFi', 'Lending'],
    trendScore: 82
  },
  {
    miniAppId: 'baseswap',
    name: 'BaseSwap',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=baseswap',
    description: 'Decentralized exchange built natively on Base',
    platform: 'Base',
    tags: ['DeFi', 'DEX'],
    trendScore: 79
  },
  {
    miniAppId: 'seamless',
    name: 'Seamless Protocol',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=seamless',
    description: 'Decentralized lending protocol on Base',
    platform: 'Base',
    tags: ['DeFi', 'Lending'],
    trendScore: 76
  }
]
