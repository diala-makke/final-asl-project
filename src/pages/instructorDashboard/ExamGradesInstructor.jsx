"use client"

import { useState, useEffect, useContext } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Search, Filter, Eye, Calendar, Clock, Users, FileText, ChevronLeft, ChevronRight, User } from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"
import { AuthContext } from "../../context/AuthContext"
import { examAPI, examSubmissionAPI } from "../../api"
import CustomModal from "../../components/common/CustomModal"
import ExamSubmissionViewer from "../../components/common/ExamSubmissionViewer"

const ExamGradesInstructor = () => {
  const { user } = useContext(AuthContext)
  const [instructorExams, setInstructorExams] = useState([])
  const [filteredExams, setFilteredExams] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [currentPage, setCurrentPage] = useState(1)
  const [examsPerPage] = useState(6)
  const [loading, setLoading] = useState(true)
  const [showDropdown, setShowDropdown] = useState(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSubmissionId, setSelectedSubmissionId] = useState(null)

  const fetchInstructorExamsAndSubmissions = async () => {
    setLoading(true)
    try {
      const examsResponse = await examAPI.getAll()
      const allExams = examsResponse.data

      const currentInstructorId = user?.id
      const examsByInstructor = currentInstructorId
        ? allExams.filter((exam) => exam.user_id === currentInstructorId)
        : []

      const examsWithSubmissions = await Promise.all(
        examsByInstructor.map(async (exam) => {
          try {
            const submissionsResponse = await examSubmissionAPI.getByExam(exam.id)
            return {
              ...exam,
              submissions: submissionsResponse.data || [],
            }
          } catch (subError) {
            console.error(`Failed to fetch submissions for exam ${exam.id}:`, subError)
            return { ...exam, submissions: [] } // Return exam even if submissions fail
          }
        }),
      )
      setInstructorExams(examsWithSubmissions)
    } catch (error) {
      console.error("Failed to fetch instructor exams:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.id) {
      fetchInstructorExamsAndSubmissions()
    }
  }, [user])

  useEffect(() => {
    const filtered = instructorExams.filter((exam) => {
      const matchesSearch =
        exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "" || exam.submissions.some((sub) => sub.status === statusFilter) // Check if any submission matches status

      return matchesSearch && matchesStatus
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.updated_at) - new Date(a.updated_at)
        case "name":
          return a.name.localeCompare(b.name)
        case "date":
          return new Date(a.exam_date) - new Date(b.exam_date)
        case "submissions":
          return b.submissions.length - a.submissions.length
        default:
          return 0
      }
    })

    setFilteredExams(filtered)
    setCurrentPage(1)
  }, [instructorExams, searchTerm, statusFilter, sortBy])

  const indexOfLastExam = currentPage * examsPerPage
  const indexOfFirstExam = indexOfLastExam - examsPerPage
  const currentExams = filteredExams.slice(indexOfFirstExam, indexOfLastExam)
  const totalPages = Math.ceil(filteredExams.length / examsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const handleViewSubmission = (submissionId) => {
    setSelectedSubmissionId(submissionId)
    setIsModalOpen(true)
    setShowDropdown(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedSubmissionId(null)
    fetchInstructorExamsAndSubmissions() // Refresh data after modal closes (in case grades were updated)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <NavbarInstructor />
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <NavbarInstructor />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Exam Grades</h1>
                <p className="text-xl text-gray-600">Review and grade submissions for your exams.</p>
              </div>
            </div>
          </motion.div>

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
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                  />
                </div>

                {/* Status Filter */}
                <div className="relative min-w-[150px]">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                  >
                    <option value="">All Submission Status</option>
                    <option value="submitted">Submitted</option>
                    <option value="graded">Graded</option>
                    <option value="pending_grading">Pending Grading</option>
                  </select>
                </div>

                {/* Sort By */}
                <div className="relative min-w-[150px]">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                  >
                    <option value="recent">Recently Updated</option>
                    <option value="name">Exam Name</option>
                    <option value="date">Exam Date</option>
                    <option value="submissions">Most Submissions</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Exams Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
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
                  <div className="p-6 pb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{exam.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{exam.description}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {exam.exam_date ? new Date(exam.exam_date).toLocaleDateString() : "N/A"}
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
                        {exam.submissions.length} submissions
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Submissions:</h4>
                    {exam.submissions.length === 0 ? (
                      <p className="text-gray-500 text-sm">No submissions for this exam yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {exam.submissions.map((submission) => (
                          <div
                            key={submission.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"
                          >
                            <div className="flex items-center space-x-3">
                              <User className="h-5 w-5 text-blue-500" />
                              <div>
                                <p className="font-medium text-gray-800">{submission.student_name}</p>
                                <p className="text-xs text-gray-500">
                                  Submitted: {new Date(submission.submitted_at).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  submission.status === "graded"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                }`}
                              >
                                {submission.status.replace("_", " ")}
                              </span>
                              <span className="font-bold text-lg text-purple-700">
                                {submission.score !== null ? `${submission.score.toFixed(0)}%` : "N/A"}
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleViewSubmission(submission.id)}
                                className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                              >
                                <Eye className="h-4 w-4" />
                              </motion.button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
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
                  : "You haven't created any exams yet."}
              </p>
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
                      ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg"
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

      {/* Custom Modal for Exam Submission Details */}
      <CustomModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Exam Submission Details"
        description="Detailed view of the student's exam submission and answers."
        className="max-w-4xl"
      >
        {selectedSubmissionId && (
          <ExamSubmissionViewer
            submissionId={selectedSubmissionId}
            onClose={handleCloseModal}
            onGradeUpdate={fetchInstructorExamsAndSubmissions} // Pass callback to refresh data
          />
        )}
      </CustomModal>
    </div>
  )
}

export default ExamGradesInstructor
