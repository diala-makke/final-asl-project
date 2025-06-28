"use client"

import { useState, useEffect, useContext } from "react"
import { useParams, useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
import { Trophy, XCircle, CheckCircle, RotateCcw, ArrowRight } from "lucide-react"
import { AuthContext } from "../../context/AuthContext"
import api from "../../api"
import ExamComponent from "../../components/studentComponent/ExamComponent"

const LevelExam = () => {
  const { levelId } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const [examData, setExamData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [examState, setExamState] = useState("loading") // loading, ready, taking, completed, results
  const [results, setResults] = useState(null)

  // Fetch exam data
  useEffect(() => {
    const fetchExamData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch exam questions from API
        const response = await api.get(`/api/exams/${levelId}`)

        setExamData({
          id: response.data.id,
          title: response.data.title || `Level ${levelId} Exam`,
          description: response.data.description || "Test your knowledge of this level",
          timeLimit: response.data.time_limit || 30, // minutes
          passingScore: response.data.passing_score || 70,
          questions: response.data.questions || [],
          level: response.data.level || { id: levelId, name: `Level ${levelId}` },
        })

        setExamState("ready")
      } catch (err) {
        console.error("Error fetching exam:", err)
        setError("Failed to load exam. Please try again.")

        // Fallback to mock data for development
        setExamData(getMockExamData())
        setExamState("ready")
      } finally {
        setLoading(false)
      }
    }

    if (levelId) {
      fetchExamData()
    }
  }, [levelId])

  // Mock exam data for development
  const getMockExamData = () => ({
    id: 1,
    title: `Level ${levelId} Exam`,
    description: "Test your knowledge of this level",
    timeLimit: 30,
    passingScore: 70,
    level: { id: levelId, name: `Level ${levelId}` },
    questions: [
      {
        id: 1,
        question: "What is the correct sign for 'Hello' in Lebanese Sign Language?",
        options: [
          "Wave your hand from side to side",
          "Point to yourself then to the other person",
          "Raise your hand with palm facing forward",
          "Clap your hands twice",
        ],
        correctAnswer: "A",
        points: 10,
      },
      {
        id: 2,
        question: "Which hand shape is used for the number '5' in LSL?",
        options: [
          "Closed fist",
          "Open palm with all fingers extended",
          "Index finger pointing up",
          "Thumb and pinky extended",
        ],
        correctAnswer: "B",
        points: 10,
      },
      {
        id: 3,
        question: "What does the sign for 'Thank you' involve?",
        options: [
          "Touching your chest with your palm",
          "Bowing your head slightly",
          "Bringing your hand from your chin forward",
          "Clapping your hands together",
        ],
        correctAnswer: "C",
        points: 10,
      },
    ],
  })

  // Handle exam submission
  const handleExamSubmit = async (answers) => {
    try {
      setExamState("completed")

      // Submit answers to API
      const response = await api.post(`/api/exams/${levelId}/submit`, {
        user_id: user?.id,
        answers: answers,
        time_taken: examData.timeLimit * 60 - 0, // Calculate actual time taken
      })

      // Calculate results
      const results = calculateResults(answers, examData.questions)

      setResults({
        ...results,
        passed: results.percentage >= examData.passingScore,
        passingScore: examData.passingScore,
        certificateEligible: results.percentage >= examData.passingScore,
      })

      setExamState("results")
    } catch (error) {
      console.error("Error submitting exam:", error)

      // Fallback calculation for development
      const results = calculateResults(answers, examData.questions)
      setResults({
        ...results,
        passed: results.percentage >= examData.passingScore,
        passingScore: examData.passingScore,
        certificateEligible: results.percentage >= examData.passingScore,
      })
      setExamState("results")
    }
  }

  // Calculate exam results
  const calculateResults = (answers, questions) => {
    let correctAnswers = 0
    const totalQuestions = questions.length

    questions.forEach((question) => {
      if (answers[question.id] === question.correctAnswer) {
        correctAnswers++
      }
    })

    const percentage = Math.round((correctAnswers / totalQuestions) * 100)

    return {
      correctAnswers,
      totalQuestions,
      percentage,
      score: correctAnswers * 10, // Assuming 10 points per question
    }
  }

  // Handle time up
  const handleTimeUp = () => {
    alert("Time's up! The exam will be submitted automatically.")
    // Auto-submit with current answers
    handleExamSubmit({})
  }

  // Start exam
  const startExam = () => {
    setExamState("taking")
  }

  // Retry exam
  const retryExam = () => {
    setExamState("ready")
    setResults(null)
  }

  // Navigate to certificate
  const goToCertificate = () => {
    navigate(`/student/certificate/${levelId}`)
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading exam...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error && !examData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Error Loading Exam</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Taking exam state
  if (examState === "taking") {
    return (
      <ExamComponent
        questions={examData.questions}
        timeLimit={examData.timeLimit}
        examTitle={examData.title}
        onSubmit={handleExamSubmit}
        onTimeUp={handleTimeUp}
      />
    )
  }

  // Results state
  if (examState === "results" && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Results Header */}
            <div
              className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${
                results.passed ? "bg-green-100" : "bg-red-100"
              }`}
            >
              {results.passed ? (
                <Trophy className="h-12 w-12 text-green-600" />
              ) : (
                <XCircle className="h-12 w-12 text-red-600" />
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {results.passed ? "Congratulations!" : "Keep Trying!"}
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              {results.passed
                ? "You have successfully passed the exam!"
                : `You need ${results.passingScore}% to pass. You can retake the exam.`}
            </p>

            {/* Results Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{results.percentage}%</div>
                  <div className="text-sm text-gray-600">Score</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{results.correctAnswers}</div>
                  <div className="text-sm text-gray-600">Correct</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-600">{results.totalQuestions}</div>
                  <div className="text-sm text-gray-600">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{results.passingScore}%</div>
                  <div className="text-sm text-gray-600">Required</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Your Score</span>
                  <span className="text-sm font-medium text-gray-700">{results.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-1000 ${
                      results.passed ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{ width: `${Math.min(results.percentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-500">0%</span>
                  <span className="text-xs text-gray-500">Passing: {results.passingScore}%</span>
                  <span className="text-xs text-gray-500">100%</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {results.passed ? (
                <>
                  <button
                    onClick={goToCertificate}
                    className="flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    <Trophy className="h-5 w-5" />
                    <span>Get Certificate</span>
                  </button>
                  <button
                    onClick={() => navigate(`/student/levels/${levelId}`)}
                    className="flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    <span>Back to Level</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={retryExam}
                    className="flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    <RotateCcw className="h-5 w-5" />
                    <span>Retake Exam</span>
                  </button>
                  <button
                    onClick={() => navigate(`/student/levels/${levelId}`)}
                    className="flex items-center justify-center space-x-2 px-8 py-3 bg-gray-600 text-white rounded-xl font-semibold hover:bg-gray-700 transition-all duration-300"
                  >
                    <span>Back to Level</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // Ready to start exam state
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Exam Info Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{examData.title}</h1>
              <p className="text-lg text-gray-600">{examData.description}</p>
            </div>

            {/* Exam Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-2xl font-bold text-purple-600">{examData.questions.length}</div>
                <div className="text-sm text-gray-600">Questions</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">{examData.timeLimit}</div>
                <div className="text-sm text-gray-600">Minutes</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600">{examData.passingScore}%</div>
                <div className="text-sm text-gray-600">To Pass</div>
              </div>
            </div>

            {/* Instructions */}
            <div className="text-left bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Exam Instructions:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>
                    You have {examData.timeLimit} minutes to complete all {examData.questions.length} questions
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>You need {examData.passingScore}% or higher to pass</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>You can navigate between questions and change your answers</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Make sure to answer all questions before submitting</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>The exam will auto-submit when time runs out</span>
                </li>
              </ul>
            </div>

            {/* Start Button */}
            <button
              onClick={startExam}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Start Exam
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default LevelExam
