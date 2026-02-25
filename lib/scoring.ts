import { Evaluation } from '@/types/interview'

export function calculateOverallScore(evaluation: Evaluation): number {
  const weights = {
    clarity: 0.25,
    depth: 0.25,
    application: 0.20,
    communication: 0.30
  }
  
  return Math.round(
    evaluation.clarity * weights.clarity +
    evaluation.depth * weights.depth +
    evaluation.application * weights.application +
    evaluation.communication * weights.communication
  )
}

export function shouldIncreaseDifficulty(score: number): boolean {
  return score > 7
}

export function shouldDecreaseDifficulty(score: number): boolean {
  return score < 4
}

export function adjustDifficultyLevel(currentLevel: number, score: number): number {
  if (shouldIncreaseDifficulty(score)) {
    return Math.min(currentLevel + 1, 10)
  }
  if (shouldDecreaseDifficulty(score)) {
    return Math.max(currentLevel - 1, 1)
  }
  return currentLevel
}