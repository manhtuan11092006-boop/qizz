"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, GamepadIcon, CheckCircle, XCircle, Shuffle, Target } from "lucide-react"
import { vocabularyData } from "@/data/vocabulary"
import { useProgress } from "@/hooks/use-progress"

interface GamesSectionProps {
  onBack: () => void
}

type GameType = "gap-fill" | "matching" | "taboo"

export default function GamesSection({ onBack }: GamesSectionProps) {
  const [currentGame, setCurrentGame] = useState<GameType | null>(null)
  const { progress, gameProgress, averageGameScore, addGameScore } = useProgress()

  const games = [
    {
      id: "gap-fill" as GameType,
      title: "Gap-Fill Stories",
      description: "Complete stories by filling in the missing anger expressions",
      icon: Target,
      color: "bg-primary",
    },
    {
      id: "matching" as GameType,
      title: "Expression Matching",
      description: "Match expressions with their correct definitions",
      icon: Shuffle,
      color: "bg-secondary",
    },
    {
      id: "taboo" as GameType,
      title: "Taboo Challenge",
      description: "Describe expressions without using the forbidden words",
      icon: GamepadIcon,
      color: "bg-accent",
    },
  ]

  const handleGameComplete = (points: number) => {
    addGameScore(points)
    setCurrentGame(null)
  }

  if (currentGame === "gap-fill") {
    return <GapFillGame onBack={() => setCurrentGame(null)} onComplete={handleGameComplete} />
  }

  if (currentGame === "matching") {
    return <MatchingGame onBack={() => setCurrentGame(null)} onComplete={handleGameComplete} />
  }

  if (currentGame === "taboo") {
    return <TabooGame onBack={() => setCurrentGame(null)} onComplete={handleGameComplete} />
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
            <h1 className="text-3xl font-bold text-primary">Interactive Games</h1>
            <p className="text-muted-foreground">Practice expressions through fun activities</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{averageGameScore}</div>
            <div className="text-sm text-muted-foreground">Avg Score</div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {games.map((game) => {
            const Icon = game.icon
            return (
              <Card key={game.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className={`p-4 rounded-xl ${game.color} text-white w-fit mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{game.title}</CardTitle>
                  <CardDescription className="text-pretty">{game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full font-semibold" onClick={() => setCurrentGame(game.id)}>
                    Play Game
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mt-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary">{progress.gamesCompleted}</div>
              <div className="text-sm text-muted-foreground">Games Completed</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-secondary">{averageGameScore}</div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function GapFillGame({ onBack, onComplete }: { onBack: () => void; onComplete: (points: number) => void }) {
  const [currentStory, setCurrentStory] = useState(0)
  const [userAnswers, setUserAnswers] = useState<string[]>(["", "", ""])
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  const stories = [
    {
      text: "When Sarah saw her car had been scratched, she completely _____ and started shouting at everyone nearby. Her friend tried to help her _____ by suggesting they take deep breaths together. Later, she realized she should just _____ instead of getting so upset over something minor.",
      answers: ["lost her temper", "calm down", "let it go"],
      blanks: 3,
    },
    {
      text: "My boss is quite _____ and tends to _____ whenever there's a problem with deadlines. I've learned it's better to _____ when he gets angry rather than argue back.",
      answers: ["hot-tempered", "blow his top", "hold it in"],
      blanks: 3,
    },
  ]

  const currentStoryData = stories[currentStory]

  const checkAnswers = () => {
    let correct = 0
    userAnswers.forEach((answer, index) => {
      if (answer.toLowerCase().trim() === currentStoryData.answers[index].toLowerCase()) {
        correct++
      }
    })
    setScore(correct * 10)
    setShowResults(true)
  }

  const nextStory = () => {
    if (currentStory < stories.length - 1) {
      setCurrentStory(currentStory + 1)
      setUserAnswers(["", "", ""])
      setShowResults(false)
      setScore(0)
    } else {
      onComplete(score)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Games
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-primary">Gap-Fill Story</h1>
            <p className="text-muted-foreground">Fill in the blanks with appropriate expressions</p>
          </div>
          <Badge variant="secondary">
            Story {currentStory + 1} of {stories.length}
          </Badge>
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Complete the Story</CardTitle>
            <CardDescription>Fill in the blanks with the most appropriate anger-related expressions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-lg leading-relaxed">
              {currentStoryData.text.split("_____").map((part, index) => (
                <span key={index}>
                  {part}
                  {index < currentStoryData.blanks && (
                    <Input
                      className="inline-block w-48 mx-2"
                      placeholder={`Answer ${index + 1}`}
                      value={userAnswers[index]}
                      onChange={(e) => {
                        const newAnswers = [...userAnswers]
                        newAnswers[index] = e.target.value
                        setUserAnswers(newAnswers)
                      }}
                      disabled={showResults}
                    />
                  )}
                </span>
              ))}
            </div>

            {showResults && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Results:</h3>
                {userAnswers.map((answer, index) => {
                  const isCorrect = answer.toLowerCase().trim() === currentStoryData.answers[index].toLowerCase()
                  return (
                    <div key={index} className="flex items-center gap-3">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                      <span>
                        Blank {index + 1}: <strong>{currentStoryData.answers[index]}</strong>
                        {!isCorrect && answer && <span className="text-muted-foreground"> (You wrote: {answer})</span>}
                      </span>
                    </div>
                  )
                })}
                <div className="text-xl font-semibold text-primary">Score: {score} points</div>
              </div>
            )}

            <div className="flex justify-between">
              {!showResults ? (
                <Button onClick={checkAnswers} className="ml-auto">
                  Check Answers
                </Button>
              ) : (
                <Button onClick={nextStory} className="ml-auto">
                  {currentStory < stories.length - 1 ? "Next Story" : "Complete Game"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function MatchingGame({ onBack, onComplete }: { onBack: () => void; onComplete: (points: number) => void }) {
  const [selectedExpression, setSelectedExpression] = useState<string | null>(null)
  const [selectedDefinition, setSelectedDefinition] = useState<string | null>(null)
  const [matches, setMatches] = useState<Set<string>>(new Set())
  const [score, setScore] = useState(0)

  const gameData = vocabularyData.angerExpressions.slice(0, 6).map((item) => ({
    expression: item.expression,
    definition: item.definition,
  }))

  const shuffledDefinitions = [...gameData.map((item) => item.definition)].sort(() => Math.random() - 0.5)

  const handleExpressionClick = (expression: string) => {
    if (matches.has(expression)) return
    setSelectedExpression(expression)

    if (selectedDefinition) {
      checkMatch(expression, selectedDefinition)
    }
  }

  const handleDefinitionClick = (definition: string) => {
    if (matches.has(definition)) return
    setSelectedDefinition(definition)

    if (selectedExpression) {
      checkMatch(selectedExpression, definition)
    }
  }

  const checkMatch = (expression: string, definition: string) => {
    const correctMatch = gameData.find((item) => item.expression === expression)?.definition === definition

    if (correctMatch) {
      setMatches(new Set([...matches, expression, definition]))
      setScore(score + 10)
    }

    setSelectedExpression(null)
    setSelectedDefinition(null)
  }

  const isComplete = matches.size === gameData.length * 2

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Games
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-primary">Expression Matching</h1>
            <p className="text-muted-foreground">Match expressions with their definitions</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{score}</div>
            <div className="text-sm text-muted-foreground">Score</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Expressions */}
          <Card>
            <CardHeader>
              <CardTitle>Expressions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {gameData.map((item) => (
                <Button
                  key={item.expression}
                  variant={
                    matches.has(item.expression)
                      ? "default"
                      : selectedExpression === item.expression
                        ? "secondary"
                        : "outline"
                  }
                  className="w-full justify-start text-left h-auto p-4"
                  onClick={() => handleExpressionClick(item.expression)}
                  disabled={matches.has(item.expression)}
                >
                  {item.expression}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Definitions */}
          <Card>
            <CardHeader>
              <CardTitle>Definitions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {shuffledDefinitions.map((definition, index) => (
                <Button
                  key={index}
                  variant={
                    matches.has(definition) ? "default" : selectedDefinition === definition ? "secondary" : "outline"
                  }
                  className="w-full justify-start text-left h-auto p-4"
                  onClick={() => handleDefinitionClick(definition)}
                  disabled={matches.has(definition)}
                >
                  <span className="text-pretty">{definition}</span>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {isComplete && (
          <Card className="max-w-md mx-auto mt-8 text-center">
            <CardContent className="pt-6">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Congratulations!</h3>
              <p className="text-muted-foreground mb-4">You matched all expressions correctly!</p>
              <p className="text-2xl font-bold text-primary mb-4">Final Score: {score} points</p>
              <Button onClick={() => onComplete(score)}>Complete Game</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function TabooGame({ onBack, onComplete }: { onBack: () => void; onComplete: (points: number) => void }) {
  const [currentCard, setCurrentCard] = useState(0)
  const [score, setScore] = useState(0)

  const tabooCards = [
    {
      word: "hot-tempered",
      forbidden: ["angry", "mad", "temper", "quick", "easily"],
    },
    {
      word: "lose one's cool",
      forbidden: ["angry", "calm", "control", "lose", "temper"],
    },
    {
      word: "blow one's top",
      forbidden: ["angry", "explode", "mad", "top", "blow"],
    },
    {
      word: "calm down",
      forbidden: ["relax", "quiet", "peaceful", "cool", "chill"],
    },
    {
      word: "let it go",
      forbidden: ["forget", "ignore", "release", "dismiss", "drop"],
    },
  ]

  const currentCardData = tabooCards[currentCard]

  const handleCorrect = () => {
    setScore(score + 10)
    nextCard()
  }

  const handleSkip = () => {
    nextCard()
  }

  const nextCard = () => {
    if (currentCard < tabooCards.length - 1) {
      setCurrentCard(currentCard + 1)
    } else {
      onComplete(score)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Games
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-primary">Taboo Challenge</h1>
            <p className="text-muted-foreground">Describe the word without using forbidden words</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{score}</div>
            <div className="text-sm text-muted-foreground">Score</div>
          </div>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <Badge variant="secondary" className="w-fit mx-auto mb-2">
              Card {currentCard + 1} of {tabooCards.length}
            </Badge>
            <CardTitle className="text-4xl text-primary mb-4">{currentCardData.word}</CardTitle>
            <CardDescription>Describe this expression without using any of the forbidden words below</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-3 text-destructive">Forbidden Words:</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {currentCardData.forbidden.map((word, index) => (
                  <Badge key={index} variant="destructive" className="text-sm">
                    {word}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={handleCorrect} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Got It! (+10 points)
              </Button>
              <Button variant="outline" onClick={handleSkip} className="flex items-center gap-2 bg-transparent">
                <XCircle className="h-4 w-4" />
                Skip
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Try to help your partner guess "{currentCardData.word}" without saying any forbidden words!
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
