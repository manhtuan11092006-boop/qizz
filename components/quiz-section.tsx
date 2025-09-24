"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Trophy, CheckCircle, XCircle, Clock, Target } from "lucide-react"
import { useProgress } from "@/hooks/use-progress"

interface QuizSectionProps {
  onBack: () => void
}

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export default function QuizSection({ onBack }: QuizSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [userAnswers, setUserAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [quizStarted, setQuizStarted] = useState(false)
  const { progress, bestQuizScore, addQuizAttempt } = useProgress()

  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "What does 'hot-tempered' mean?",
      options: [
        "Someone who feels physically warm",
        "Someone who gets angry easily",
        "Someone who likes spicy food",
        "Someone who works in hot conditions",
      ],
      correctAnswer: 1,
      explanation: "Hot-tempered describes someone who has a tendency to get angry easily and quickly.",
    },
    {
      id: 2,
      question: "Which expression means 'to suddenly become very angry'?",
      options: ["calm down", "let it go", "lose one's cool", "hold it in"],
      correctAnswer: 2,
      explanation: "To lose one's cool means to suddenly become very angry and lose control of your emotions.",
    },
    {
      id: 3,
      question: "What does 'blow one's top' refer to?",
      options: [
        "To remove a hat",
        "To lose one's temper explosively",
        "To reach the highest point",
        "To make a loud noise",
      ],
      correctAnswer: 1,
      explanation:
        "Blow one's top is an idiom meaning to lose one's temper in an explosive, dramatic way, like a volcano erupting.",
    },
    {
      id: 4,
      question: "Which of these is a healthy way to deal with anger?",
      options: ["hold it in", "go ballistic", "let off steam", "throw a fit"],
      correctAnswer: 2,
      explanation:
        "Let off steam means to get rid of your anger in a way that doesn't harm anyone, like through exercise or talking.",
    },
    {
      id: 5,
      question: "What does 'let it go' mean in the context of anger management?",
      options: [
        "To physically release something",
        "To decide not to be bothered by something",
        "To tell someone off",
        "To become more angry",
      ],
      correctAnswer: 1,
      explanation: "Let it go means to decide not to be bothered by something and to move on without holding grudges.",
    },
    {
      id: 6,
      question: "If someone 'hits the roof', they are:",
      options: ["Doing construction work", "Jumping very high", "Becoming suddenly very angry", "Cleaning the house"],
      correctAnswer: 2,
      explanation:
        "Hit the roof is an idiom meaning to suddenly become very angry, as if your anger shot up to the ceiling.",
    },
    {
      id: 7,
      question: "What does it mean to 'vent' about something?",
      options: [
        "To open a window",
        "To talk with someone you trust to express your anger",
        "To hold your feelings inside",
        "To become more angry",
      ],
      correctAnswer: 1,
      explanation:
        "To vent means to talk with someone you trust in order to express and release your anger or frustration.",
    },
    {
      id: 8,
      question: "Which expression describes attacking someone verbally?",
      options: ["calm down", "tell someone off", "let off steam", "shrug it off"],
      correctAnswer: 1,
      explanation:
        "To tell someone off means to attack them verbally, usually by scolding or criticizing them angrily.",
    },
    {
      id: 9,
      question: "What does 'go ballistic' mean?",
      options: ["To play with a ball", "To become irrationally angry", "To study physics", "To launch a rocket"],
      correctAnswer: 1,
      explanation:
        "Go ballistic means to suddenly become irrationally angry. The term comes from ballistic missiles that launch explosively.",
    },
    {
      id: 10,
      question: "Which is the best strategy when someone is hot-tempered?",
      options: [
        "Argue back immediately",
        "Approach them carefully and calmly",
        "Ignore them completely",
        "Make jokes about their anger",
      ],
      correctAnswer: 1,
      explanation:
        "When dealing with hot-tempered people, it's best to approach them carefully and calmly to avoid escalating the situation.",
    },
  ]

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (quizStarted && timeLeft > 0 && !showResults) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0 && !showResults) {
      handleFinishQuiz()
    }
    return () => clearTimeout(timer)
  }, [timeLeft, quizStarted, showResults])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartQuiz = () => {
    setQuizStarted(true)
    setTimeLeft(300)
  }

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(value)
  }

  const handleNextQuestion = () => {
    const answerIndex = Number.parseInt(selectedAnswer)
    const newAnswers = [...userAnswers]
    newAnswers[currentQuestion] = answerIndex
    setUserAnswers(newAnswers)

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer("")
    } else {
      handleFinishQuiz()
    }
  }

  const handleFinishQuiz = () => {
    const score = calculateScore()
    addQuizAttempt(score, quizQuestions.length)
    setShowResults(true)
  }

  const calculateScore = () => {
    let correct = 0
    userAnswers.forEach((answer, index) => {
      if (answer === quizQuestions[index].correctAnswer) {
        correct++
      }
    })
    return correct
  }

  const getScorePercentage = () => {
    return Math.round((calculateScore() / quizQuestions.length) * 100)
  }

  const getScoreColor = () => {
    const percentage = getScorePercentage()
    if (percentage >= 80) return "text-green-600"
    if (percentage >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-primary">Knowledge Quiz</h1>
              <p className="text-muted-foreground">Test your understanding of anger expressions</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{bestQuizScore}%</div>
              <div className="text-sm text-muted-foreground">Best Score</div>
            </div>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">Ready for the Challenge?</CardTitle>
              <CardDescription>Test your knowledge of anger-related expressions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{quizQuestions.length}</div>
                  <div className="text-sm text-muted-foreground">Questions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary">5:00</div>
                  <div className="text-sm text-muted-foreground">Time Limit</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">{progress.quizAttempts.length}</div>
                  <div className="text-sm text-muted-foreground">Attempts</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Quiz Instructions:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Answer all {quizQuestions.length} questions within 5 minutes</li>
                  <li>• Each question has 4 multiple choice options</li>
                  <li>• You can't go back to previous questions</li>
                  <li>• Your score will be calculated at the end</li>
                </ul>
              </div>

              <Button onClick={handleStartQuiz} className="w-full text-lg py-6">
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (showResults) {
    const score = calculateScore()
    const percentage = getScorePercentage()

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-primary">Quiz Results</h1>
              <p className="text-muted-foreground">See how well you did!</p>
            </div>
          </div>

          <Card className="max-w-4xl mx-auto mb-8">
            <CardHeader className="text-center">
              <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
              <div className={`text-4xl font-bold ${getScoreColor()}`}>
                {score}/{quizQuestions.length} ({percentage}%)
              </div>
              {percentage > bestQuizScore && (
                <Badge variant="secondary" className="mt-2">
                  New Best Score!
                </Badge>
              )}
            </CardHeader>
            <CardContent>
              <Progress value={percentage} className="h-4 mb-6" />
              <div className="text-center">
                {percentage >= 80 && (
                  <p className="text-green-600 font-semibold">Excellent work! You've mastered these expressions!</p>
                )}
                {percentage >= 60 && percentage < 80 && (
                  <p className="text-yellow-600 font-semibold">Good job! Keep practicing to improve further.</p>
                )}
                {percentage < 60 && (
                  <p className="text-red-600 font-semibold">
                    Keep studying! Review the vocabulary section and try again.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle>Detailed Results</CardTitle>
              <CardDescription>Review your answers and learn from explanations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {quizQuestions.map((question, index) => {
                const userAnswer = userAnswers[index]
                const isCorrect = userAnswer === question.correctAnswer

                return (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2">
                          Question {index + 1}: {question.question}
                        </h4>
                        <div className="space-y-1 text-sm">
                          <p>
                            <strong>Your answer:</strong>{" "}
                            <span className={isCorrect ? "text-green-600" : "text-red-600"}>
                              {question.options[userAnswer] || "No answer"}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p>
                              <strong>Correct answer:</strong>{" "}
                              <span className="text-green-600">{question.options[question.correctAnswer]}</span>
                            </p>
                          )}
                          <p className="text-muted-foreground">
                            <strong>Explanation:</strong> {question.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const currentQuestionData = quizQuestions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-primary">Knowledge Quiz</h1>
            <p className="text-muted-foreground">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Clock className="h-5 w-5" />
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-muted-foreground">Time remaining</div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <Badge variant="secondary">
                  Question {currentQuestion + 1}/{quizQuestions.length}
                </Badge>
                <Progress value={((currentQuestion + 1) / quizQuestions.length) * 100} className="w-32 h-2" />
              </div>
              <CardTitle className="text-xl text-pretty">{currentQuestionData.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
                {currentQuestionData.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-pretty">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex justify-between">
                <div className="text-sm text-muted-foreground">Select an answer to continue</div>
                <Button onClick={handleNextQuestion} disabled={!selectedAnswer} className="flex items-center gap-2">
                  {currentQuestion === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question"}
                  <Target className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
