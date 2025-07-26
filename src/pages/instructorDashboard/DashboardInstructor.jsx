"use client"
import { useState, useEffect, useContext } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Link } from "react-router-dom"
import { 
  Users, BookOpen, TrendingUp, Clock, Award, MessageSquare, 
  Plus, Eye, Bell, Star, BarChart3, Home, Bookmark 
} from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"
import { AuthContext } from "../../context/AuthContext"
import { 
  courseAPI, lessonAPI, userAPI, examAPI, 
  ratingAPI 
} from "../../api"

const DashboardInstructor = () => {
  const { user } = useContext(AuthContext)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    completedLessons: 0,
    averageRating: 0,
    engagementRate: 0,
    totalLessons: 0
  })
  const [upcomingClasses, setUpcomingClasses] = useState([])
  const [recentActivity, setRecentActivity] = useState([])
  const [courses, setCourses] = useState([])
  const [ratings, setRatings] = useState([])

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        
        // Fetch all necessary data
        const [
          coursesRes, 
          studentsRes, 
          ratingsRes,
          lessonsRes
        ] = await Promise.all([
          courseAPI.getAll(),
          userAPI.getStudents(),
          ratingAPI.getInstructorRatings(),
          lessonAPI.getByUser(user.id) // Only get lessons for this instructor
        ])
        
        // Calculate stats
        const totalStudents = studentsRes.data?.length || 0
        const totalCourses = coursesRes.data?.length || 0
        const totalLessons = lessonsRes.data?.length || 0
        
        // Calculate average rating
        // Filter ratings for videos by this instructor
        const lessonIds = lessonsRes.data?.map(lesson => lesson.id) || []

        // Filter ratings that match those lessons
        const filteredRatings = ratingsRes.data?.filter(
          rating => lessonIds.includes(rating.lesson_id)
        ) || []


      const avgRating = filteredRatings.length > 0
        ? (
            filteredRatings.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0) / filteredRatings.length
          ).toFixed(1)
        : "0.0"


        
        // Calculate engagement rate (simplified for now)
        const engagementRate = Math.min(100, Math.floor(totalStudents * 2 + totalCourses * 5))
        
        setStats({
          totalStudents,
          totalCourses,
          completedLessons: Math.floor(totalLessons * 0.7), // Simulate some completions
          averageRating: avgRating,
          engagementRate,
          totalLessons
        })
        
        // Set courses (only show courses this instructor teaches)
        const instructorCourses = coursesRes.data?.filter(course => 
          course.instructor_id === user.id
        ) || []
        setCourses(instructorCourses.slice(0, 4))
        
        // Set recent activity (mock data since we removed meetings)
        setRecentActivity([
          {
            id: 1,
            type: "assignment",
            message: "New assignment submitted by Ahmad Khalil",
            time: "2 hours ago",
            icon: BookOpen,
          },
          {
            id: 2,
            type: "question",
            message: "Question posted in Beginner LSL forum",
            time: "4 hours ago",
            icon: MessageSquare,
          },
          {
            id: 3,
            type: "progress",
            message: "5 students completed Chapter 3",
            time: "6 hours ago",
            icon: TrendingUp,
          }
        ])
        
        // Set ratings
        setRatings(filteredRatings.slice(0, 3))

        
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }
    
    if (user) {
      fetchDashboardData()
    }
  }, [user])

const quickActions = [
  {
    title: "Create New Course",
    description: "Build a new LSL course",
    icon: Plus,
    link: "/instructor/course-builder",
    color: "from-green-600 to-emerald-500",
  },
  {
    title: "Grade Exams",
    description: "Review student submissions",
    icon: Award,
    link: "/instructor/exam-grades",
    color: "from-purple-600 to-pink-500",
  },
  {
    title: "View All Courses",
    description: "Manage your courses",
    icon: BookOpen,
    link: "/instructor/courses",
    color: "from-blue-600 to-indigo-500",
  },
  {
    title: "Create Exam",
    description: "Build and assign exams",
    icon: Award, 
    link: "/instructor/exams",
    color: "from-orange-600 to-red-500",
  }
];

  const navigationItems = [
    { name: "Dashboard", path: "/instructor/dashboard", icon: Home },
    { name: "My Courses", path: "/instructor/courses", icon: BookOpen },
    { name: "Exams", path: "/instructor/exams-instructor", icon: BookOpen },
    { name: "Exam Grades", path: "/instructor/exam-grades", icon: Award },
    { name: "All Levels", path: "/instructor/levels", icon: BarChart3 },
    { name: "Students", path: "/instructor/students", icon: Users },
    { name: "Ratings", path: "/instructor/ratings", icon: Star },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 mt-15">
      
      <div className="pt-16 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="mb-6 md:mb-8"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold mb-2">
                    Welcome back, {user?.name || "Instructor"}!
                  </h1>
                  <p className="text-blue-100 text-base md:text-lg">
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="bg-white/20 backdrop-blur-lg rounded-xl p-4 animate-pulse">
                    <Award className="h-10 w-10 md:h-12 md:w-12 text-yellow-300" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500 rounded-full opacity-20"></div>
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500 rounded-full opacity-20"></div>
            </div>
          </motion.div>

          {/* Stats Grid - Improved card layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 md:mb-8">
            {[
              {
                title: "Total Students",
                value: stats.totalStudents,
                icon: Users,
                color: "from-blue-600 to-cyan-500",
                change: `Across ${stats.totalCourses} courses`,
                description: "Students enrolled"
              },
              {
                title: "Your Courses",
                value: stats.totalCourses,
                icon: BookOpen,
                color: "from-green-600 to-emerald-500",
                change: `${stats.totalLessons} total lessons`,
                description: "Courses you teach"
              },
              {
                title: "Avg Rating",
                value: `${stats.averageRating}⭐`,
                icon: Star,
                color: "from-purple-600 to-pink-500",
                change: `${ratings.length} reviews`,
                description: "Student feedback"
              },
              {
                title: "Engagement",
                value: `${stats.engagementRate}%`,
                icon: TrendingUp,
                color: "from-orange-600 to-yellow-500",
                change: `${stats.completedLessons} completed`,
                description: "Student activity"
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                  >
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-gray-500">
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-xl font-bold text-gray-800 mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">

              {/* Quick Actions - Improved grid */}
              
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6 w-full" // Added w-full here
            >
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"> {/* Added w-full here */}
                {quickActions.map((action, index) => (
                  <Link 
                    key={index} 
                    to={action.link} 
                    className="group block w-full" // Added w-full here
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`bg-gradient-to-r ${action.color} p-5 rounded-lg text-white cursor-pointer hover:shadow-md transition-all w-full h-full`} // Added w-full here
                    >
                      <div className="flex items-center space-x-4">
                        <div className="bg-white/20 p-3 rounded-lg">
                          <action.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0"> {/* Added flex-1 and min-w-0 to prevent text overflow */}
                          <h4 className="font-bold text-lg truncate">{action.title}</h4> {/* Added truncate */}
                          <p className="text-sm opacity-90 mt-1 truncate">{action.description}</p> {/* Added truncate */}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>

              {/* Courses Section */}
              {courses.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800">Your Courses</h3>
                    <Link 
                      to="/instructor/courses" 
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                    >
                      View all <span className="ml-1">→</span>
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {courses.map(course => (
                      <div 
                        key={course.id} 
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow flex flex-col"
                      >
                        <div className="flex items-start space-x-3 flex-grow">
                          <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                            <BookOpen className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-bold text-gray-800 line-clamp-2">{course.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              {course.lessons_count || 0} lessons • {course.students_count || 0} students
                            </p>
                            <div className="mt-3 flex items-center">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full" 
                                  style={{ width: `${Math.min(100, (course.completion_rate || 0) * 100)}%` }}
                                ></div>
                              </div>
                              <span className="ml-2 text-xs text-gray-500">
                                {Math.round((course.completion_rate || 0) * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                        <Link
                          to={`/instructor/courses/${course.id}`}
                          className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium inline-block"
                        >
                          View course →
                        </Link>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Column (1/3 width) */}
            <div className="space-y-6">
              {/* Recent Activity */}
              {/* <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-gray-800">Recent Activity</h4>
                  <div className="relative">
                    <Bell className="h-5 w-5 text-gray-400" />
                    {recentActivity.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                        {recentActivity.length}
                      </span>
                    )}
                  </div>
                </div>
                {recentActivity.length > 0 ? (
                  <div className="space-y-3">
                    {recentActivity.map((activity) => (
                      <div 
                        key={activity.id} 
                        className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <activity.icon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800">{activity.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm py-4">No recent activity</p>
                )}
              </motion.div> */}

              {/* Ratings */}
              {ratings.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-gray-800">Recent Ratings</h4>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="ml-1 text-sm font-medium">
                        {stats.averageRating || '0.0'}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {ratings.map(rating => (
                      <div 
                        key={rating.id} 
                        className="border-b pb-3 last:border-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < rating.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(rating.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        {rating.comment && (
                          <p className="text-sm text-gray-700 mt-1 line-clamp-2">
                            "{rating.comment}"
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                          From: {rating.student_name || 'Anonymous'}
                        </p>
                      </div>
                    ))}
                    <Link 
                      to="/instructor/ratings" 
                      className="block text-center text-blue-600 hover:text-blue-700 text-sm font-medium mt-4"
                    >
                      View all ratings
                    </Link>
                  </div>
                </motion.div>
              )}

              {/* Performance Summary */}
              {/* <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-4">This Month</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Lessons Taught</span>
                    <span className="font-bold text-gray-800">{stats.totalLessons}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <span className="text-gray-600">New Reviews</span>
                    <span className="font-bold text-gray-800">{ratings.length}</span>
                  </div> */}
                  {/* <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Course Completions</span>
                    <span className="font-bold text-gray-800"> */}
                      {/* {Math.floor(stats.totalStudents * 0.3)} Simulated */}
                    {/* </span>
                  </div>
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between p-2">
                      <span className="text-gray-600">Engagement Rate</span>
                      <span className="font-bold text-green-600">
                        {stats.engagementRate}%
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardInstructor