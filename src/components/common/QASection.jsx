"use client"

import { useEffect, useState, useContext } from "react"
import { Search, MessageCircle, Send } from "lucide-react"
import { commentAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"

const QASection = ({ videoId }) => {
  const { user } = useContext(AuthContext)

  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [showNewQuestion, setShowNewQuestion] = useState(false)
  const [newQuestion, setNewQuestion] = useState({ content: "" })
  const [expandedAnswers, setExpandedAnswers] = useState(new Set())
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await commentAPI.getByVideo(videoId)
        console.log("DATA QUESTION", res.data)
        const mapped = res.data.map((c, i) => ({
  id: i + 1,
  commentId: c.id,
  title: `Comment by ${c.user_name || "Unknown"}`,
  content: c.content,
  author: c.user_name || "Unknown",
  authorId: c.user_id, //  correct field
  authorAvatar: c.userAvatar,
  timestamp: new Date(c.created_at).toLocaleString(),
  upvotes: 0,
  downvotes: 0,
  isInstructor: false,
  answers: (c.replies || []).map((r, j) => ({
    id: `${i + 1}-${j}`,
    content: r.content,
    author: r.user_name || "Unknown",
    authorId: r.user_id, //  correct field if returned
    authorAvatar: "/placeholder.svg",
    timestamp: new Date(r.created_at).toLocaleString(),
  }))
}))


        setComments(mapped)
      } catch (err) {
        console.error("Error fetching comments", err)
      } finally {
        setLoading(false)
      }
    }

    fetchComments()
  }, [videoId])

  const handleDelete = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return

    try {
      await commentAPI.delete(commentId)
      setComments(prev => prev.filter(c => c.commentId !== commentId))
    } catch (err) {
      console.error("Failed to delete comment", err)
      alert("Something went wrong.")
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newQuestion.content.trim()) return

    try {
      const res = await commentAPI.create({
        video_id: videoId,
        content: newQuestion.content
      })

      const c = res.data.comment
      const newEntry = {
        id: comments.length + 1,
        commentId: c.id,
        title: `Comment by ${c.user_name}`,
        content: c.content,
        author: c.user_name,
        authorId: user.id, 
        authorAvatar: "/placeholder.svg",
        timestamp: new Date(c.created_at).toLocaleString(),
        upvotes: 0,
        downvotes: 0,
        isInstructor: false,
        answers: []
      }

      setComments([newEntry, ...comments])
      setNewQuestion({ content: "" })
      setShowNewQuestion(false)
    } catch (err) {
      console.error("Failed to submit comment", err)
    }
  }

  const toggleAnswers = (id) => {
    const copy = new Set(expandedAnswers)
    copy.has(id) ? copy.delete(id) : copy.add(id)
    setExpandedAnswers(copy)
  }

  const filtered = comments.filter(c => {
    const searchMatch =
      c.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase())

    const filterMatch =
      filterType === "all" ||
      (filterType === "unanswered" && c.answers.length === 0) ||
      (filterType === "instructor" && c.answers.some(a => a.isInstructor))

    return searchMatch && filterMatch
  })

  const sorted = [...filtered].sort((a, b) =>
    sortBy === "popular"
      ? b.upvotes - b.downvotes - (a.upvotes - a.downvotes)
      : new Date(b.timestamp) - new Date(a.timestamp)
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Q&A</h3>
          <p className="text-sm text-gray-600">{comments.length} comments</p>
        </div>
        <button
          onClick={() => setShowNewQuestion(!showNewQuestion)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Ask Question
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-3 py-2 border rounded-lg">
          <option value="all">All</option>
          <option value="unanswered">Unanswered</option>
          <option value="instructor">Instructor Answered</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border rounded-lg">
          <option value="recent">Recent</option>
          <option value="popular">Popular</option>
        </select>
      </div>

      {/* Ask Form */}
      {showNewQuestion && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded border space-y-4">
          <textarea
            value={newQuestion.content}
            onChange={(e) => setNewQuestion({ content: e.target.value })}
            placeholder="Ask something about this video..."
            rows={4}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Send className="w-4 h-4" /> Post
            </button>
            <button type="button" onClick={() => setShowNewQuestion(false)} className="px-4 py-2 bg-gray-300 rounded-lg">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Comments */}
      <div className="space-y-4">
        {sorted.map((q) => {
          console.log("Logged in user ID:", user?.id)
          console.log("Comment author ID:", q.authorId)
          console.log("QUESTION", q)

          return (
            <div key={q.id} className="bg-white border rounded p-4">
              <div className="flex gap-3">
               <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
                      {q?.authorAvatar ? (
                            <img
                              src={`${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}/storage/${q?.authorAvatar}`}
                              alt={q?.author || "User"}
                              className="w-full h-full object-cover rounded-full"
                            />
                          ) : (
                            <div className="w-full h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm uppercase">
                              {q?.author 
                                ? q?.author
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .substring(0, 2)
                                : "U"}
                            </div>
                          )}
                  </div>

                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-medium text-gray-900">{q.title}</h4>
                    {user?.id === q.authorId && (
                      <button
                        onClick={() => handleDelete(q.commentId)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="text-gray-700 mb-2">{q.content}</p>
                  <div className="text-sm text-gray-500 flex justify-between">
                    <span>{q.author} • {q.timestamp}</span>
                    <div className="flex gap-3">
                      {q.answers.length > 0 && (
                        <button onClick={() => toggleAnswers(q.id)} className="text-blue-600 flex gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {q.answers.length} Answer{q.answers.length > 1 ? "s" : ""}
                        </button>
                      )}
                    </div>
                  </div>

                  {expandedAnswers.has(q.id) && (
                    <div className="mt-3 space-y-2 border-l pl-4">
                      {q.answers.map((a) => (
                        <div key={a.id} className="bg-gray-50 p-3 rounded">
                          <p className="font-medium text-gray-900">{a.author}</p>
                          <p className="text-sm text-gray-600">{a.content}</p>
                          <p className="text-xs text-gray-400">{a.timestamp}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}

        {!loading && sorted.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            <MessageCircle className="mx-auto mb-2 w-10 h-10" />
            No comments yet
          </div>
        )}
      </div>
    </div>
  )
}

export default QASection
