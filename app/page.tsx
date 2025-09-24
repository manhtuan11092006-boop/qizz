"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, GamepadIcon, Trophy, Target, Flame, Brain, Zap } from "lucide-react"
import VocabularySection from "@/components/vocabulary-section"
import GamesSection from "@/components/games-section"
import QuizSection from "@/components/quiz-section"
import { useProgress } from "@/hooks/use-progress"

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState<"dashboard" | "vocabulary" | "games" | "quiz">("dashboard")
  const { progress, vocabularyProgress, gameProgress, bestQuizScore, averageGameScore } = useProgress()

  if (currentSection === "vocabulary") {
    return <VocabularySection onBack={() => setCurrentSection("dashboard")} />
  }

  if (currentSection === "games") {
    return <GamesSection onBack={() => setCurrentSection("dashboard")} />
  }

  if (currentSection === "quiz") {
    return <QuizSection onBack={() => setCurrentSection("dashboard")} />
  }

  const activities = [
    {
      id: "vocabulary",
      title: "Learn Vocabulary",
      description: "Master anger-related expressions with definitions and examples",
      icon: BookOpen,
      color: "bg-primary",
      progress: progress.vocabularyLearned.size,
      total: 13,
    },
    {
      id: "games",
      title: "Interactive Games",
      description: "Practice with gap-fill stories and matching exercises",
      icon: GamepadIcon,
      color: "bg-secondary",
      progress: progress.gamesCompleted,
      total: 8,
    },
    {
      id: "quiz",
      title: "Knowledge Quiz",
      description: "Test your understanding with challenging questions",
      icon: Trophy,
      color: "bg-accent",
      progress: progress.quizAttempts.length,
      total: 15,
    },
  ]

  const stats = [
    { label: "Expressions Learned", value: progress.vocabularyLearned.size, max: 13, icon: Target },
    { label: "Games Completed", value: progress.gamesCompleted, max: 8, icon: Flame },
    { label: "Best Quiz Score", value: bestQuizScore, max: 100, icon: Brain },
    { label: "Streak Days", value: progress.streakDays, max: 30, icon: Zap },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-balance mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Anger Expressions Mastery
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Learn to express and manage anger in English with interactive lessons, games, and quizzes
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center mb-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  <Progress value={(stat.value / stat.max) * 100} className="mt-2 h-2" />
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Activity Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <Card
                key={activity.id}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-3 rounded-xl ${activity.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="ml-auto">
                      {activity.progress}/{activity.total}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{activity.title}</CardTitle>
                  <CardDescription className="text-pretty">{activity.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={(activity.progress / activity.total) * 100} className="mb-4 h-2" />
                  <Button className="w-full font-semibold" onClick={() => setCurrentSection(activity.id as any)}>
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Featured Learning Tip */}
        <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Today's Learning Tip
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-pretty">
              <strong>Hot-tempered</strong> describes someone who gets angry very easily and quickly. Example: "My boss
              is quite hot-tempered, so I try to approach him carefully when he's stressed."
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
