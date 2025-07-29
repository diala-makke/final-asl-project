"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Layers,
  User,
  Clock,
  Loader2,
  BarChart2,
  CheckCircle,
  XCircle,
  X,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"
import { adminAPI, courseAPI, levelAPI } from "../../api"
import { useSearchParams, useNavigate } from "react-router-dom"

const StudentProgressAdmin = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [progressData, setProgressData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState(searchParams.get("view") || "courses")
  const [selectedLevel, setSelectedLevel] = useState(
    searchParams.get("level") ? Number(searchParams.get("level")) : null
  )
  const [selectedCourse, setSelectedCourse] = useState(
    searchParams.get("course") ? Number(searchParams.get("course")) : null
  )
  const [levels, setLevels] = useState([])
  const [courses, setCourses] = useState([])
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [studentProgressDetails, setStudentProgressDetails] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000"

  // Fetch all required data in one go
  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true)
      try {
        const [levelsRes, coursesRes] = await Promise.all([
          levelAPI.getAll(),
          courseAPI.getAll()
        ])

        setLevels(levelsRes.data)
        setCourses(coursesRes.data)

        const urlCourse = searchParams.get("course")
        const urlLevel = searchParams.get("level")

        const initialCourse = urlCourse
          ? Number(urlCourse)
          : coursesRes.data[0]?.id ?? null
        const initialLevel = urlLevel
          ? Number(urlLevel)
          : levelsRes.data[0]?.id ?? null

        setSelectedCourse(initialCourse)
        setSelectedLevel(initialLevel)
      } catch (err) {
        console.error("Error loading courses/levels", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchInitialData()
  }, [])

  // Handle view mode or selection changes
  useEffect(() => {
    const params = new URLSearchParams()
    params.set("view", viewMode)
    if (viewMode === "courses" && selectedCourse) {
      params.set("course", selectedCourse)
    } else if (viewMode === "levels" && selectedLevel) {
      params.set("level", selectedLevel)
    }
    navigate(`?${params.toString()}`, { replace: true })
  }, [viewMode, selectedCourse, selectedLevel, navigate])

  useEffect(() => {
    if (viewMode === "courses" && selectedCourse !== null) {
      setIsLoading(true)
      adminAPI.getAllStudentsInCourse(selectedCourse)
        .then((res) => {
          setProgressData(res.data || [])
          setFilteredData(res.data || [])
        })
        .catch((err) => {
          console.error("Error loading course progress", err)
          setProgressData([])
          setFilteredData([])
        })
        .finally(() => setIsLoading(false))
    } else if (viewMode === "levels" && selectedLevel !== null) {
      setIsLoading(true)
      adminAPI.getAllStudentsInLevel(selectedLevel)
        .then((res) => {
          setProgressData(res.data || [])
          setFilteredData(res.data || [])
        })
        .catch((err) => {
          console.error("Error loading level progress", err)
          setProgressData([])
          setFilteredData([])
        })
        .finally(() => setIsLoading(false))
    }
  }, [viewMode, selectedCourse, selectedLevel])

  // Filter and search data
  useEffect(() => {
    let filtered = [...progressData]

    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          item.name?.toLowerCase().includes(term) ||
          item.email?.toLowerCase().includes(term)
      )
    }

    // Sort data
    filtered.sort((a, b) => {
      const progressA = a.progress || {}
      const progressB = b.progress || {}
      
      switch (sortBy) {
        case "recent":
          return new Date(progressB.last_activity || 0) - new Date(progressA.last_activity || 0)
        case "oldest":
          return new Date(progressA.last_activity || 0) - new Date(progressB.last_activity || 0)
        case "name":
          return (a.name || "").localeCompare(b.name || "")
        case "progress-high":
          return (progressB.completion_percentage || 0) - (progressA.completion_percentage || 0)
        case "progress-low":
          return (progressA.completion_percentage || 0) - (progressB.completion_percentage || 0)
        default:
          return 0
      }
    })

    setFilteredData(filtered)
    setCurrentPage(1)
  }, [progressData, searchTerm, sortBy])

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const handleViewDetails = async (student) => {
    setSelectedStudent(student)
    setIsDetailModalOpen(true)
    setDetailsLoading(true)
    
    try {
      let response
      if (viewMode === "courses") {
        response = await adminAPI.getStudentCourseProgress(
          student.student_id, 
          selectedCourse
        )
      } else {
        response = await adminAPI.getStudentLevelProgress(
          student.student_id,
          selectedLevel
        )
      }
      
      setStudentProgressDetails(response.data)
    } catch (error) {
      console.error("Error fetching student details:", error)
    } finally {
      setDetailsLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  // Add this near your imports
const exportToCSV = (data, filename) => {
  const headers = Object.keys(data[0]).join(",") + "\n"
  const rows = data.map(item => 
    Object.values(item).map(value => 
      typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value
    ).join(",")
  ).join("\n")
  
  const csvContent = headers + rows
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return "bg-green-100 text-green-800 border border-green-200"
    if (percentage >= 50) return "bg-yellow-100 text-yellow-800 border border-yellow-200"
    return "bg-red-100 text-red-800 border border-red-200"
  }

  const getProgressIcon = (percentage) => {
    if (percentage >= 80) return <CheckCircle className="h-4 w-4" />
    if (percentage >= 50) return <BarChart2 className="h-4 w-4" />
    return <XCircle className="h-4 w-4" />
  }

  if (isLoading && progressData.length === 0) {
    return (
<div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-20 p-4 sm:p-6 lg:p-8">
        <NavbarAdmin />
        <div className="pt-16 p-8">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
          </div>
        </div>
      </div>
    )
  }

  return (
<div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-20 p-4 sm:p-6 lg:p-8 mt-16">
      <NavbarAdmin />

      {/* Student Details Modal */}
      <AnimatePresence>
        {isDetailModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsDetailModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800">
                            {selectedStudent?.name || "Student Details"}
                            </h2>
                            <p className="text-gray-600">{selectedStudent?.email}</p>
                        </div>
                        <div className="flex gap-2">
                            <button
                            onClick={() => {
                                let exportData = []
                                
                                if (viewMode === "courses" && studentProgressDetails?.lessons) {
                                exportData = studentProgressDetails.lessons.map(lesson => ({
                                    lesson_id: lesson.id,
                                    lesson_title: lesson.title,
                                    videos_completed: lesson.completed_videos || 0,
                                    total_videos: lesson.total_videos || 0,
                                    completion_percentage: lesson.total_videos 
                                    ? Math.round((lesson.completed_videos / lesson.total_videos) * 100)
                                    : 0
                                }))
                                } else if (viewMode === "levels" && studentProgressDetails?.courses) {
                                exportData = studentProgressDetails.courses.map(course => ({
                                    course_id: course.id,
                                    course_title: course.title,
                                    completion_percentage: course.completion_percentage || 0
                                }))
                                }
                                
                                if (exportData.length > 0) {
                                exportToCSV(
                                    exportData,
                                    `student_${selectedStudent.student_id}_${viewMode}_${
                                    viewMode === "courses" ? selectedCourse : selectedLevel
                                    }_details.csv`
                                )
                                }
                            }}
                            disabled={detailsLoading || 
                                (viewMode === "courses" && !studentProgressDetails?.lessons?.length) ||
                                (viewMode === "levels" && !studentProgressDetails?.courses?.length)}
                            className={`p-2 rounded-lg flex items-center gap-1 ${
                                (detailsLoading || 
                                (viewMode === "courses" && !studentProgressDetails?.lessons?.length) ||
                                (viewMode === "levels" && !studentProgressDetails?.courses?.length))
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                            }`}
                            >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            <span className="text-sm">Export</span>
                            </button>
                            <button 
                            onClick={() => setIsDetailModalOpen(false)}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                            <X className="h-6 w-6 text-gray-500" />
                            </button>
                        </div>
                        </div>

                {detailsLoading ? (
                  <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-lg mb-2">
                        {viewMode === "courses" 
                          ? "Course Progress" 
                          : "Level Progress"}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg shadow">
                          <h4 className="font-medium text-gray-700 mb-2">
                            Completion Status
                          </h4>
                          <div className="flex items-center">
                            <div
                              className={`h-12 w-12 rounded-full flex items-center justify-center ${getProgressColor(
                                studentProgressDetails?.progress?.completion_percentage || 0
                              )}`}
                            >
                              {getProgressIcon(
                                studentProgressDetails?.progress?.completion_percentage || 0
                              )}
                            </div>
                            <div className="ml-4">
                              <div
                                className={`text-lg font-bold ${getProgressColor(
                                  studentProgressDetails?.progress?.completion_percentage || 0
                                )}`}
                              >
                                {studentProgressDetails?.progress?.completion_percentage || 0}%
                              </div>
                              <div className="text-sm text-gray-500">
                                {viewMode === "courses"
                                  ? `${studentProgressDetails?.progress?.completed_lessons || 0} of ${studentProgressDetails?.progress?.total_lessons || 0} lessons completed`
                                  : `${studentProgressDetails?.progress?.completed_courses || 0} of ${studentProgressDetails?.progress?.total_courses || 0} courses completed`}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow">
                          <h4 className="font-medium text-gray-700 mb-2">
                            Last Activity
                          </h4>
                          <div className="flex items-center">
                            <Clock className="h-5 w-5 text-gray-500 mr-2" />
                            <div>
                              <div className="text-gray-900">
                                {formatDate(studentProgressDetails?.progress?.last_activity)}
                              </div>
                              <div className="text-sm text-gray-500">
                                {studentProgressDetails?.progress?.last_activity_video || "No recent activity"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {viewMode === "courses" && studentProgressDetails?.lessons && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-4">
                          Lesson Progress
                        </h3>
                        <div className="space-y-3">
                          {studentProgressDetails.lessons.map((lesson) => (
                            <div key={lesson.id} className="bg-white p-4 rounded-lg shadow">
                              <div className="flex justify-between items-center">
                                <h4 className="font-medium">{lesson.title}</h4>
                                <div className="text-sm">
                                  <span className="font-medium">
                                    {lesson.completed_videos || 0}/{lesson.total_videos || 0}
                                  </span> videos watched
                                </div>
                              </div>
                              <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                  className="bg-purple-600 h-2.5 rounded-full"
                                  style={{
                                    width: `${lesson.total_videos ? Math.round((lesson.completed_videos / lesson.total_videos) * 100) : 0}%`
                                  }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {viewMode === "levels" && studentProgressDetails?.courses && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-4">
                          Course Progress
                        </h3>
                        <div className="space-y-3">
                          {studentProgressDetails.courses.map((course) => (
                            <div key={course.id} className="bg-white p-4 rounded-lg shadow">
                              <div className="flex justify-between items-center">
                                <h4 className="font-medium">{course.title}</h4>
                                <div className="text-sm">
                                  <span className="font-medium">
                                    {course.completion_percentage || 0}%
                                  </span> complete
                                </div>
                              </div>
                              <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                  className="bg-purple-600 h-2.5 rounded-full"
                                  style={{
                                    width: `${course.completion_percentage || 0}%`
                                  }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-full mx-auto">
        {/* Header Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Student Progress Tracking</h1>
              <p className="text-gray-600">Monitor student progress through {viewMode === "courses" ? "courses" : "levels"}</p>
              <div className="flex items-center space-x-4 mt-3">
                <span className="text-sm text-gray-500">Total Students: {progressData.length}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">Filtered: {filteredData.length}</span>
              </div>
            </div>
                        <button
                    onClick={() => {
                    const exportData = filteredData.map(item => ({
                        id: item.student_id,
                        name: item.name || "N/A",
                        email: item.email || "N/A",
                        progress: `${item.progress?.completion_percentage || 0}%`,
                        last_activity: formatDate(item.progress?.last_activity) || "N/A",
                        last_activity_video: item.progress?.last_activity_video || "N/A",
                        completed_items: viewMode === "courses" 
                        ? `${item.progress?.completed_lessons || 0}/${item.progress?.total_lessons || 0} lessons`
                        : `${item.progress?.completed_courses || 0}/${item.progress?.total_courses || 0} courses`,
                        completed_videos: item.progress?.completed_videos || 0
                    }))
                    
                    exportToCSV(
                        exportData, 
                        `student_progress_${viewMode}_${viewMode === "courses" ? selectedCourse : selectedLevel}.csv`
                    )
                    }}
                    disabled={filteredData.length === 0}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
                    filteredData.length === 0
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg"
                    }`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export CSV
                </button>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode("courses")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === "courses"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                    : "bg-transparent text-gray-700 hover:bg-gray-200"
                }`}
                disabled={isLoading}
              >
                Courses
              </button>
              <button
                onClick={() => setViewMode("levels")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === "levels"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                    : "bg-transparent text-gray-700 hover:bg-gray-200"
                }`}
                disabled={isLoading}
              >
                Levels
              </button>
            </div>

            {/* Course/Level Selector */}
            {viewMode === "courses" ? (
              <div className="relative min-w-[250px]">
                <select
                  value={selectedCourse || ""}
                  onChange={(e) => setSelectedCourse(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  disabled={isLoading}
                >
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="relative min-w-[250px]">
                <select
                  value={selectedLevel || ""}
                  onChange={(e) => setSelectedLevel(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  disabled={isLoading}
                >
                  {levels.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.title || `Level ${level.id}`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                disabled={isLoading}
              />
            </div>

            {/* Sort By */}
            <div className="relative min-w-[200px]">
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                disabled={isLoading}
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Student Name (A-Z)</option>
                <option value="progress-high">Highest Progress</option>
                <option value="progress-low">Lowest Progress</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
          {/* Table Container with proper scrolling */}
          <div className="overflow-x-auto">
            <div className="min-w-[1200px]">
              <div className="max-h-[600px] overflow-y-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200 sticky top-0 z-10">
                    <tr>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700 text-sm uppercase tracking-wider w-16">
                        ID
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-48">
                        Student
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-64">
                        {viewMode === "courses" ? "Course" : "Level"}
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-40">
                        Progress
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-64">
                        Last Activity
                      </th>
                      <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-32">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {currentItems.map((item, index) => {
                      const progress = item.progress || {}
                      return (
                        <motion.tr
                          key={item.student_id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="hover:bg-white/50 transition-all duration-200 group"
                        >
                          <td className="py-4 px-4">
                            <span className="text-sm font-medium text-gray-600">#{item.student_id}</span>
                          </td>

                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                                {item.profile_image ? (
                                  <img
                                    src={`${BACKEND_URL}/storage/${item.profile_image}`}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                    <User className="h-5 w-5 text-white" />
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-gray-800 truncate">{item.name || "N/A"}</p>
                                <p className="text-sm text-gray-500 truncate">{item.email || "N/A"}</p>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              {viewMode === "courses" ? (
                                <BookOpen className="h-4 w-4 text-blue-400 flex-shrink-0" />
                              ) : (
                                <Layers className="h-4 w-4 text-blue-400 flex-shrink-0" />
                              )}
                              <span className="text-sm text-gray-600 truncate">
                                {viewMode === "courses"
                                  ? progress.course_title || "N/A"
                                  : `Level ${progress.level_title || selectedLevel}`}
                              </span>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {viewMode === "courses"
                                ? `${progress.completed_lessons || 0}/${progress.total_lessons || 0} lessons`
                                : `${progress.completed_courses || 0}/${progress.total_courses || 0} courses`}
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              <div
                                className={`h-8 w-8 rounded-full flex items-center justify-center ${getProgressColor(
                                  progress.completion_percentage || 0
                                )}`}
                              >
                                {getProgressIcon(progress.completion_percentage || 0)}
                              </div>
                              <span
                                className={`text-sm font-semibold ${getProgressColor(
                                  progress.completion_percentage || 0
                                )}`}
                              >
                                {progress.completion_percentage || 0}%
                              </span>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {progress.completed_videos || 0} videos watched
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-gray-600">{formatDate(progress.last_activity)}</p>
                                <p className="text-xs text-gray-500 truncate max-w-[200px]">
                                  {progress.last_activity_video || "No recent activity"}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <div className="flex justify-center space-x-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleViewDetails(item)}
                                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                title="View Details"
                              >
                                <Edit className="h-4 w-4" />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {currentItems.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No students found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "No students enrolled in this " + (viewMode === "courses" ? "course" : "level")}
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
              <div className="text-sm text-gray-600">
                Showing <span className="font-medium">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredData.length)}</span> of{' '}
                <span className="font-medium">{filteredData.length}</span> students
              </div>
              
              <div className="flex items-center gap-1">
                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-lg border ${
                    currentPage === 1 
                      ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-xl font-semibold text-sm transition-all ${
                      currentPage === page
                        ? 'text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-md'
                        : 'bg-white border border-gray-300 text-gray-700 hover:border-purple-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg border ${
                    currentPage === totalPages
                      ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentProgressAdmin;