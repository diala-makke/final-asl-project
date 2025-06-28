"use client"

import { useState } from "react"
import { Search, ThumbsUp, ThumbsDown, MessageCircle, Filter, Plus } from "lucide-react"

const QASection = ({ courseId }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [showNewQuestion, setShowNewQuestion] = useState(false)
  const [newQuestion, setNewQuestion] = useState("")
  const [votedQuestions, setVotedQuestions] = useState({})

  // Mock Q&A data
  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: "How do I properly form the letter 'A' in Lebanese Sign Language?",
      author: "Sarah M.",
      timestamp: "2 days ago",
      upvotes: 15,
      downvotes: 1,
      answers: [
        {
          id: 1,
          answer:
            "To form the letter 'A', make a fist with your thumb positioned alongside your fingers, not tucked inside. The thumb should be visible on the side of your fist.",
          author: "Dr. Ahmad Khalil",
          isInstructor: true,
          timestamp: "2 days ago",
          upvotes: 12,
        },
        {
          id: 2,
          answer: "I found it helpful to practice in front of a mirror to make sure my thumb placement is correct.",
          author: "Mike R.",
          isInstructor: false,
          timestamp: "1 day ago",
          upvotes: 5,
        },
      ],
      isAnswered: true,
    },
    {
      id: 2,
      question: "What's the difference between Lebanese Sign Language and American Sign Language?",
      author: "John D.",
      timestamp: "1 week ago",
      upvotes: 23,
      downvotes: 0,
      answers: [
        {
          id: 3,
          answer:
            "Lebanese Sign Language (LSL) has its own unique grammar structure and vocabulary that differs significantly from ASL. LSL incorporates more facial expressions and has different handshapes for many concepts.",
          author: "Dr. Ahmad Khalil",
          isInstructor: true,
          timestamp: "1 week ago",
          upvotes: 18,
        },
      ],
      isAnswered: true,
    },
    {
      id: 3,
      question: "Are there any mobile apps to practice LSL signs?",
      author: "Lisa K.",
      timestamp: "3 days ago",
      upvotes: 8,
      downvotes: 0,
      answers: [],
      isAnswered: false,
    },
  ])

  const handleVote = (questionId, voteType) => {
    setVotedQuestions((prev) => ({
      ...prev,
      [questionId]: voteType,
    }))
  }

  const handleSubmitQuestion = () => {
    if (newQuestion.trim()) {
      const newQ = {
        id: questions.length + 1,
        question: newQuestion,
        author: "You",
        timestamp: "Just now",
        upvotes: 0,
        downvotes: 0,
        answers: [],
        isAnswered: false,
      }
      setQuestions([newQ, ...questions])
      setNewQuestion("")
      setShowNewQuestion(false)
    }
  }

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter =
      filterType === "all" ||
      (filterType === "answered" && q.isAnswered) ||
      (filterType === "unanswered" && !q.isAnswered)
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Questions & Answers</h3>
        <button
          onClick={() => setShowNewQuestion(!showNewQuestion)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Ask Question
        </button>
      </div>

      {/* New Question Form */}
      {showNewQuestion && (
        <div className="bg-gray-50 rounded-lg p-4">
          <textarea
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Ask your question about the course..."
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
          />
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={() => setShowNewQuestion(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitQuestion}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Question
            </button>
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
          >
            <option value="all">All Questions</option>
            <option value="answered">Answered</option>
            <option value="unanswered">Unanswered</option>
          </select>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((question) => (
          <div key={question.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex gap-4">
              {/* Voting */}
              <div className="flex flex-col items-center gap-1">
                <button
                  onClick={() => handleVote(question.id, "up")}
                  className={`p-1 rounded hover:bg-gray-100 transition-colors ${
                    votedQuestions[question.id] === "up" ? "text-blue-600" : "text-gray-400"
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium text-gray-700">{question.upvotes}</span>
                <button
                  onClick={() => handleVote(question.id, "down")}
                  className={`p-1 rounded hover:bg-gray-100 transition-colors ${
                    votedQuestions[question.id] === "down" ? "text-red-600" : "text-gray-400"
                  }`}
                >
                  <ThumbsDown className="w-4 h-4" />
                </button>
              </div>

              {/* Question Content */}
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-2">{question.question}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span>Asked by {question.author}</span>
                  <span>{question.timestamp}</span>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{question.answers.length} answers</span>
                  </div>
                </div>

                {/* Answers */}
                {question.answers.length > 0 && (
                  <div className="space-y-3 mt-4">
                    {question.answers.map((answer) => (
                      <div key={answer.id} className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-start gap-3">
                          <div className="flex flex-col items-center gap-1">
                            <button className="p-1 rounded hover:bg-gray-200 transition-colors text-gray-400">
                              <ThumbsUp className="w-3 h-3" />
                            </button>
                            <span className="text-xs text-gray-600">{answer.upvotes}</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800 mb-2">{answer.answer}</p>
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                              <span className={answer.isInstructor ? "text-blue-600 font-medium" : ""}>
                                {answer.author}
                                {answer.isInstructor && (
                                  <span className="ml-1 bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                                    Instructor
                                  </span>
                                )}
                              </span>
                              <span>{answer.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No questions found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

export default QASection
