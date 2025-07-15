"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Search, Filter, Eye, FileText, ChevronLeft, ChevronRight } from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"
import { examSubmissionAPI } from "../../api"
import CustomModal from "../../components/common/CustomModal"
import ExamSubmissionViewer from "../../components/common/ExamSubmissionViewer"

const ExamSubmissionsAdmin = () => {
  const [allSubmissions, setAllSubmissions] = useState([])
  const [filteredSubmissions, setFilteredSubmissions] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [currentPage, setCurrentPage] = useState(1)
  const [submissionsPerPage] = useState(10)
  const [loading, setLoading] = useState(true)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSubmissionId, setSelectedSubmissionId] = useState(null)

  const fetchAllSubmissions = async () => {
    setLoading(true)
    try {
      const response = await examSubmissionAPI.getAll()
      // Assuming the API returns submissions with student_name, exam_name, instructor_name
      // If not, you'd need to fetch additional data (e.g., exam details, user details)
      // and enrich the submission objects here.
      setAllSubmissions(response.data)
    } catch (error) {
      console.error("Failed to fetch all exam submissions:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllSubmissions()
  }, [])

  useEffect(() => {
    const filtered = allSubmissions.filter((submission) => {
      const matchesSearch =
        submission.student_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.exam_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.instructor_name?.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "" || submission.status === statusFilter

      return matchesSearch && matchesStatus
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.submitted_at) - new Date(a.submitted_at)
        case "student_name":
          return a.student_name.localeCompare(b.student_name)
        case "exam_name":
          return a.exam_name.localeCompare(b.exam_name)
        case "score":
          return (b.score || 0) - (a.score || 0)
        default:
          return 0
      }
    })

    setFilteredSubmissions(filtered)
    setCurrentPage(1)
  }, [allSubmissions, searchTerm, statusFilter, sortBy])

  const indexOfLastSubmission = currentPage * submissionsPerPage
  const indexOfFirstSubmission = indexOfLastSubmission - submissionsPerPage
  const currentSubmissions = filteredSubmissions.slice(indexOfFirstSubmission, indexOfLastSubmission)
  const totalPages = Math.ceil(filteredSubmissions.length / submissionsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const handleViewSubmission = (submissionId) => {
    setSelectedSubmissionId(submissionId)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedSubmissionId(null)
    fetchAllSubmissions() // Refresh data after modal closes (in case grades were updated)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "graded":
        return "bg-green-100 text-green-800"
      case "submitted":
        return "bg-blue-100 text-blue-800"
      case "pending_grading":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
            <div className="h-96 bg-gray-200 rounded-2xl"></div>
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
                <h1 className="text-4xl font-bold text-gray-800 mb-4">All Exam Submissions</h1>
                <p className="text-xl text-gray-600">
                  View and manage all student exam submissions across the platform.
                </p>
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
                    placeholder="Search submissions (student, exam, instructor)..."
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
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  >
                    <option value="recent">Recently Submitted</option>
                    <option value="student_name">Student Name</option>
                    <option value="exam_name">Exam Name</option>
                    <option value="score">Score</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Submissions Table */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 overflow-hidden">
            {filteredSubmissions.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No submissions found</h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm || statusFilter
                    ? "Try adjusting your search or filters"
                    : "There are no exam submissions yet."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Exam
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Instructor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Submitted On
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <AnimatePresence>
                      {currentSubmissions.map((submission) => (
                        <motion.tr
                          key={submission.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {submission.student_name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{submission.exam_name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {submission.instructor_name || "N/A"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {new Date(submission.submitted_at).toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            <span className="font-bold text-purple-700">
                              {submission.score !== null ? `${submission.score.toFixed(0)}%` : "N/A"}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                submission.status,
                              )}`}
                            >
                              {submission.status.replace("_", " ")}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleViewSubmission(submission.id)}
                              className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                            >
                              <Eye className="h-5 w-5" />
                            </motion.button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}
          </div>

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
            onGradeUpdate={fetchAllSubmissions} // Pass callback to refresh data
          />
        )}
      </CustomModal>
    </div>
  )
}

export default ExamSubmissionsAdmin
