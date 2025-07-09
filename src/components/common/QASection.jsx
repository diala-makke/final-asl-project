"use client"

import { useState } from "react"
import { Search, ThumbsUp, ThumbsDown, MessageCircle, Star, Send } from "lucide-react"

const QASection = ({ courseId }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [showNewQuestion, setShowNewQuestion] = useState(false)
  const [newQuestion, setNewQuestion] = useState({ title: "", content: "" })
  const [expandedAnswers, setExpandedAnswers] = useState(new Set())

  // Sample Q&A data - replace with API call
  const [questions, setQuestions] = useState([
    {
      id: 1,
      title: "How do I practice the alphabet signs correctly?",
      content: "I'm having trouble with some of the hand positions for letters like 'R' and 'Q'. Any tips?",
      author: "Sarah M.",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      timestamp: "2 hours ago",
      upvotes: 15,
      downvotes: 1,
      isInstructor: false,
      answers: [
        {
          id: 1,
          content:
            "Great question! For the letter 'R', make sure your index and middle fingers are crossed, with the middle finger in front. For 'Q', point your index finger down while keeping your thumb up. Practice slowly at first!",
          author: "Dr. Ahmad Khalil",
          authorAvatar: "/placeholder.svg?height=32&width=32",
          timestamp: "1 hour ago",
          upvotes: 12,
          downvotes: 0,
          isInstructor: true,
        },
        {
          id: 2,
          content:
            "I found it helpful to practice in front of a mirror. You can also slow down the video and pause to check your hand position.",
          author: "Mike R.",
          authorAvatar: "/placeholder.svg?height=32&width=32",
          timestamp: "45 minutes ago",
          upvotes: 8,
          downvotes: 0,
          isInstructor: false,
        },
      ],
    },
    {
      id: 2,
      title: "Are there regional differences in Lebanese Sign Language?",
      content: "I noticed some signs might be different in different parts of Lebanon. Is this covered in the course?",
      author: "Layla K.",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      timestamp: "1 day ago",
      upvotes: 23,
      downvotes: 2,
      isInstructor: false,
      answers: [
        {
          id: 3,
          content:
            "Yes, there are some regional variations! We cover the most commonly used signs throughout Lebanon, but I'll be adding a bonus section about regional differences soon.",
          author: "Dr. Ahmad Khalil",
          authorAvatar: "/placeholder.svg?height=32&width=32",
          timestamp: "20 hours ago",
          upvotes: 18,
          downvotes: 0,
          isInstructor: true,
        },
      ],
    },
    {
      id: 3,
      title: "Practice partner recommendations?",
      content: "Looking for ways to practice with others. Any suggestions for finding practice partners?",
      author: "Omar T.",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      timestamp: "3 days ago",
      upvotes: 11,
      downvotes: 0,
      isInstructor: false,
      answers: [],
    },
  ])

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch =
      question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.content.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter =
      filterType === "all" ||
      (filterType === "unanswered" && question.answers.length === 0) ||
      (filterType === "instructor" && question.answers.some((a) => a.isInstructor))

    return matchesSearch && matchesFilter
  })

  const sortedQuestions = [...filteredQuestions].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.upvotes - b.downvotes - (a.upvotes - a.downvotes)
      case "recent":
      default:
        return new Date(b.timestamp) - new Date(a.timestamp)
    }
  })

  const handleVote = (questionId, answerId, type) => {
    // Handle voting logic here
    console.log(`Vote ${type} for question ${questionId}, answer ${answerId}`)
  }

  const handleSubmitQuestion = (e) => {
    e.preventDefault()
    if (newQuestion.title.trim() && newQuestion.content.trim()) {
      const question = {
        id: questions.length + 1,
        title: newQuestion.title,
        content: newQuestion.content,
        author: "You",
        authorAvatar: "/placeholder.svg?height=32&width=32",
        timestamp: "Just now",
        upvotes: 0,
        downvotes: 0,
        isInstructor: false,
        answers: [],
      }
      setQuestions([question, ...questions])
      setNewQuestion({ title: "", content: "" })
      setShowNewQuestion(false)
    }
  }

  const toggleAnswers = (questionId) => {
    const newExpanded = new Set(expandedAnswers)
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId)
    } else {
      newExpanded.add(questionId)
    }
    setExpandedAnswers(newExpanded)
  }

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Q&A</h3>
          <p className="text-sm text-gray-600">{questions.length} questions</p>
        </div>
        <button
          onClick={() => setShowNewQuestion(!showNewQuestion)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Ask Question
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Questions</option>
            <option value="unanswered">Unanswered</option>
            <option value="instructor">Instructor Answered</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="recent">Most Recent</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      {/* New Question Form */}
      {showNewQuestion && (
        <div className="bg-gray-50 p-4 rounded-lg border">
          <form onSubmit={handleSubmitQuestion} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Question Title</label>
              <input
                type="text"
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                placeholder="What's your question about?"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Question Details</label>
              <textarea
                value={newQuestion.content}
                onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                placeholder="Provide more details about your question..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Post Question
              </button>
              <button
                type="button"
                onClick={() => setShowNewQuestion(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {sortedQuestions.map((question) => (
          <div key={question.id} className="bg-white border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <img
                src={question.authorAvatar || "/placeholder.svg"}
                alt={question.author}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium text-gray-900">{question.title}</h4>
                  {question.isInstructor && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Instructor
                    </span>
                  )}
                </div>
                <p className="text-gray-700 mb-3">{question.content}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{question.author}</span>
                    <span>{question.timestamp}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleVote(question.id, null, "up")}
                        className="flex items-center gap-1 text-gray-500 hover:text-green-600 transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{question.upvotes}</span>
                      </button>
                      <button
                        onClick={() => handleVote(question.id, null, "down")}
                        className="flex items-center gap-1 text-gray-500 hover:text-red-600 transition-colors"
                      >
                        <ThumbsDown className="w-4 h-4" />
                        <span>{question.downvotes}</span>
                      </button>
                    </div>

                    {question.answers.length > 0 && (
                      <button
                        onClick={() => toggleAnswers(question.id)}
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {question.answers.length} {question.answers.length === 1 ? "Answer" : "Answers"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Answers */}
                {expandedAnswers.has(question.id) && question.answers.length > 0 && (
                  <div className="mt-4 pl-4 border-l-2 border-gray-200 space-y-3">
                    {question.answers.map((answer) => (
                      <div key={answer.id} className="bg-gray-50 p-3 rounded-lg">
                        <div className="flex items-start gap-3">
                          <img
                            src={answer.authorAvatar || "/placeholder.svg"}
                            alt={answer.author}
                            className="w-8 h-8 rounded-full"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-medium text-gray-900">{answer.author}</span>
                              {answer.isInstructor && (
                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                  <Star className="w-3 h-3" />
                                  Instructor
                                </span>
                              )}
                              <span className="text-sm text-gray-500">{answer.timestamp}</span>
                            </div>
                            <p className="text-gray-700 mb-2">{answer.content}</p>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleVote(question.id, answer.id, "up")}
                                className="flex items-center gap-1 text-gray-500 hover:text-green-600 transition-colors text-sm"
                              >
                                <ThumbsUp className="w-3 h-3" />
                                <span>{answer.upvotes}</span>
                              </button>
                              <button
                                onClick={() => handleVote(question.id, answer.id, "down")}
                                className="flex items-center gap-1 text-gray-500 hover:text-red-600 transition-colors text-sm"
                              >
                                <ThumbsDown className="w-3 h-3" />
                                <span>{answer.downvotes}</span>
                              </button>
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

      {sortedQuestions.length === 0 && (
        <div className="text-center py-8">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
          <p className="text-gray-600">
            {searchTerm ? "Try adjusting your search terms." : "Be the first to ask a question!"}
          </p>
        </div>
      )}
    </div>
  )
}

export default QASection
