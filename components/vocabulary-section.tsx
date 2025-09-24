"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, Volume2, CheckCircle, BookOpen, ArrowLeft } from "lucide-react"
import { vocabularyData } from "@/data/vocabulary"
import { useProgress } from "@/hooks/use-progress"

interface VocabularySectionProps {
  onBack: () => void
}

export default function VocabularySection({ onBack }: VocabularySectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showDefinition, setShowDefinition] = useState(false)
  const { progress, vocabularyProgress, markVocabularyLearned, unmarkVocabularyLearned } = useProgress()

  const currentExpression = vocabularyData.angerExpressions[currentIndex]
  const totalExpressions = vocabularyData.angerExpressions.length
  const isLearned = progress.vocabularyLearned.has(currentIndex)

  const handleNext = () => {
    if (currentIndex < totalExpressions - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowDefinition(false)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setShowDefinition(false)
    }
  }

  const handleMarkLearned = () => {
    if (isLearned) {
      unmarkVocabularyLearned(currentIndex)
    } else {
      markVocabularyLearned(currentIndex)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-primary">Vocabulary Learning</h1>
            <p className="text-muted-foreground">Master anger-related expressions</p>
          </div>
        </div>

        {/* Progress Section */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Learning Progress
                </CardTitle>
                <CardDescription>
                  {progress.vocabularyLearned.size} of {totalExpressions} expressions learned
                </CardDescription>
              </div>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {Math.round(vocabularyProgress)}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={vocabularyProgress} className="h-3" />
          </CardContent>
        </Card>

        {/* Main Learning Card */}
        <div className="max-w-4xl mx-auto">
          <Card className="mb-6 min-h-[400px]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">
                  {currentIndex + 1} of {totalExpressions}
                </Badge>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={isLearned ? "default" : "outline"}
                    size="sm"
                    onClick={handleMarkLearned}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    {isLearned ? "Learned" : "Mark as Learned"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Expression */}
              <div className="text-center">
                <h2 className="text-4xl font-bold text-primary mb-2">{currentExpression.expression}</h2>
                <p className="text-lg text-muted-foreground">{currentExpression.type}</p>
              </div>

              {/* Definition Toggle */}
              <div className="text-center">
                <Button variant="secondary" onClick={() => setShowDefinition(!showDefinition)} className="mb-4">
                  {showDefinition ? "Hide Definition" : "Show Definition"}
                </Button>

                {showDefinition && (
                  <div className="space-y-4 animate-in fade-in-50 duration-300">
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <p className="text-lg text-pretty">
                          <strong>Definition:</strong> {currentExpression.definition}
                        </p>
                      </CardContent>
                    </Card>

                    {currentExpression.example && (
                      <Card className="bg-accent/10 border-accent/20">
                        <CardContent className="pt-6">
                          <p className="text-lg text-pretty">
                            <strong>Example:</strong> "{currentExpression.example}"
                          </p>
                        </CardContent>
                      </Card>
                    )}

                    {currentExpression.usage && (
                      <Card className="bg-secondary/10 border-secondary/20">
                        <CardContent className="pt-6">
                          <p className="text-lg text-pretty">
                            <strong>Usage:</strong> {currentExpression.usage}
                          </p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="flex items-center gap-2 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalExpressions) }, (_, i) => {
                const index = Math.max(0, Math.min(currentIndex - 2 + i, totalExpressions - 5 + i))
                const isCurrentLearned = progress.vocabularyLearned.has(index)
                return (
                  <Button
                    key={index}
                    variant={index === currentIndex ? "default" : isCurrentLearned ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => {
                      setCurrentIndex(index)
                      setShowDefinition(false)
                    }}
                    className="w-10 h-10 relative"
                  >
                    {index + 1}
                    {isCurrentLearned && index !== currentIndex && (
                      <CheckCircle className="h-3 w-3 absolute -top-1 -right-1 text-green-500" />
                    )}
                  </Button>
                )
              })}
            </div>

            <Button
              variant="outline"
              onClick={handleNext}
              disabled={currentIndex === totalExpressions - 1}
              className="flex items-center gap-2 bg-transparent"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
