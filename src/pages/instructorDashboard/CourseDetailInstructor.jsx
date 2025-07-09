"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, Edit, Users, PlayCircle, Clock, Star, BookOpen, Settings, BarChart3, Eye } from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"


const CourseDetailInstructor = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("overview")
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock API call - replace with actual API
    const fetchCourse = async () => {
      try {
        setLoading(true)

        // Mock course data
        const mockCourse = {
          id: courseId,
          title: "Basic LSL Greetings",
          description:
            "Learn fundamental greeting signs in Lebanese Sign Language. This comprehensive course covers essential greetings, polite expressions, and basic conversational starters used in the Lebanese deaf community.",
          thumbnail: "/placeholder.svg?height=300&width=500",
          status: "published",
          students: 45,
          lessons: 12,
          duration: "2 hours",
          rating: 4.8,
          totalRatings: 23,
          level: "Beginner",
          createdAt: "2024-01-15",
          lastUpdated: "2024-01-20",
          price: 49.99,
          language: "Arabic/LSL",
          certificates: true,

          // Course content
          sections: [
            {
              id: 1,
              title: "Introduction to LSL Greetings",
              lessons: 3,
              duration: "25 min",
              videos: [
                { id: 1, title: "Welcome to LSL", duration: "5:30", completed: 85 },
                { id: 2, title: "Basic Hello Signs", duration: "8:15", completed: 72 },
                { id: 3, title: "Greeting Variations", duration: "11:20", completed: 68 },
              ],
            },
            {
              id: 2,
              title: "Common Greeting Phrases",
              lessons: 4,
              duration: "35 min",
              videos: [
                { id: 4, title: "Good Morning/Evening", duration: "7:45", completed: 61 },
                { id: 5, title: "How are you?", duration: "9:30", completed: 58 },
                { id: 6, title: "Nice to meet you", duration: "8:20", completed: 54 },
                { id: 7, title: "Goodbye Signs", duration: "9:15", completed: 52 },
              ],
            },
          ],

          // Student analytics
          studentStats: {
            totalEnrolled: 45,
            activeStudents: 38,
            completionRate: 68,
            averageProgress: 72,
            totalHoursWatched: 156,
            engagementScore: 4.2,
          },

          // Recent activity
          recentActivity: [
            {
              id: 1,
              type: "completion",
              student: "Ahmad Khalil",
              action: "completed lesson 'Basic Hello Signs'",
              time: "2 hours ago",
            },
            {
              id: 2,
              type: "question",
              student: "Sara Hassan",
              action: "asked a question in 'Greeting Variations'",
              time: "4 hours ago",
            },
            {
              id: 3,
              type: "enrollment",
              student: "Omar Najjar",
              action: "enrolled in the course",
              time: "1 day ago",
            },
          ],

          // Reviews
          reviews: [
            {
              id: 1,
              student: "Layla Ahmad",
              rating: 5,
              comment: "Excellent course! The instructor explains everything very clearly.",
              date: "2024-01-18",
            },
            {
              id: 2,
              student: "Mohammed Saab",
              rating: 4,
              comment: "Great content, would love more practice exercises.",
              date: "2024-01-16",
            },
          ],
        }

        setTimeout(() => {
          setCourse(mockCourse)
          setLoading(false)
        }, 1000)
      } catch (error) {
        console.error("Error fetching course:", error)
        setLoading(false)
      }
    }

    fetchCourse()
  }, [courseId])

  const tabs = [
    { id: "overview", label: "Overview", icon: BookOpen },
    { id: "content", label: "Content", icon: PlayCircle },
    { id: "students", label: "Students", icon: Users },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <NavbarInstructor />
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded-2xl mb-8"></div>
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-40 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <NavbarInstructor />
        <div className="pt-16 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course not found</h2>
          <button
            onClick={() => navigate("/instructor/courses")}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Back to Courses
          </button>
        </div>
      </div>
    )
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Course Info Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{course.students}</p>
              <p className="text-sm text-gray-600">Students Enrolled</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-full">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{course.studentStats.completionRate}%</p>
              <p className="text-sm text-gray-600">Completion Rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-full">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{course.rating}</p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-full">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{course.studentStats.totalHoursWatched}</p>
              <p className="text-sm text-gray-600">Hours Watched</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Student Activity</h3>
        <div className="space-y-4">
          {course.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {activity.student
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-gray-800">
                  <span className="font-semibold">{activity.student}</span> {activity.action}
                </p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderContent = () => (
    <div className="space-y-6">
      {course.sections.map((section) => (
        <div key={section.id} className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
              <p className="text-gray-600">
                {section.lessons} lessons • {section.duration}
              </p>
            </div>
            <button className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
              Edit Section
            </button>
          </div>

          <div className="space-y-3">
            {section.videos.map((video) => (
              <div key={video.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <PlayCircle className="h-8 w-8 text-blue-600" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{video.title}</h4>
                  <p className="text-sm text-gray-600">{video.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">{video.completed}% watched</p>
                  <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${video.completed}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  const renderReviews = () => (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Student Reviews</h3>
          <div className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-yellow-500 fill-current" />
            <span className="text-lg font-bold">{course.rating}</span>
            <span className="text-gray-600">({course.totalRatings} reviews)</span>
          </div>
        </div>

        <div className="space-y-4">
          {course.reviews.map((review) => (
            <div key={review.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {review.student
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{review.student}</p>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <NavbarInstructor />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <button
                onClick={() => navigate("/instructor/courses")}
                className="p-2 hover:bg-white/50 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-800">{course.title}</h1>
                <p className="text-gray-600">
                  {course.level} • {course.students} students enrolled
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Course</span>
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <Eye className="h-4 w-4" />
                  <span>Preview</span>
                </button>
              </div>
            </div>

            {/* Course Thumbnail */}
            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img
                src={course.thumbnail || "/placeholder.svg"}
                alt={course.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-lg font-medium">{course.description}</p>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50 mb-8">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "overview" && renderOverview()}
            {activeTab === "content" && renderContent()}
            {activeTab === "reviews" && renderReviews()}
            {activeTab === "students" && (
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
                <p className="text-gray-600">Student management features coming soon...</p>
              </div>
            )}
            {activeTab === "analytics" && (
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
                <p className="text-gray-600">Analytics dashboard coming soon...</p>
              </div>
            )}
            {activeTab === "settings" && (
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
                <p className="text-gray-600">Course settings coming soon...</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailInstructor
