"use client"

import { useState, useEffect } from "react"

interface ProgressData {
  vocabularyLearned: Set<number>
  gamesCompleted: number
  gameScores: number[]
  quizAttempts: Array<{
    score: number
    percentage: number
    date: string
  }>
  streakDays: number
  lastVisit: string
  totalTimeSpent: number
}

const defaultProgress: ProgressData = {
  vocabularyLearned: new Set(),
  gamesCompleted: 0,
  gameScores: [],
  quizAttempts: [],
  streakDays: 1,
  lastVisit: new Date().toDateString(),
  totalTimeSpent: 0,
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(defaultProgress)

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("anger-expressions-progress")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Convert vocabularyLearned array back to Set
        if (parsed.vocabularyLearned) {
          parsed.vocabularyLearned = new Set(parsed.vocabularyLearned)
        }
        setProgress({ ...defaultProgress, ...parsed })
      } catch (error) {
        console.error("Failed to load progress:", error)
      }
    }

    // Update streak on visit
    updateStreak()
  }, [])

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    const toSave = {
      ...progress,
      vocabularyLearned: Array.from(progress.vocabularyLearned), // Convert Set to array for JSON
    }
    localStorage.setItem("anger-expressions-progress", JSON.stringify(toSave))
  }, [progress])

  const updateStreak = () => {
    const today = new Date().toDateString()
    const lastVisit = progress.lastVisit

    if (lastVisit !== today) {
      const lastVisitDate = new Date(lastVisit)
      const todayDate = new Date(today)
      const daysDiff = Math.floor((todayDate.getTime() - lastVisitDate.getTime()) / (1000 * 60 * 60 * 24))

      setProgress((prev) => ({
        ...prev,
        lastVisit: today,
        streakDays: daysDiff === 1 ? prev.streakDays + 1 : 1, // Continue streak or reset
      }))
    }
  }

  const markVocabularyLearned = (index: number) => {
    setProgress((prev) => ({
      ...prev,
      vocabularyLearned: new Set([...prev.vocabularyLearned, index]),
    }))
  }

  const unmarkVocabularyLearned = (index: number) => {
    setProgress((prev) => {
      const newSet = new Set(prev.vocabularyLearned)
      newSet.delete(index)
      return {
        ...prev,
        vocabularyLearned: newSet,
      }
    })
  }

  const addGameScore = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      gamesCompleted: prev.gamesCompleted + 1,
      gameScores: [...prev.gameScores, score],
    }))
  }

  const addQuizAttempt = (score: number, totalQuestions: number) => {
    const percentage = Math.round((score / totalQuestions) * 100)
    const attempt = {
      score,
      percentage,
      date: new Date().toLocaleDateString(),
    }

    setProgress((prev) => ({
      ...prev,
      quizAttempts: [...prev.quizAttempts, attempt],
    }))
  }

  const addTimeSpent = (minutes: number) => {
    setProgress((prev) => ({
      ...prev,
      totalTimeSpent: prev.totalTimeSpent + minutes,
    }))
  }

  const resetProgress = () => {
    setProgress(defaultProgress)
    localStorage.removeItem("anger-expressions-progress")
  }

  // Computed values
  const vocabularyProgress = (progress.vocabularyLearned.size / 13) * 100 // 13 total expressions
  const gameProgress = (progress.gamesCompleted / 8) * 100 // Assuming 8 total games
  const bestQuizScore =
    progress.quizAttempts.length > 0 ? Math.max(...progress.quizAttempts.map((a) => a.percentage)) : 0
  const averageGameScore =
    progress.gameScores.length > 0
      ? Math.round(progress.gameScores.reduce((a, b) => a + b, 0) / progress.gameScores.length)
      : 0

  return {
    progress,
    vocabularyProgress,
    gameProgress,
    bestQuizScore,
    averageGameScore,
    markVocabularyLearned,
    unmarkVocabularyLearned,
    addGameScore,
    addQuizAttempt,
    addTimeSpent,
    resetProgress,
  }
}
