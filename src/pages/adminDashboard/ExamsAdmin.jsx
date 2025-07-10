"use client"

import { useState, useEffect } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Clock,
  Users,
  FileText,
  BarChart3,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"


const ExamsAdmin = () => {
  const navigate = useNavigate()
  const [exams, setExams] = useState([])
  const [filteredExams, setFilteredExams] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [currentPage, setCurrentPage] = useState(1)
  const [examsPerPage] = useState(8)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})
  const [showDropdown, setShowDropdown] = useState(null)

  useEffect(() => {
    const fetchExams = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockExams = [
        {
          id: 1,
          name: "LSL Basic Greetings Assessment",
          description: "Test students' knowledge of basic greeting signs in Lebanese Sign Language",
          exam_date: "2024-02-15T10:00:00Z",
          duration: 30,
          user_id: 1,
          creator_name: "Dr. Ahmad Khalil",
          status: "active",
          total_questions: 15,
          total_points: 20,
          submissions: 23,
          average_score: 78.5,
          created_at: "2024-01-20T09:00:00Z",
          updated_at: "2024-01-22T14:30:00Z",
        },
        {
          id: 2,
          name: "Family Signs Evaluation",
          description: "Comprehensive test on family-related signs and relationships",
          exam_date: "2024-02-20T14:00:00Z",
          duration: 45,
          user_id: 2,
          creator_name: "Prof. Layla Mansour",
          status: "draft",
          total_questions: 20,
          total_points: 30,
          submissions: 0,
          average_score: 0,
          created_at: "2024-01-18T11:15:00Z",
          updated_at: "2024-01-25T16:45:00Z",
        },
        {
          id: 3,
          name: "Daily Activities Quiz",
          description: "Quick assessment of common daily activity signs",
          exam_date: "2024-02-10T09:00:00Z",
          duration: 20,
          user_id: 1,
          creator_name: "Dr. Ahmad Khalil",
          status: "completed",
          total_questions: 10,
          total_points: 15,
          submissions: 45,
          average_score: 82.3,
          created_at: "2024-01-15T08:30:00Z",
          updated_at: "2024-02-10T18:00:00Z",
        },
        {
          id: 4,
          name: "LSL Grammar Fundamentals",
          description: "Test understanding of basic LSL grammar structures",
          exam_date: "2024-02-25T11:00:00Z",
          duration: 60,
          user_id: 3,
          creator_name: "Ms. Fatima Ali",
          status: "active",
          total_questions: 25,
          total_points: 40,
          submissions: 12,
          average_score: 75.8,
          created_at: "2024-01-22T13:20:00Z",
          updated_at: "2024-01-28T10:15:00Z",
        },
        {
          id: 5,
          name: "Conversational LSL Practice",
          description: "Practical exam focusing on conversational sign language skills",
          exam_date: "2024-03-01T15:30:00Z",
          duration: 40,
          user_id: 2,
          creator_name: "Prof. Layla Mansour",
          status: "scheduled",
          total_questions: 18,
          total_points: 25,
          submissions: 0,
          average_score: 0,
          created_at: "2024-01-25T12:00:00Z",
          updated_at: "2024-01-30T09:45:00Z",
        },
      ]

      const mockStats = {
        totalExams: mockExams.length,
        activeExams: mockExams.filter((e) => e.status === "active").length,
        completedExams: mockExams.filter((e) => e.status === "completed").length,
        totalSubmissions: mockExams.reduce((acc, e) => acc + e.submissions, 0),
        averageScore: Math.round(
          mockExams
            .filter((e) => e.average_score > 0)
            .reduce((acc, e, _, arr) => acc + e.average_score / arr.length, 0),
        ),
        totalQuestions: mockExams.reduce((acc, e) => acc + e.total_questions, 0),
      }

      setExams(mockExams)
      setFilteredExams(mockExams)
      setStats(mockStats)
      setLoading(false)
    }

    fetchExams()
  }, [])

  // Filter and search exams
  useEffect(() => {
    const filtered = exams.filter((exam) => {
      const matchesSearch =
        exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.creator_name.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "" || exam.status === statusFilter

      return matchesSearch && matchesStatus
    })

    // Sort exams
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.updated_at) - new Date(a.updated_at)
        case "name":
          return a.name.localeCompare(b.name)
        case "date":
          return new Date(a.exam_date) - new Date(b.exam_date)
        case "submissions":
          return b.submissions - a.submissions
        case "score":
          return b.average_score - a.average_score
        default:
          return 0
      }
    })

    setFilteredExams(filtered)
    setCurrentPage(1)
  }, [exams, searchTerm, statusFilter, sortBy])

  // Pagination
  const indexOfLastExam = currentPage * examsPerPage
  const indexOfFirstExam = indexOfLastExam - examsPerPage
  const currentExams = filteredExams.slice(indexOfFirstExam, indexOfLastExam)
  const totalPages = Math.ceil(filteredExams.length / examsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200"
      case "draft":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "scheduled":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4" />
      case "draft":
        return <FileText className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "scheduled":
        return <Clock className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const handleCreateExam = () => {
    navigate("/admin/exams-admin")
  }

  const handleViewExam = (examId) => {
    navigate(`/admin/exam/${examId}`)
  }

  const handleEditExam = (examId) => {
    navigate(`/admin/exam/${examId}/edit`)
  }

  const handleDeleteExam = async (examId) => {
    if (window.confirm("Are you sure you want to delete this exam? This action cannot be undone.")) {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))
        setExams(exams.filter((exam) => exam.id !== examId))
      } catch (err) {
        alert("Error deleting exam: " + err.message)
      }
    }
  }

  const statCards = [
    {
      title: "Total Exams",
      value: stats.totalExams,
      icon: FileText,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      title: "Active Exams",
      value: stats.activeExams,
      icon: CheckCircle,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
    {
      title: "Total Submissions",
      value: stats.totalSubmissions,
      icon: Users,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
    {
      title: "Average Score",
      value: `${stats.averageScore}%`,
      icon: BarChart3,
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100",
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <NavbarAdmin />
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 mt-15">
      <NavbarAdmin />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Exam Management</h1>
                <p className="text-xl text-gray-600">
                  Manage all Lebanese Sign Language exams and track student performance.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCreateExam}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Create New Exam</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-lg`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Controls Section */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search exams..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  />
                </div>

                {/* Status Filter */}
                <div className="relative min-w-[150px]">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="completed">Completed</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>

                {/* Sort By */}
                <div className="relative min-w-[150px]">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  >
                    <option value="recent">Recently Updated</option>
                    <option value="name">Name</option>
                    <option value="date">Exam Date</option>
                    <option value="submissions">Most Submissions</option>
                    <option value="score">Highest Score</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Exams Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            <AnimatePresence>
              {currentExams.map((exam, index) => (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Exam Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            exam.status,
                          )}`}
                        >
                          {getStatusIcon(exam.status)}
                          <span className="ml-1 capitalize">{exam.status}</span>
                        </span>
                      </div>
                      <div className="relative">
                        <button
                          onClick={() => setShowDropdown(showDropdown === exam.id ? null : exam.id)}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="h-4 w-4 text-gray-500" />
                        </button>
                        {showDropdown === exam.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                            <button
                              onClick={() => {
                                handleViewExam(exam.id)
                                setShowDropdown(null)
                              }}
                              className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye className="h-4 w-4" />
                              <span>View Details</span>
                            </button>
                            <button
                              onClick={() => {
                                handleEditExam(exam.id)
                                setShowDropdown(null)
                              }}
                              className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Edit className="h-4 w-4" />
                              <span>Edit Exam</span>
                            </button>
                            <button
                              onClick={() => {
                                handleDeleteExam(exam.id)
                                setShowDropdown(null)
                              }}
                              className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span>Delete Exam</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{exam.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{exam.description}</p>
                    <p className="text-sm text-purple-600 font-medium">by {exam.creator_name}</p>
                  </div>

                  {/* Exam Stats */}
                  <div className="px-6 pb-4">
                    <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(exam.exam_date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {exam.duration} min
                      </div>
                      <div className="flex items-center">
                        <FileText className="h-3 w-3 mr-1" />
                        {exam.total_questions} questions
                      </div>
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {exam.submissions} submissions
                      </div>
                    </div>

                    {exam.average_score > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Average Score</span>
                          <span className="font-medium text-gray-800">{exam.average_score.toFixed(1)}%</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="px-6 pb-6">
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleViewExam(exam.id)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleEditExam(exam.id)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteExam(exam.id)}
                        className="bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {filteredExams.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No exams found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter
                  ? "Try adjusting your search or filters"
                  : "Get started by creating your first exam"}
              </p>
              {!searchTerm && !statusFilter && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCreateExam}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                >
                  <Plus className="h-5 w-5" />
                  <span>Create First Exam</span>
                </motion.button>
              )}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-white/80 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentPage === page
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                      : "bg-white/80 border border-gray-200 text-gray-700 hover:bg-white"
                  }`}
                >
                  {page}
                </motion.button>
              ))}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-white/80 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showDropdown && <div className="fixed inset-0 z-5" onClick={() => setShowDropdown(null)} />}
    </div>
  )
}

export default ExamsAdmin
