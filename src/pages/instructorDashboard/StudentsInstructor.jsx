"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  Filter,
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  BookOpen,
  Star,
  AlertTriangle,
  CheckCircle,
  Eye,
  MessageSquare,
  Award,
  Target,
} from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"

const StudentsInstructor = () => {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")
  const [sortBy, setSortBy] = useState("progress")
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockStudents = [
        {
          id: 1,
          name: "Ahmad Khalil",
          email: "ahmad.khalil@example.com",
          avatar: "/placeholder.svg?height=40&width=40",
          enrolledCourses: ["Basic LSL Greetings", "Family Signs"],
          totalProgress: 85,
          currentCourse: "Basic LSL Greetings",
          currentLesson: "Greeting Variations",
          timeSpent: 24.5,
          lastActive: "2 hours ago",
          completedLessons: 17,
          totalLessons: 20,
          quizScores: [95, 88, 92, 87],
          averageScore: 90.5,
          streak: 7,
          status: "active",
          joinDate: "2024-01-10",
          certificates: 1,
          engagement: 92,
          weeklyProgress: [10, 15, 20, 12, 18, 25, 15],
          strugglingAreas: ["Complex Greetings"],
          strengths: ["Basic Signs", "Finger Spelling"],
        },
        {
          id: 2,
          name: "Sarah Ahmed",
          email: "sarah.ahmed@example.com",
          avatar: "/placeholder.svg?height=40&width=40",
          enrolledCourses: ["Basic LSL Greetings"],
          totalProgress: 45,
          currentCourse: "Basic LSL Greetings",
          currentLesson: "How are you?",
          timeSpent: 12.3,
          lastActive: "1 day ago",
          completedLessons: 9,
          totalLessons: 20,
          quizScores: [78, 82, 75, 80],
          averageScore: 78.8,
          streak: 3,
          status: "struggling",
          joinDate: "2024-01-15",
          certificates: 0,
          engagement: 65,
          weeklyProgress: [5, 8, 12, 6, 10, 8, 4],
          strugglingAreas: ["Greeting Variations", "Complex Phrases"],
          strengths: ["Basic Hello Signs"],
        },
        {
          id: 3,
          name: "Omar Hassan",
          email: "omar.hassan@example.com",
          avatar: "/placeholder.svg?height=40&width=40",
          enrolledCourses: ["Basic LSL Greetings", "Family Signs", "Daily Activities"],
          totalProgress: 72,
          currentCourse: "Family Signs",
          currentLesson: "Parents and Siblings",
          timeSpent: 31.2,
          lastActive: "5 hours ago",
          completedLessons: 28,
          totalLessons: 45,
          quizScores: [85, 90, 88, 92, 87],
          averageScore: 88.4,
          streak: 12,
          status: "active",
          joinDate: "2024-01-08",
          certificates: 1,
          engagement: 88,
          weeklyProgress: [15, 18, 22, 20, 25, 28, 20],
          strugglingAreas: ["Extended Family Terms"],
          strengths: ["Basic Family Signs", "Relationships"],
        },
        {
          id: 4,
          name: "Layla Mansour",
          email: "layla.mansour@example.com",
          avatar: "/placeholder.svg?height=40&width=40",
          enrolledCourses: ["Basic LSL Greetings"],
          totalProgress: 25,
          currentCourse: "Basic LSL Greetings",
          currentLesson: "Basic Hello Signs",
          timeSpent: 6.8,
          lastActive: "3 days ago",
          completedLessons: 5,
          totalLessons: 20,
          quizScores: [65, 70, 68],
          averageScore: 67.7,
          streak: 0,
          status: "at-risk",
          joinDate: "2024-01-20",
          certificates: 0,
          engagement: 35,
          weeklyProgress: [3, 5, 2, 4, 1, 0, 2],
          strugglingAreas: ["Basic Hello Signs", "Sign Formation"],
          strengths: ["Motivation", "Attendance"],
        },
        {
          id: 5,
          name: "Maya Habib",
          email: "maya.habib@example.com",
          avatar: "/placeholder.svg?height=40&width=40",
          enrolledCourses: ["Basic LSL Greetings", "Family Signs"],
          totalProgress: 95,
          currentCourse: "Family Signs",
          currentLesson: "Course Complete",
          timeSpent: 28.7,
          lastActive: "1 hour ago",
          completedLessons: 38,
          totalLessons: 40,
          quizScores: [98, 95, 97, 96, 94],
          averageScore: 96,
          streak: 15,
          status: "excellent",
          joinDate: "2024-01-05",
          certificates: 2,
          engagement: 98,
          weeklyProgress: [20, 25, 30, 28, 32, 35, 30],
          strugglingAreas: [],
          strengths: ["All Areas", "Quick Learner", "Consistent Practice"],
        },
      ]

      const mockStats = {
        totalStudents: mockStudents.length,
        activeStudents: mockStudents.filter((s) => s.status === "active" || s.status === "excellent").length,
        strugglingStudents: mockStudents.filter((s) => s.status === "struggling" || s.status === "at-risk").length,
        averageProgress: Math.round(mockStudents.reduce((acc, s) => acc + s.totalProgress, 0) / mockStudents.length),
        averageEngagement: Math.round(mockStudents.reduce((acc, s) => acc + s.engagement, 0) / mockStudents.length),
        totalHoursSpent: mockStudents.reduce((acc, s) => acc + s.timeSpent, 0),
      }

      setStudents(mockStudents)
      setFilteredStudents(mockStudents)
      setStats(mockStats)
      setLoading(false)
    }

    fetchStudents()
  }, [])

  // Filter and search students
  useEffect(() => {
    const filtered = students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCourse = selectedCourse === "" || student.enrolledCourses.includes(selectedCourse)
      const matchesStatus = selectedStatus === "" || student.status === selectedStatus

      return matchesSearch && matchesCourse && matchesStatus
    })

    // Sort students
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "progress":
          return b.totalProgress - a.totalProgress
        case "engagement":
          return b.engagement - a.engagement
        case "timeSpent":
          return b.timeSpent - a.timeSpent
        case "lastActive":
          return new Date(b.lastActive) - new Date(a.lastActive)
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    setFilteredStudents(filtered)
  }, [students, searchTerm, selectedCourse, selectedStatus, sortBy])

  const getStatusColor = (status) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-200"
      case "active":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "struggling":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "at-risk":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "excellent":
        return <Award className="w-4 h-4" />
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "struggling":
        return <TrendingDown className="w-4 h-4" />
      case "at-risk":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <Users className="w-4 h-4" />
    }
  }

  const handleViewStudent = (studentId) => {
    navigate(`/instructor/student/${studentId}`)
  }

  const handleMessageStudent = (studentId) => {
    navigate(`/instructor/chat?student=${studentId}`)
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
            <div className="h-96 bg-gray-200 rounded-2xl"></div>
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
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Student Progress Monitoring</h1>
            <p className="text-xl text-gray-600">
              Track and analyze your students' learning journey with detailed insights and progress metrics.
            </p>
          </motion.div>

          {/* Statistics Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Students</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalStudents}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Active Students</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.activeStudents}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Progress</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.averageProgress}%</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Target className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Hours</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalHoursSpent.toFixed(1)}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg mb-8"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search students by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                />
              </div>

              {/* Course Filter */}
              <div className="relative min-w-[200px]">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                >
                  <option value="">All Courses</option>
                  <option value="Basic LSL Greetings">Basic LSL Greetings</option>
                  <option value="Family Signs">Family Signs</option>
                  <option value="Daily Activities">Daily Activities</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="relative min-w-[150px]">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                >
                  <option value="">All Status</option>
                  <option value="excellent">Excellent</option>
                  <option value="active">Active</option>
                  <option value="struggling">Struggling</option>
                  <option value="at-risk">At Risk</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="relative min-w-[150px]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                >
                  <option value="progress">Progress</option>
                  <option value="engagement">Engagement</option>
                  <option value="timeSpent">Time Spent</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Students Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredStudents.map((student, index) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all"
                >
                  {/* Student Header */}
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={student.avatar || "/placeholder.svg"}
                      alt={student.name}
                      className="w-12 h-12 rounded-full border-2 border-gray-200"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{student.name}</h3>
                      <p className="text-sm text-gray-600">{student.email}</p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                        student.status,
                      )}`}
                    >
                      {getStatusIcon(student.status)}
                      <span className="ml-1 capitalize">{student.status}</span>
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Overall Progress</span>
                      <span className="text-sm font-bold text-gray-800">{student.totalProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${student.totalProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <Clock className="h-4 w-4 text-blue-600 mr-1" />
                        <span className="text-sm font-medium text-blue-600">Time</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800">{student.timeSpent}h</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <Star className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm font-medium text-green-600">Score</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800">{student.averageScore.toFixed(1)}</p>
                    </div>
                  </div>

                  {/* Current Course */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <BookOpen className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-medium text-gray-600">Current Course</span>
                    </div>
                    <p className="font-semibold text-gray-800">{student.currentCourse}</p>
                    <p className="text-sm text-gray-600">{student.currentLesson}</p>
                  </div>

                  {/* Engagement Score */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Engagement</span>
                      <span className="text-sm font-bold text-gray-800">{student.engagement}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          student.engagement >= 80
                            ? "bg-gradient-to-r from-green-500 to-emerald-500"
                            : student.engagement >= 60
                              ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                              : "bg-gradient-to-r from-red-500 to-pink-500"
                        }`}
                        style={{ width: `${student.engagement}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleViewStudent(student.id)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleMessageStudent(student.id)}
                      className="bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
                    >
                      <MessageSquare className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {filteredStudents.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No students found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentsInstructor
