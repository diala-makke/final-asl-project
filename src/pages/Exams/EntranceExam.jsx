import { useState, useEffect } from "react"
import {  AnimatePresence } from "framer-motion"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"
import { Clock, CheckCircle, ArrowRight, ArrowLeft, BookOpen, Award, Target, Users } from "lucide-react"
import { useNavigate } from "react-router-dom"

const EntranceExam = () => {

    
   const navigate = useNavigate() 
  const [currentScreen, setCurrentScreen] = useState("welcome") // welcome, exam, results
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(1800) // 30 minutes
  const [examStarted, setExamStarted] = useState(false)
  const [userLevel, setUserLevel] = useState(null)
  const [score, setScore] = useState(0)

  // Exam questions data
  const examQuestions = [
    {
      id: 1,
      question: "What role does facial expression play in sign language?",
      type: "image",
      media: "/placeholder.svg?height=200&width=300",
      options: [
        { id: "a", text: "Nothing" },
        { id: "b", text: "Shows emotion and tone" },
        { id: "c", text: "Makes signs prettier" },
        { id: "d", text: "Only used in acting" },
      ],
      correctAnswer: "b",
    },
    {
      id: 2,
      question: "What does this sign mean?",
      type: "image",
      media: "/placeholder.svg?height=200&width=300",
      options: [
        { id: "a", text: "Hello" },
        { id: "b", text: "Thank you" },
        { id: "c", text: "Sorry" },
        { id: "d", text: "Please" },
      ],
      correctAnswer: "a",
    },
    {
      id: 3,
      question: "What does this sign represent?",
      type: "image",
      media: "/placeholder.svg?height=200&width=300",
      options: [
        { id: "a", text: "Me" },
        { id: "b", text: "You" },
        { id: "c", text: "Sorry" },
        { id: "d", text: "Good" },
      ],
      correctAnswer: "a",
    },
    {
      id: 4,
      question: 'Choose the correct sign for "Thank you":',
      type: "multiple-images",
      options: [
        { id: "a", text: "Option A", image: "/placeholder.svg?height=150&width=150" },
        { id: "b", text: "Option B", image: "/placeholder.svg?height=150&width=150" },
        { id: "c", text: "Option C", image: "/placeholder.svg?height=150&width=150" },
        { id: "d", text: "Option D", image: "/placeholder.svg?height=150&width=150" },
      ],
      correctAnswer: "b",
    },
    {
      id: 5,
      question: "What does this sign mean?",
      type: "image",
      media: "/placeholder.svg?height=200&width=300",
      options: [
        { id: "a", text: "Rock on" },
        { id: "b", text: "I love you" },
        { id: "c", text: "Cool" },
        { id: "d", text: "Please" },
      ],
      correctAnswer: "b",
    },
    {
      id: 6,
      question: "Which of these is a grammatically correct sentence in ASL?",
      type: "text",
      options: [
        { id: "a", text: "I am hungry now" },
        { id: "b", text: "Now I hungry" },
        { id: "c", text: "Hungry I now" },
        { id: "d", text: "I now am hungry" },
      ],
      correctAnswer: "b",
    },
    {
      id: 7,
      question: 'Choose the correct order: "Tomorrow I go school" in ASL is signed as:',
      type: "text",
      options: [
        { id: "a", text: "I go school tomorrow" },
        { id: "b", text: "Tomorrow go I school" },
        { id: "c", text: "Tomorrow I go school" },
        { id: "d", text: "Go tomorrow school I" },
      ],
      correctAnswer: "c",
    },
    {
      id: 8,
      question: "What does this sign represent?",
      type: "video",
      media: "https://www.youtube.com/embed/CCODxpZmcJ0?start=0&end=5&rel=0",
      options: [
        { id: "a", text: "I love mom" },
        { id: "b", text: "I brush my teeth" },
        { id: "c", text: "I go to school" },
        { id: "d", text: "I eat breakfast" },
      ],
      correctAnswer: "d",
    },
    {
      id: 9,
      question: "What does this sign represent?",
      type: "video",
      media: "https://www.youtube.com/embed/CCODxpZmcJ0?start=10&end=15&rel=0",
      options: [
        { id: "a", text: "I pack my bag" },
        { id: "b", text: "I hold my pen" },
        { id: "c", text: "I organize my stuff" },
        { id: "d", text: "I do my homework" },
      ],
      correctAnswer: "a",
    },
    {
      id: 10,
      question: "What does this sign represent?",
      type: "video",
      media: "https://www.youtube.com/embed/CCODxpZmcJ0?start=15&end=20&rel=0",
      options: [
        { id: "a", text: "I go to market" },
        { id: "b", text: "I go to work" },
        { id: "c", text: "I go shopping" },
        { id: "d", text: "I go walking" },
      ],
      correctAnswer: "b",
    },
    {
      id: 11,
      question: "What does this sign represent?",
      type: "video",
      media: "https://www.youtube.com/embed/CCODxpZmcJ0?start=20&end=25&rel=0",
      options: [
        { id: "a", text: "I cook dinner" },
        { id: "b", text: "I cut vegetables" },
        { id: "c", text: "I wash the dishes" },
        { id: "d", text: "I fold laundry" },
      ],
      correctAnswer: "a",
    },
    {
      id: 12,
      question: "What does this sign represent?",
      type: "video",
      media: "https://www.youtube.com/embed/CCODxpZmcJ0?start=5&end=10&rel=0",
      options: [
        { id: "a", text: "I comb my hair" },
        { id: "b", text: "I braid my hair" },
        { id: "c", text: "I brush my teeth" },
        { id: "d", text: "I wash my face" },
      ],
      correctAnswer: "c",
    },
  ]

  // Timer effect
  useEffect(() => {
    let interval = null
    if (examStarted && timeRemaining > 0 && currentScreen === "exam") {
      interval = setInterval(() => {
        setTimeRemaining((time) => time - 1)
      }, 1000)
    } else if (timeRemaining === 0) {
      handleSubmitExam()
    }
    return () => clearInterval(interval)
  }, [examStarted, timeRemaining, currentScreen])

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Calculate score and determine level
  const calculateResults = () => {
    let correctAnswers = 0
    examQuestions.forEach((question) => {
      if (answers[question.id] === question.correctAnswer) {
        correctAnswers++
      }
    })

    const percentage = (correctAnswers / examQuestions.length) * 100
    setScore(percentage)

    // Determine level based on grade/score
    if (percentage >= 85) {
      setUserLevel("Advanced")
    } else if (percentage >= 70) {
      setUserLevel("Intermediate")
    } else if (percentage >= 50) {
      setUserLevel("Beginner")
    } else {
      setUserLevel("Foundation")
    }
  }

  const handleAnswerSelect = (questionId, answerId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < examQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleSubmitExam = () => {
    calculateResults()
    setCurrentScreen("results")
  }

  const startExam = () => {
    setExamStarted(true)
    setCurrentScreen("exam")
  }

  const renderMedia = (question) => {
    switch (question.type) {
      case "image":
        return (
          <div className="mb-6 flex justify-center">
            <img
              src={question.media || "/placeholder.svg"}
              alt="Sign language demonstration"
              className="rounded-xl shadow-lg max-w-sm w-full h-48 object-cover border-2 border-gray-200"
            />
          </div>
        )
      case "video":
        return (
          <div className="mb-6 flex justify-center">
            <iframe
              width="300"
              height="200"
              src={question.media}
              frameBorder="0"
              allowFullScreen
              className="rounded-xl shadow-lg border-2 border-gray-200"
            ></iframe>
          </div>
        )
      case "multiple-images":
        return null // Images will be shown with options
      default:
        return null
    }
  }

  const renderOptions = (question) => {
    if (question.type === "multiple-images") {
      return (
        <div className="grid grid-cols-2 gap-4">
          {question.options.map((option) => (
            <motion.button
              key={option.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswerSelect(question.id, option.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                answers[question.id] === option.id
                  ? "border-purple-500 bg-purple-50"
                  : "border-gray-200 hover:border-purple-300"
              }`}
            >
              <img
                src={option.image || "/placeholder.svg"}
                alt={option.text}
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <span className="text-sm font-medium">{option.text}</span>
            </motion.button>
          ))}
        </div>
      )
    }

    return (
      <div className="space-y-3">
        {question.options.map((option) => (
          <motion.button
            key={option.id}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => handleAnswerSelect(question.id, option.id)}
            className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
              answers[question.id] === option.id
                ? "border-purple-500 bg-purple-50 text-purple-700"
                : "border-gray-200 hover:border-purple-300 hover:bg-gray-50"
            }`}
          >
            <span className="font-medium mr-3 text-purple-600">{option.id.toUpperCase()})</span>
            {option.text}
          </motion.button>
        ))}
      </div>
    )
  }

  // Welcome Screen
  if (currentScreen === "welcome") {
    return (
      <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-yellow-200/30 to-orange-200/30 rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl mb-6">
                <BookOpen className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">LSL Entrance Examination</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Welcome to the Lebanese Sign Language proficiency assessment. This exam will help us determine your
                current skill level and create a personalized learning path.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-purple-50 rounded-2xl">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Duration</h3>
                <p className="text-gray-600">30 minutes</p>
              </div>
              <div className="text-center p-6 bg-pink-50 rounded-2xl">
                <Target className="h-8 w-8 text-pink-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Questions</h3>
                <p className="text-gray-600">{examQuestions.length} questions</p>
              </div>
              <div className="text-center p-6 bg-yellow-50 rounded-2xl">
                <Award className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Levels</h3>
                <p className="text-gray-600">Beginner to Advanced</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Exam Instructions
              </h3>
              <ul className="text-blue-700 space-y-2">
                <li>• Read each question carefully before selecting your answer</li>
                <li>• You can navigate between questions using the Previous/Next buttons</li>
                <li>• Some questions include images or videos - make sure to view them completely</li>
                <li>• You can change your answers before submitting the exam</li>
                <li>• The exam will auto-submit when time expires</li>
                <li>• Your level will be determined based on your overall performance</li>
              </ul>
            </div>

            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startExam}
                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
              >
                Start Examination
                <ArrowRight className="ml-2 h-6 w-6" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // Exam Screen
  if (currentScreen === "exam") {
    const currentQ = examQuestions[currentQuestion]
    const progress = ((currentQuestion + 1) / examQuestions.length) * 100

    return (
      <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50">
        {/* Header with timer and progress */}
        <div className="bg-white/80 backdrop-blur-lg border-b border-white/50 sticky top-16 z-40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {examQuestions.length}
                </span>
                <div className="w-48 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-purple-600">
                <Clock className="h-5 w-5" />
                <span className="font-mono font-semibold">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8"
            >
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Question {currentQuestion + 1}
                  </span>
                  <span className="text-sm text-gray-500">
                    {Object.keys(answers).length} of {examQuestions.length} answered
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">{currentQ.question}</h2>
              </div>

              {renderMedia(currentQ)}
              {renderOptions(currentQ)}

              <div className="flex justify-between mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestion === 0}
                  className="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Previous
                </motion.button>

                {currentQuestion === examQuestions.length - 1 ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitExam}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    Submit Exam
                    <CheckCircle className="ml-2 h-5 w-5" />
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNextQuestion}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    Next
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    )
  }

  // Results Screen
  if (currentScreen === "results") {
    const getLevelColor = (level) => {
      switch (level) {
        case "Advanced":
          return "from-green-600 to-emerald-500"
        case "Intermediate":
          return "from-blue-600 to-cyan-500"
        case "Beginner":
          return "from-yellow-600 to-orange-500"
        case "Foundation":
          return "from-purple-600 to-pink-500"
        default:
          return "from-gray-600 to-gray-500"
      }
    }

    const getLevelDescription = (level) => {
      switch (level) {
        case "Advanced":
          return "Outstanding performance! (85%+) You have mastered Lebanese Sign Language fundamentals and are ready for advanced concepts and complex conversations."
        case "Intermediate":
          return "Great work! (70-84%) You have a solid understanding of LSL basics and are ready to expand your vocabulary and grammar skills."
        case "Beginner":
          return "Good start! (50-69%) You have some knowledge of LSL and will benefit from our structured beginner program to build stronger foundations."
        case "Foundation":
          return "Welcome to LSL! (Below 50%) You're just starting your journey. Our foundation program will introduce you to the basics of Lebanese Sign Language step by step."
        default:
          return ""
      }
    }

    return (
      <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-yellow-200/30 to-orange-200/30 rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8 md:p-12 text-center"
          >
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-500 rounded-3xl mb-6">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Exam Completed!</h1>
              <p className="text-xl text-gray-600">Congratulations on completing the LSL entrance examination.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-purple-50 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-purple-600 mb-2">{score.toFixed(1)}%</h3>
                <p className="text-gray-600">Overall Score</p>
              </div>
              <div className="bg-pink-50 rounded-2xl p-6">
                <h3
                  className={`text-2xl font-bold bg-gradient-to-r ${getLevelColor(userLevel)} bg-clip-text text-transparent mb-2`}
                >
                  {userLevel}
                </h3>
                <p className="text-gray-600">Your Level</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
              <p className="text-blue-800 text-lg leading-relaxed">{getLevelDescription(userLevel)}</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
                onClick={() => {
                // Direct user to the DashboardStudent component
                navigate("/student/dashboard");
              }}
              className={`bg-gradient-to-r ${getLevelColor(userLevel)} text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center mx-auto`}
            >
              Start Learning Journey
              <ArrowRight className="ml-2 h-6 w-6" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    )
  }
}

export default EntranceExam
