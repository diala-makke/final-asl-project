"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  Filter,
  Plus,
  BookOpen,
  Users,
  Star,
  Clock,
  Edit,
  Eye,
  Trash2,
  MoreVertical,
  TrendingUp,
  PlayCircle,
} from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"

const CoursesInstructor = () => {
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockCourses = [
        {
          id: 1,
          title: "Basic LSL Greetings",
          description: "Learn fundamental greeting signs in Lebanese Sign Language",
          thumbnail: "/placeholder.svg?height=200&width=300",
          status: "published",
          students: 45,
          lessons: 12,
          duration: "2 hours",
          rating: 4.8,
          totalRatings: 23,
          revenue: 2205,
          createdAt: "2024-01-15",
          lastUpdated: "2024-01-20",
          completionRate: 78,
          engagementScore: 4.2,
          category: "Beginner",
        },
        {
          id: 2,
          title: "Family Signs in LSL",
          description: "Master family-related signs and relationships in Lebanese Sign Language",
          thumbnail: "/placeholder.svg?height=200&width=300",
          status: "published",
          students: 32,
          lessons: 15,
          duration: "2.5 hours",
          rating: 4.6,
          totalRatings: 18,
          revenue: 1568,
          createdAt: "2024-01-10",
          lastUpdated: "2024-01-18",
          completionRate: 65,
          engagementScore: 3.9,
          category: "Beginner",
        },
        {
          id: 3,
          title: "Daily Activities in LSL",
          description: "Common daily activity signs for practical communication",
          thumbnail: "/placeholder.svg?height=200&width=300",
          status: "draft",
          students: 0,
          lessons: 18,
          duration: "3 hours",
          rating: 0,
          totalRatings: 0,
          revenue: 0,
          createdAt: "2024-01-22",
          lastUpdated: "2024-01-22",
          completionRate: 0,
          engagementScore: 0,
          category: "Intermediate",
        },
        {
          id: 4,
          title: "LSL Conversation Starters",
          description: "Build confidence in LSL conversations with practical phrases",
          thumbnail: "/placeholder.svg?height=200&width=300",
          status: "published",
          students: 28,
          lessons: 10,
          duration: "1.5 hours",
          rating: 4.9,
          totalRatings: 15,
          revenue: 1372,
          createdAt: "2024-01-08",
          lastUpdated: "2024-01-16",
          completionRate: 82,
          engagementScore: 4.5,
          category: "Intermediate",
        },
        {
          id: 5,
          title: "Advanced LSL Grammar",
          description: "Deep dive into LSL grammar structures and complex expressions",
          thumbnail: "/placeholder.svg?height=200&width=300",
          status: "review",
          students: 0,
          lessons: 20,
          duration: "4 hours",
          rating: 0,
          totalRatings: 0,
          revenue: 0,
          createdAt: "2024-01-20",
          lastUpdated: "2024-01-21",
          completionRate: 0,
          engagementScore: 0,
          category: "Advanced",
        },
      ]

      const mockStats = {
        totalCourses: mockCourses.length,
        publishedCourses: mockCourses.filter((c) => c.status === "published").length,
        totalStudents: mockCourses.reduce((acc, c) => acc + c.students, 0),
        totalRevenue: mockCourses.reduce((acc, c) => acc + c.revenue, 0),
        averageRating: mockCourses
          .filter((c) => c.rating > 0)
          .reduce((acc, c, _, arr) => acc + c.rating / arr.length, 0)
          .toFixed(1),
        averageCompletion: Math.round(
          mockCourses
            .filter((c) => c.completionRate > 0)
            .reduce((acc, c, _, arr) => acc + c.completionRate / arr.length, 0),
        ),
      }

      setCourses(mockCourses)
      setFilteredCourses(mockCourses)
      setStats(mockStats)
      setLoading(false)
    }

    fetchCourses()
  }, [])

  // Filter and search courses
  useEffect(() => {
    const filtered = courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = selectedStatus === "" || course.status === selectedStatus

      return matchesSearch && matchesStatus
    })

    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.lastUpdated) - new Date(a.lastUpdated)
        case "students":
          return b.students - a.students
        case "rating":
          return b.rating - a.rating
        case "revenue":
          return b.revenue - a.revenue
        case "title":
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

    setFilteredCourses(filtered)
  }, [courses, searchTerm, selectedStatus, sortBy])

  const getStatusColor = (status) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200"
      case "draft":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "review":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const handleCreateCourse = () => {
    navigate("/instructor/course-builder")
  }

  const handleViewCourse = (courseId) => {
    navigate(`/instructor/course/${courseId}`)
  }

  const handleEditCourse = (courseId) => {
    navigate(`/instructor/course/${courseId}/edit`)
  }

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))
        setCourses(courses.filter((course) => course.id !== courseId))
      } catch (err) {
        alert("Error deleting course: " + err.message)
      }
    }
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
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">My Courses</h1>
                <p className="text-xl text-gray-600">
                  Manage your Lebanese Sign Language courses and track their performance.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCreateCourse}
                className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Create New Course</span>
              </motion.button>
            </div>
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Courses</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalCourses}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Students</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalStudents}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Rating</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.averageRating}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-800">${stats.totalRevenue}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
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
                  placeholder="Search courses by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                />
              </div>

              {/* Status Filter */}
              <div className="relative min-w-[150px]">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                >
                  <option value="">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="review">Under Review</option>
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
                  <option value="students">Most Students</option>
                  <option value="rating">Highest Rated</option>
                  <option value="revenue">Highest Revenue</option>
                  <option value="title">Alphabetical</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Courses Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/50 shadow-lg hover:shadow-xl transition-all group"
                >
                  {/* Course Thumbnail */}
                  <div className="relative">
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          course.status,
                        )}`}
                      >
                        {course.status}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="relative">
                        <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                          <MoreVertical className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Course Content */}
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{course.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">{course.description}</p>
                    </div>

                    {/* Course Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-center mb-1">
                          <Users className="h-4 w-4 text-blue-600 mr-1" />
                          <span className="text-sm font-medium text-blue-600">Students</span>
                        </div>
                        <p className="text-lg font-bold text-gray-800">{course.students}</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-center mb-1">
                          <Star className="h-4 w-4 text-green-600 mr-1" />
                          <span className="text-sm font-medium text-green-600">Rating</span>
                        </div>
                        <p className="text-lg font-bold text-gray-800">
                          {course.rating > 0 ? course.rating.toFixed(1) : "N/A"}
                        </p>
                      </div>
                    </div>

                    {/* Course Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <PlayCircle className="h-4 w-4" />
                          <span>{course.lessons} lessons</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                      </div>
                      {course.status === "published" && (
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>Completion Rate: {course.completionRate}%</span>
                          <span>Revenue: ${course.revenue}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleViewCourse(course.id)}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleEditCourse(course.id)}
                        className="bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleDeleteCourse(course.id)}
                        className="bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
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
          {filteredCourses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No courses found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || selectedStatus
                  ? "Try adjusting your search or filters"
                  : "Create your first course to get started"}
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCreateCourse}
                className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
              >
                <Plus className="h-5 w-5" />
                <span>Create Your First Course</span>
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CoursesInstructor
