"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { BookOpen, Users, Star, Clock, Award, Target, BarChart3, PlayCircle, Eye, ChevronRight } from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"

const LevelsInstructor = () => {
  const navigate = useNavigate()
  const [levels, setLevels] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLevels = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockLevels = [
        {
          id: 1,
          title: "Beginner Level",
          description: "Foundation of Lebanese Sign Language - perfect for newcomers",
          courses: [
            {
              id: 1,
              title: "Basic LSL Greetings",
              instructor: "You",
              students: 45,
              rating: 4.8,
              lessons: 12,
              duration: "2 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
            {
              id: 2,
              title: "Family Signs in LSL",
              instructor: "You",
              students: 32,
              rating: 4.6,
              lessons: 15,
              duration: "2.5 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
            {
              id: 11,
              title: "Numbers and Counting",
              instructor: "Sarah Ahmed",
              students: 67,
              rating: 4.7,
              lessons: 8,
              duration: "1.5 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
          ],
          totalStudents: 144,
          averageRating: 4.7,
          totalCourses: 8,
          yourCourses: 2,
          completionRate: 78,
          color: "from-green-400 to-emerald-500",
          bgColor: "from-green-50 to-emerald-50",
        },
        {
          id: 2,
          title: "Intermediate Level",
          description: "Build upon basics with more complex signs and conversations",
          courses: [
            {
              id: 4,
              title: "LSL Conversation Starters",
              instructor: "You",
              students: 28,
              rating: 4.9,
              lessons: 10,
              duration: "1.5 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
            {
              id: 12,
              title: "Workplace Communication",
              instructor: "Omar Hassan",
              students: 41,
              rating: 4.5,
              lessons: 14,
              duration: "2.8 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
            {
              id: 13,
              title: "Emotions and Feelings",
              instructor: "Layla Mansour",
              students: 35,
              rating: 4.6,
              lessons: 12,
              duration: "2.2 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
          ],
          totalStudents: 104,
          averageRating: 4.7,
          totalCourses: 6,
          yourCourses: 1,
          completionRate: 65,
          color: "from-blue-400 to-cyan-500",
          bgColor: "from-blue-50 to-cyan-50",
        },
        {
          id: 3,
          title: "Advanced Level",
          description: "Master complex LSL structures and professional communication",
          courses: [
            {
              id: 5,
              title: "Advanced LSL Grammar",
              instructor: "You",
              students: 0,
              rating: 0,
              lessons: 20,
              duration: "4 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
              status: "draft",
            },
            {
              id: 14,
              title: "Professional LSL",
              instructor: "Ahmad Khalil",
              students: 23,
              rating: 4.8,
              lessons: 18,
              duration: "3.5 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
          ],
          totalStudents: 23,
          averageRating: 4.8,
          totalCourses: 4,
          yourCourses: 1,
          completionRate: 45,
          color: "from-purple-400 to-pink-500",
          bgColor: "from-purple-50 to-pink-50",
        },
        {
          id: 4,
          title: "Expert Level",
          description: "Specialized LSL for interpreters and advanced practitioners",
          courses: [
            {
              id: 15,
              title: "LSL Interpretation Techniques",
              instructor: "Maya Habib",
              students: 12,
              rating: 4.9,
              lessons: 25,
              duration: "5 hours",
              thumbnail: "/placeholder.svg?height=150&width=200",
            },
          ],
          totalStudents: 12,
          averageRating: 4.9,
          totalCourses: 2,
          yourCourses: 0,
          completionRate: 85,
          color: "from-orange-400 to-red-500",
          bgColor: "from-orange-50 to-red-50",
        },
      ]

      const mockStats = {
        totalLevels: mockLevels.length,
        totalCourses: mockLevels.reduce((acc, level) => acc + level.totalCourses, 0),
        yourCourses: mockLevels.reduce((acc, level) => acc + level.yourCourses, 0),
        totalStudents: mockLevels.reduce((acc, level) => acc + level.totalStudents, 0),
        averageRating: (mockLevels.reduce((acc, level) => acc + level.averageRating, 0) / mockLevels.length).toFixed(1),
        averageCompletion: Math.round(
          mockLevels.reduce((acc, level) => acc + level.completionRate, 0) / mockLevels.length,
        ),
      }

      setLevels(mockLevels)
      setStats(mockStats)
      setLoading(false)
    }

    fetchLevels()
  }, [])

  const handleViewCourse = (courseId) => {
    navigate(`/instructor/course/${courseId}`)
  }

  const handleCreateCourse = (levelId) => {
    navigate(`/instructor/course-builder?level=${levelId}`)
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
            <div className="space-y-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-96 bg-gray-200 rounded-2xl"></div>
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
            <h1 className="text-4xl font-bold text-gray-800 mb-4">LSL Learning Levels</h1>
            <p className="text-xl text-gray-600">
              Explore all learning levels and courses in the Lebanese Sign Language curriculum. See where your courses
              fit in the learning journey.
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Levels</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalLevels}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Target className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Your Courses</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {stats.yourCourses}/{stats.totalCourses}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Students</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalStudents}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Rating</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.averageRating}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Levels */}
          <div className="space-y-8">
            {levels.map((level, levelIndex) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: levelIndex * 0.1 }}
                className={`bg-gradient-to-br ${level.bgColor} rounded-3xl p-8 border border-white/50 shadow-lg`}
              >
                {/* Level Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${level.color} rounded-2xl flex items-center justify-center`}
                    >
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">{level.title}</h2>
                      <p className="text-gray-600">{level.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCreateCourse(level.id)}
                    className={`bg-gradient-to-r ${level.color} text-white px-4 py-2 rounded-xl font-medium hover:shadow-lg transition-all flex items-center space-x-2`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Add Course</span>
                  </button>
                </div>

                {/* Level Stats */}
                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <BookOpen className="h-5 w-5 text-gray-600 mr-1" />
                      <span className="text-sm font-medium text-gray-600">Courses</span>
                    </div>
                    <p className="text-xl font-bold text-gray-800">
                      {level.yourCourses}/{level.totalCourses}
                    </p>
                  </div>
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-5 w-5 text-gray-600 mr-1" />
                      <span className="text-sm font-medium text-gray-600">Students</span>
                    </div>
                    <p className="text-xl font-bold text-gray-800">{level.totalStudents}</p>
                  </div>
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Star className="h-5 w-5 text-gray-600 mr-1" />
                      <span className="text-sm font-medium text-gray-600">Rating</span>
                    </div>
                    <p className="text-xl font-bold text-gray-800">{level.averageRating.toFixed(1)}</p>
                  </div>
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <BarChart3 className="h-5 w-5 text-gray-600 mr-1" />
                      <span className="text-sm font-medium text-gray-600">Completion</span>
                    </div>
                    <p className="text-xl font-bold text-gray-800">{level.completionRate}%</p>
                  </div>
                </div>

                {/* Courses Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {level.courses.map((course) => (
                    <motion.div
                      key={course.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/50 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                      onClick={() => handleViewCourse(course.id)}
                    >
                      <img
                        src={course.thumbnail || "/placeholder.svg"}
                        alt={course.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-gray-800 text-sm line-clamp-1">{course.title}</h3>
                          {course.instructor === "You" && (
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                              Your Course
                            </span>
                          )}
                          {course.status === "draft" && (
                            <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full font-medium">
                              Draft
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 mb-3">by {course.instructor}</p>

                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div className="text-center p-2 bg-blue-50 rounded-lg">
                            <Users className="h-3 w-3 text-blue-600 mx-auto mb-1" />
                            <p className="text-xs font-bold text-gray-800">{course.students}</p>
                          </div>
                          <div className="text-center p-2 bg-yellow-50 rounded-lg">
                            <Star className="h-3 w-3 text-yellow-600 mx-auto mb-1" />
                            <p className="text-xs font-bold text-gray-800">
                              {course.rating > 0 ? course.rating.toFixed(1) : "N/A"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <div className="flex items-center space-x-1">
                            <PlayCircle className="h-3 w-3" />
                            <span>{course.lessons} lessons</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{course.duration}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleViewCourse(course.id)
                            }}
                            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-xs font-medium"
                          >
                            <Eye className="h-3 w-3" />
                            <span>View Details</span>
                          </button>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LevelsInstructor
