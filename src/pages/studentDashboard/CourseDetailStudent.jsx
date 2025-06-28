"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Play, BookOpen, MessageCircle, Bell, Star, ArrowLeft, Settings } from "lucide-react"
import NavbarStudent from "../../components/studentComponent/NavbarStudent"
import VideoPlaylist from "../../components/studentComponent/VideoPlaylist"
import QASection from "../../components/common/QASection"
import AnnouncementsSection from "../../components/common/AnnoucementsSection"
import ReviewsSection from "../../components/common/ReviewsSection"
import CourseOverview from "../../components/studentComponent/CourseOverview"

// Sample courses data - moved here to avoid import issues
const SAMPLE_COURSES = [
  {
    id: 1,
    title: "Complete Lebanese Sign Language Course",
    instructor: "Dr. Ahmad Khalil",
    description:
      "Master Lebanese Sign Language from basics to advanced conversation. Learn alphabet, numbers, common phrases, and cultural context.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    duration: "8h 30m",
    lessons: 45,
    level: "Beginner to Intermediate",
    rating: 4.7,
    students: 1247,
    price: "$89",
    tags: ["Sign Language", "Communication", "Culture"],
    progress: 35,
    lastWatched: "Basic Hand Positions",
    nextLesson: "Practice: Hand Positions",
  },
  {
    id: 2,
    title: "Advanced Lebanese Sign Language",
    instructor: "Prof. Layla Mansour",
    description: "Advanced techniques, storytelling, and professional sign language interpretation skills.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    duration: "12h 15m",
    lessons: 68,
    level: "Advanced",
    rating: 4.9,
    students: 543,
    price: "$129",
    tags: ["Advanced", "Professional", "Interpretation"],
    progress: 0,
    lastWatched: null,
    nextLesson: "Advanced Grammar Structures",
  },
]

const CourseDetailStudent = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [currentVideo, setCurrentVideo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const foundCourse = SAMPLE_COURSES.find((c) => c.id === Number.parseInt(courseId))
        if (foundCourse) {
          setCourse(foundCourse)
        } else {
          console.error("Course not found")
          navigate("/student/levels")
        }
      } catch (error) {
        console.error("Error fetching course:", error)
        // Fallback to sample data
        setCourse(SAMPLE_COURSES[0])
      } finally {
        setLoading(false)
      }
    }

    if (courseId) {
      fetchCourse()
    }
  }, [courseId, navigate])

  const handleVideoSelect = (video) => {
    setCurrentVideo(video)
    setActiveTab("playlist")
  }

  const tabs = [
    { id: "overview", label: "Overview", icon: BookOpen },
    { id: "playlist", label: "Course Content", icon: Play },
    { id: "qa", label: "Q&A", icon: MessageCircle },
    { id: "announcements", label: "Announcements", icon: Bell },
    { id: "reviews", label: "Reviews", icon: Star },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavbarStudent />
        <div className="flex items-center justify-center h-96 pt-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavbarStudent />
        <div className="max-w-4xl mx-auto px-4 py-8 pt-24">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h2>
            <button
              onClick={() => navigate("/student/levels")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarStudent />

      {/* Fixed top padding to account for navbar */}
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/student/levels")}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                <p className="text-gray-600">by {course.instructor}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>{course.rating}</span>
                <span>({course.students} students)</span>
              </div>
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Video Player Area */}
              <div className="bg-black rounded-lg mb-6 aspect-video flex items-center justify-center">
                {currentVideo ? (
                  <div className="text-white text-center">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-xl font-semibold mb-2">{currentVideo.title}</h3>
                    <p className="text-gray-300">Duration: {currentVideo.duration}</p>
                  </div>
                ) : (
                  <div className="text-white text-center">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-xl font-semibold mb-2">Welcome to {course.title}</h3>
                    <p className="text-gray-300">Select a lesson from the playlist to start learning</p>
                  </div>
                )}
              </div>

              {/* Tab Navigation */}
              <div className="bg-white rounded-lg shadow-sm border mb-6">
                <div className="flex overflow-x-auto">
                  {tabs.map((tab) => {
                    const IconComponent = tab.icon
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                          activeTab === tab.id
                            ? "border-blue-500 text-blue-600 bg-blue-50"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                        {tab.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Tab Content */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                {activeTab === "overview" && <CourseOverview courseId={course.id} />}
                {activeTab === "playlist" && (
                  <VideoPlaylist courseId={course.id} onVideoSelect={handleVideoSelect} currentVideo={currentVideo} />
                )}
                {activeTab === "qa" && <QASection courseId={course.id} />}
                {activeTab === "announcements" && <AnnouncementsSection courseId={course.id} />}
                {activeTab === "reviews" && <ReviewsSection courseId={course.id} />}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Course Progress */}
                <div className="bg-white rounded-lg shadow-sm border p-4 mb-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Your Progress</h3>
                  <div className="mb-3">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Course Completion</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p className="mb-1">
                      <span className="font-medium">Last watched:</span> {course.lastWatched || "Not started"}
                    </p>
                    <p>
                      <span className="font-medium">Next lesson:</span> {course.nextLesson}
                    </p>
                  </div>
                </div>

                {/* Course Info */}
                <div className="bg-white rounded-lg shadow-sm border p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Course Info</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Lessons:</span>
                      <span className="font-medium">{course.lessons}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Level:</span>
                      <span className="font-medium">{course.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-medium">{course.students.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <div className="flex flex-wrap gap-1">
                      {course.tags.map((tag, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailStudent
