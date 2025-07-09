"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Play,
  BookOpen,
  MessageCircle,
  Star,
  ArrowLeft,
  Settings,
  Edit,
  Users,
  Clock,
  Video,
  Eye,
  EyeOff,
  Save,
  X,
  CheckCircle,
  PlayCircle,
  FileText,
  Award,
  Heart,
  Share2,
  Download,
  Flag,
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"

const CourseDetailAdmin = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [currentVideo, setCurrentVideo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    price: 0,
    is_paid: false,
    status: "published",
  })

  // Mock course data with comprehensive content
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 50))

        const mockCourse = {
          id: Number.parseInt(courseId),
          title: "Lebanese Sign Language Fundamentals",
          description:
            "Master the fundamentals of Lebanese Sign Language with this comprehensive course. Learn essential vocabulary, grammar structures, and cultural context to communicate effectively in LSL. Perfect for beginners who want to start their sign language journey with confidence.",
          level_id: 1,
          level_name: "Beginner",
          instructor: "Dr. Ahmad Khalil",
          instructor_id: 1,
          instructor_bio:
            "Dr. Ahmad Khalil is a certified LSL interpreter with over 15 years of experience in deaf education and sign language instruction.",
          instructor_avatar: "/placeholder.svg?height=80&width=80",
          is_paid: false,
          price: 0,
          thumbnail: "/placeholder.svg?height=400&width=600",
          duration: "8h 30m",
          lessons: 24,
          videos: 45,
          students: 1247,
          rating: 4.8,
          review: 156,
          created_at: "2024-01-15T09:00:00Z",
          updated_at: "2024-01-15T09:00:00Z",
          status: "published",
          order: 1,
          tags: ["Sign Language", "Communication", "Beginner", "Culture", "LSL"],
          learning_objectives: [
            "Master the LSL alphabet and number system (1-100)",
            "Learn 200+ essential vocabulary words for daily communication",
            "Understand basic grammar structures and sentence formation",
            "Practice everyday conversations and social interactions",
            "Develop cultural awareness and deaf community understanding",
            "Build confidence in sign language communication",
          ],
          requirements: [
            "No prior sign language experience required",
            "Willingness to practice regularly (15-30 minutes daily recommended)",
            "Access to video content and stable internet connection",
            "Webcam recommended for practice sessions (optional)",
          ],
          course_content: [
            {
              id: 1,
              title: "Introduction to Lebanese Sign Language",
              lessons: [
                {
                  id: 1,
                  title: "Welcome to LSL",
                  duration: "5:30",
                  type: "video",
                  is_free: true,
                  description: "Introduction to the course and Lebanese Sign Language basics",
                },
                {
                  id: 2,
                  title: "History of LSL",
                  duration: "8:15",
                  type: "video",
                  is_free: true,
                  description: "Learn about the origins and development of Lebanese Sign Language",
                },
                {
                  id: 3,
                  title: "Deaf Culture in Lebanon",
                  duration: "12:45",
                  type: "video",
                  is_free: false,
                  description: "Understanding the deaf community and culture in Lebanon",
                },
              ],
            },
            {
              id: 2,
              title: "LSL Alphabet and Numbers",
              lessons: [
                {
                  id: 4,
                  title: "LSL Alphabet A-M",
                  duration: "15:20",
                  type: "video",
                  is_free: false,
                  description: "Learn the first half of the LSL alphabet with practice exercises",
                },
                {
                  id: 5,
                  title: "LSL Alphabet N-Z",
                  duration: "14:30",
                  type: "video",
                  is_free: false,
                  description: "Complete the LSL alphabet and practice fingerspelling",
                },
                {
                  id: 6,
                  title: "Numbers 1-20",
                  duration: "10:45",
                  type: "video",
                  is_free: false,
                  description: "Master basic numbers in Lebanese Sign Language",
                },
                {
                  id: 7,
                  title: "Numbers 21-100",
                  duration: "12:15",
                  type: "video",
                  is_free: false,
                  description: "Learn larger numbers and counting techniques",
                },
              ],
            },
            {
              id: 3,
              title: "Basic Vocabulary",
              lessons: [
                {
                  id: 8,
                  title: "Family Members",
                  duration: "18:30",
                  type: "video",
                  is_free: false,
                  description: "Essential signs for family relationships and introductions",
                },
                {
                  id: 9,
                  title: "Common Greetings",
                  duration: "16:45",
                  type: "video",
                  is_free: false,
                  description: "Learn how to greet people and basic social interactions",
                },
                {
                  id: 10,
                  title: "Days and Time",
                  duration: "20:15",
                  type: "video",
                  is_free: false,
                  description: "Master time-related vocabulary and expressions",
                },
              ],
            },
            {
              id: 4,
              title: "Grammar Fundamentals",
              lessons: [
                {
                  id: 11,
                  title: "Sentence Structure",
                  duration: "22:30",
                  type: "video",
                  is_free: false,
                  description: "Understanding basic LSL grammar and word order",
                },
                {
                  id: 12,
                  title: "Questions and Answers",
                  duration: "19:45",
                  type: "video",
                  is_free: false,
                  description: "Learn to ask and answer questions in LSL",
                },
              ],
            },
          ],
          students_enrolled: [
            {
              id: 1,
              name: "Sarah Ahmed",
              email: "sarah@example.com",
              enrolled_date: "2024-01-10",
              progress: 85,
              last_activity: "2024-01-20",
            },
            {
              id: 2,
              name: "Omar Hassan",
              email: "omar@example.com",
              enrolled_date: "2024-01-12",
              progress: 62,
              last_activity: "2024-01-19",
            },
            {
              id: 3,
              name: "Layla Mansour",
              email: "layla@example.com",
              enrolled_date: "2024-01-08",
              progress: 94,
              last_activity: "2024-01-21",
            },
          ],
          qa_questions: [
            {
              id: 1,
              student_name: "Sarah Ahmed",
              question: "How do I practice the alphabet signs more effectively?",
              answer: "Practice in front of a mirror and record yourself to check your hand shapes.",
              date: "2024-01-18",
              is_answered: true,
            },
            {
              id: 2,
              student_name: "Omar Hassan",
              question: "Are there any mobile apps to supplement this course?",
              answer: "",
              date: "2024-01-20",
              is_answered: false,
            },
          ],
          reviews: [
            {
              id: 1,
              student_name: "Sarah Ahmed",
              rating: 5,
              comment: "Excellent course! Dr. Khalil explains everything clearly and the video quality is outstanding.",
              date: "2024-01-15",
            },
            {
              id: 2,
              student_name: "Omar Hassan",
              rating: 4,
              comment: "Great content, but I wish there were more practice exercises.",
              date: "2024-01-12",
            },
            {
              id: 3,
              student_name: "Layla Mansour",
              rating: 5,
              comment: "This course changed my life! I can now communicate with my deaf cousin.",
              date: "2024-01-10",
            },
          ],
        }

        setCourse(mockCourse)
        setCurrentVideo(mockCourse.course_content[0].lessons[0])
        setEditForm({
          title: mockCourse.title,
          description: mockCourse.description,
          price: mockCourse.price,
          is_paid: mockCourse.is_paid,
          status: mockCourse.status,
        })
      } catch (error) {
        console.error("Error fetching course:", error)
        navigate("/admin/courses")
      } finally {
        setLoading(false)
      }
    }

    if (courseId) {
      fetchCourse()
    }
  }, [courseId, navigate])

  const handleVideoSelect = (lesson) => {
    setCurrentVideo(lesson)
  }

  const handleEditToggle = () => {
    setIsEditing(!isEditing)
    if (isEditing) {
      // Reset form if canceling
      setEditForm({
        title: course.title,
        description: course.description,
        price: course.price,
        is_paid: course.is_paid,
        status: course.status,
      })
    }
  }

  const handleSaveChanges = async () => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update course data
      setCourse({
        ...course,
        ...editForm,
        updated_at: new Date().toISOString(),
      })

      setIsEditing(false)
      alert("Course updated successfully!")
    } catch (error) {
      alert("Error updating course: " + error.message)
    }
  }

  const handleStatusToggle = async () => {
    try {
      const newStatus = course.status === "published" ? "draft" : "published"

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      setCourse({
        ...course,
        status: newStatus,
        updated_at: new Date().toISOString(),
      })

      alert(`Course ${newStatus === "published" ? "published" : "unpublished"} successfully!`)
    } catch (error) {
      alert("Error updating course status: " + error.message)
    }
  }

  const tabs = [
    { id: "overview", label: "Overview", icon: BookOpen },
    { id: "content", label: "Course Content", icon: Play },
    { id: "students", label: "Students", icon: Users },
    { id: "qa", label: "Q&A", icon: MessageCircle },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <NavbarAdmin />
        <div className="flex items-center justify-center h-96 pt-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <NavbarAdmin />
        <div className="max-w-4xl mx-auto px-4 py-8 pt-24">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h2>
            <button
              onClick={() => navigate("/admin/courses")}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <NavbarAdmin />

      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/admin/courses")}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </motion.button>
                <div className="flex items-center gap-4">
                  <img
                    src={course.instructor_avatar || "/placeholder.svg"}
                    alt={course.instructor}
                    className="w-12 h-12 rounded-full border-2 border-purple-200"
                  />
                  <div>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.title}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        className="text-2xl font-bold text-gray-900 bg-transparent border-b-2 border-purple-500 focus:outline-none w-full"
                      />
                    ) : (
                      <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                    )}
                    <p className="text-gray-600">by {course.instructor}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-medium">{course.rating}</span>
                  <span>({course.students.toLocaleString()} students)</span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      course.status === "published"
                        ? "bg-green-100 text-green-800 border border-green-200"
                        : "bg-yellow-100 text-yellow-800 border border-yellow-200"
                    }`}
                  >
                    {course.status}
                  </span>

                  {course.is_paid ? (
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium border border-purple-200">
                      ${course.price}
                    </span>
                  ) : (
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium border border-blue-200">
                      FREE
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStatusToggle}
                    className={`p-2 rounded-lg transition-colors ${
                      course.status === "published"
                        ? "text-green-600 hover:bg-green-100"
                        : "text-yellow-600 hover:bg-yellow-100"
                    }`}
                    title={course.status === "published" ? "Unpublish Course" : "Publish Course"}
                  >
                    {course.status === "published" ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </motion.button>

                  {isEditing ? (
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSaveChanges}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                        title="Save Changes"
                      >
                        <Save className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleEditToggle}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        title="Cancel"
                      >
                        <X className="w-5 h-5" />
                      </motion.button>
                    </div>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleEditToggle}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Edit Course"
                    >
                      <Edit className="w-5 h-5" />
                    </motion.button>
                  )}
                </div>
              </div>
            </div>

            {/* Course Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200"
              >
                <Video className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{course.videos}</p>
                <p className="text-sm text-gray-600">Videos</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200"
              >
                <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{course.students.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Students</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200"
              >
                <Clock className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{course.duration}</p>
                <p className="text-sm text-gray-600">Duration</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200"
              >
                <Star className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-orange-600">{course.rating}</p>
                <p className="text-sm text-gray-600">Rating</p>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Video Player Area */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl mb-6 aspect-video flex items-center justify-center relative overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                {currentVideo ? (
                  <div className="text-white text-center z-10">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-6 mb-4 mx-auto w-fit"
                    >
                      <PlayCircle className="w-16 h-16 mx-auto text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">{currentVideo.title}</h3>
                    <p className="text-gray-300 mb-2">Duration: {currentVideo.duration}</p>
                    <p className="text-gray-400 text-sm max-w-md mx-auto">{currentVideo.description}</p>
                    <div className="flex items-center justify-center gap-4 mt-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          currentVideo.is_free
                            ? "bg-green-500/20 text-green-300 border border-green-500/30"
                            : "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                        }`}
                      >
                        {currentVideo.is_free ? "Free Preview" : "Premium Content"}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-white text-center z-10">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-6 mb-4 mx-auto w-fit"
                    >
                      <Play className="w-16 h-16 mx-auto text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">Course Preview</h3>
                    <p className="text-gray-300">Select a lesson to preview content</p>
                  </div>
                )}
              </motion.div>

              {/* Tab Navigation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 mb-6"
              >
                <div className="flex overflow-x-auto">
                  {tabs.map((tab) => {
                    const IconComponent = tab.icon
                    return (
                      <motion.button
                        key={tab.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                          activeTab === tab.id
                            ? "border-purple-500 text-purple-600 bg-purple-50"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                        {tab.label}
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>

              {/* Tab Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
              >
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-4">Course Description</h3>
                      {isEditing ? (
                        <textarea
                          value={editForm.description}
                          onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                          className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                          rows="6"
                        />
                      ) : (
                        <p className="text-gray-600 leading-relaxed">{course.description}</p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                          What You'll Learn
                        </h4>
                        <ul className="space-y-3">
                          {course.learning_objectives.map((objective, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start"
                            >
                              <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              <span className="text-gray-600">{objective}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                          <FileText className="w-5 h-5 text-blue-500 mr-2" />
                          Requirements
                        </h4>
                        <ul className="space-y-3">
                          {course.requirements.map((requirement, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start"
                            >
                              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              <span className="text-gray-600">{requirement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Instructor Info */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                        <Users className="w-5 h-5 text-purple-500 mr-2" />
                        About the Instructor
                      </h4>
                      <div className="flex items-start gap-4">
                        <img
                          src={course.instructor_avatar || "/placeholder.svg"}
                          alt={course.instructor}
                          className="w-16 h-16 rounded-full border-2 border-purple-200"
                        />
                        <div>
                          <h5 className="font-semibold text-gray-800">{course.instructor}</h5>
                          <p className="text-gray-600 text-sm mt-1">{course.instructor_bio}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "content" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Course Content</h3>
                    <div className="space-y-4">
                      {course.course_content.map((section, sectionIndex) => (
                        <motion.div
                          key={section.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: sectionIndex * 0.1 }}
                          className="border border-gray-200 rounded-lg overflow-hidden"
                        >
                          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                            <h4 className="font-semibold text-gray-800 flex items-center">
                              <BookOpen className="w-4 h-4 mr-2 text-purple-500" />
                              Section {section.id}: {section.title}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">{section.lessons.length} lessons</p>
                          </div>
                          <div className="divide-y divide-gray-200">
                            {section.lessons.map((lesson, lessonIndex) => (
                              <motion.div
                                key={lesson.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: (sectionIndex * section.lessons.length + lessonIndex) * 0.05 }}
                                className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                                  currentVideo?.id === lesson.id ? "bg-purple-50 border-l-4 border-purple-500" : ""
                                }`}
                                onClick={() => handleVideoSelect(lesson)}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div
                                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                        lesson.is_free ? "bg-green-100 text-green-600" : "bg-purple-100 text-purple-600"
                                      }`}
                                    >
                                      <PlayCircle className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <h5 className="font-medium text-gray-800">{lesson.title}</h5>
                                      <p className="text-sm text-gray-600">{lesson.description}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-500">{lesson.duration}</span>
                                    {lesson.is_free && (
                                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                        Free
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "students" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800">Enrolled Students</h3>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {course.students_enrolled.length} students
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-semibold text-gray-800">Student</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-800">Enrolled</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-800">Progress</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-800">Last Activity</th>
                          </tr>
                        </thead>
                        <tbody>
                          {course.students_enrolled.map((student, index) => (
                            <motion.tr
                              key={student.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="border-b border-gray-100 hover:bg-gray-50"
                            >
                              <td className="py-3 px-4">
                                <div>
                                  <p className="font-medium text-gray-800">{student.name}</p>
                                  <p className="text-sm text-gray-600">{student.email}</p>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-gray-600">{student.enrolled_date}</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-20 bg-gray-200 rounded-full h-2">
                                    <div
                                      className="bg-purple-500 h-2 rounded-full"
                                      style={{ width: `${student.progress}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-sm text-gray-600">{student.progress}%</span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-gray-600">{student.last_activity}</td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === "qa" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800">Questions & Answers</h3>
                      <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                        {course.qa_questions.filter((q) => !q.is_answered).length} pending
                      </span>
                    </div>
                    <div className="space-y-4">
                      {course.qa_questions.map((qa, index) => (
                        <motion.div
                          key={qa.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`border rounded-lg p-4 ${
                            qa.is_answered ? "border-green-200 bg-green-50" : "border-orange-200 bg-orange-50"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-medium text-gray-800">{qa.student_name}</p>
                              <p className="text-sm text-gray-600">{qa.date}</p>
                            </div>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                qa.is_answered ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                              }`}
                            >
                              {qa.is_answered ? "Answered" : "Pending"}
                            </span>
                          </div>
                          <div className="mb-3">
                            <p className="text-gray-700 font-medium mb-1">Question:</p>
                            <p className="text-gray-600">{qa.question}</p>
                          </div>
                          {qa.is_answered && (
                            <div>
                              <p className="text-gray-700 font-medium mb-1">Answer:</p>
                              <p className="text-gray-600">{qa.answer}</p>
                            </div>
                          )}
                          {!qa.is_answered && (
                            <div className="mt-3">
                              <textarea
                                placeholder="Type your answer here..."
                                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                                rows="3"
                              />
                              <button className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                                Submit Answer
                              </button>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800">Student Reviews</h3>
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="font-semibold">{course.rating}</span>
                        <span className="text-gray-600">({course.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {course.reviews.map((review, index) => (
                        <motion.div
                          key={review.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border border-gray-200 rounded-lg p-4 bg-white"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-medium text-gray-800">{review.student_name}</p>
                              <div className="flex items-center gap-1 mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="text-sm text-gray-600">{review.date}</span>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                          <div className="flex items-center gap-2 mt-3">
                            <button className="text-gray-500 hover:text-red-500 transition-colors">
                              <Heart className="w-4 h-4" />
                            </button>
                            <button className="text-gray-500 hover:text-blue-500 transition-colors">
                              <Share2 className="w-4 h-4" />
                            </button>
                            <button className="text-gray-500 hover:text-orange-500 transition-colors">
                              <Flag className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "settings" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">Course Settings</h3>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Course Status</label>
                        <select
                          value={editForm.status}
                          onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Course Type</label>
                        <div className="flex items-center space-x-4">
                          <label className="flex items-center">
                            <input
                              type="radio"
                              name="courseType"
                              checked={!editForm.is_paid}
                              onChange={() => setEditForm({ ...editForm, is_paid: false, price: 0 })}
                              className="mr-2 text-purple-600"
                            />
                            Free
                          </label>
                          <label className="flex items-center">
                            <input
                              type="radio"
                              name="courseType"
                              checked={editForm.is_paid}
                              onChange={() => setEditForm({ ...editForm, is_paid: true })}
                              className="mr-2 text-purple-600"
                            />
                            Paid
                          </label>
                        </div>
                      </div>

                      {editForm.is_paid && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                          <input
                            type="number"
                            value={editForm.price}
                            onChange={(e) =>
                              setEditForm({ ...editForm, price: Number.parseFloat(e.target.value) || 0 })
                            }
                            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            min="0"
                            step="0.01"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSaveChanges}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                      >
                        <Save className="h-5 w-5" />
                        <span>Save Settings</span>
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-4"
                >
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Settings className="w-4 h-4 mr-2 text-purple-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(`/admin/course-builder`)}
                      className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all flex items-center justify-center"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Course
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleStatusToggle}
                      className={`w-full py-2 px-4 rounded-lg transition-all flex items-center justify-center ${
                        course.status === "published"
                          ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:shadow-lg"
                          : "bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-lg"
                      }`}
                    >
                      {course.status === "published" ? (
                        <>
                          <EyeOff className="h-4 w-4 mr-2" />
                          Unpublish
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 mr-2" />
                          Publish
                        </>
                      )}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-gray-500 to-gray-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all flex items-center justify-center"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </motion.button>
                  </div>
                </motion.div>

                {/* Course Info */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-4"
                >
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-purple-500" />
                    Course Details
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Level:</span>
                      <span className="font-medium">{course.level_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lessons:</span>
                      <span className="font-medium">{course.lessons}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Videos:</span>
                      <span className="font-medium">{course.videos}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-medium">{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reviews:</span>
                      <span className="font-medium">{course.reviews}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Created:</span>
                      <span className="font-medium">{new Date(course.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Updated:</span>
                      <span className="font-medium">{new Date(course.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-medium text-gray-700 mb-2">Tags</p>
                    <div className="flex flex-wrap gap-1">
                      {course.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full border border-purple-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Performance Metrics */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-4"
                >
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-purple-500" />
                    Performance
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Completion Rate</span>
                      <span className="text-sm font-medium text-green-600">78%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Avg. Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Revenue</span>
                      <span className="text-sm font-medium text-purple-600">
                        ${course.is_paid ? (course.price * course.students * 0.7).toFixed(0) : "0"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailAdmin
