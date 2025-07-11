
    import { useState, useEffect, useLocation } from "react"
    import { useParams, useNavigate } from "react-router-dom"
    import { ArrowLeft, Play, Pause, Volume2, Settings, Maximize, BookOpen, MessageCircle, Star } from "lucide-react"
    import NavbarStudent from "../../components/studentComponent/NavbarStudent"
    import QASection from "../../components/common/QASection"
    import ReviewsSection from "../../components/common/ReviewsSection"

    const LessonsPage = () => {
    const { lessonId } = useParams()

    const navigate = useNavigate()
    const [currentLesson, setCurrentLesson] = useState(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [activeTab, setActiveTab] = useState("playlist")
    const [course, setCourse] = useState(null)
    const [chapter, setChapter] = useState(null)
    const [loading, setLoading] = useState(true)
    const location = useLocation;

    // Sample course data with chapters and lessons
    const sampleCourse = {
        id: 1,
        title: "Introduction to Lebanese Sign Language",
        unitNumber: 1,
        totalChapters: 15,
        icon: "👋",
        chapters: [
        {
            id: 1,
            chapterNumber: 1,
            title: "Hello and welcome",
            description: "Learn basic greetings and introductions in Lebanese Sign Language",
            totalLessons: 5,
            completedLessons: 2,
            isLocked: false,
            lessons: [
            {
                id: 1,
                title: "Welcome to Lebanese Sign Language",
                duration: "3:45",
                type: "video",
                isCompleted: true,
                videoUrl: "/placeholder-video.mp4",
                description: "Introduction to the course and what you'll learn",
            },
            {
                id: 2,
                title: "Basic Hand Positions",
                duration: "5:20",
                type: "video",
                isCompleted: true,
                videoUrl: "/placeholder-video.mp4",
                description: "Learn the fundamental hand positions for signing",
            },
            {
                id: 3,
                title: "Hello and Goodbye Signs",
                duration: "4:15",
                type: "video",
                isCompleted: false,
                videoUrl: "/placeholder-video.mp4",
                description: "Practice common greeting signs",
            },
            {
                id: 4,
                title: "Practice Session",
                duration: "6:30",
                type: "practice",
                isCompleted: false,
                description: "Interactive practice with greeting signs",
            },
            {
                id: 5,
                title: "Chapter Quiz",
                duration: "10:00",
                type: "quiz",
                isCompleted: false,
                description: "Test your knowledge of basic greetings",
            },
            ],
        },
        {
            id: 2,
            chapterNumber: 2,
            title: "Start a conversation",
            description: "Learn how to initiate and maintain conversations",
            totalLessons: 6,
            completedLessons: 0,
            isLocked: true,
            lessons: [],
        },
        ],
    }
    console.log("lessonId from URL:", lessonId)


useEffect(() => {
  const fetchLessonData = async () => {
    try {
      setLoading(true)

      // Simulated mock data (normally this would come from your backend)
      const mockLessons = [
        {
          id: "1",
          title: "Welcome to Lebanese Sign Language",
          duration: "3:45",
          type: "video",
          isCompleted: true,
          videoUrl: "/placeholder-video.mp4",
          description: "Introduction to the course and what you'll learn",
          chapter: {
            id: 1,
            title: "Hello and welcome",
            chapterNumber: 1,
            completedLessons: 2,
            totalLessons: 5,
            course: {
              id: 1,
              title: "Introduction to Lebanese Sign Language"
            },
            lessons: [
              // Same lesson list here for sidebar
            ]
          }
        },
        {
          id: "2",
          title: "Basic Hand Positions",
          duration: "5:20",
          type: "video",
          isCompleted: true,
          videoUrl: "/placeholder-video.mp4",
          description: "Learn the fundamental hand positions for signing",
          chapter: {
            id: 1,
            title: "Hello and welcome",
            chapterNumber: 1,
            completedLessons: 2,
            totalLessons: 5,
            course: {
              id: 1,
              title: "Introduction to Lebanese Sign Language"
            },
            lessons: []
          }
        }
      ]

     const foundLesson = mockLessons.find((lesson) => String(lesson.id) === String(lessonId))

console.log("lessonId from URL:", lessonId)

      if (!foundLesson) {
        throw new Error("Lesson not found")
      }

      setCurrentLesson(foundLesson)
      setChapter(foundLesson.chapter)
      setCourse(foundLesson.chapter.course)
    } catch (error) {
      console.error("Failed to load mock lesson:", error)
    } finally {
      setLoading(false)
    }
  }

  fetchLessonData()
}, [lessonId])


    const handleLessonSelect = (lesson) => {
        setCurrentLesson(lesson)
        setActiveTab("playlist")
    }

    const togglePlayPause = () => {
        setIsPlaying(!isPlaying)
    }

    const tabs = [
        { id: "playlist", label: "Lessons", icon: BookOpen },
        { id: "qa", label: "Q&A", icon: MessageCircle },
        { id: "reviews", label: "Reviews", icon: Star },
    ]

    if (loading) {
        return (
        <div className="min-h-screen bg-gray-50">
            <NavbarStudent />
            <div className="flex items-center justify-center h-96 pt-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            </div>
        </div>
        )
    }

    if (!course || !chapter) {
        return (
        <div className="min-h-screen bg-gray-50">
            <NavbarStudent />
            <div className="max-w-4xl mx-auto px-4 py-8 pt-24">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Chapter Not Found</h2>
                <button
                onClick={() => navigate("/student/levels")}
                className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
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

        <div className="pt-20">
            <div className="max-w-7xl mx-auto px-4 py-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate(`/student/course/${courseId}`)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{chapter.title}</h1>
                    <p className="text-gray-600">
                    Chapter {chapter.chapterNumber} • {course.title}
                    </p>
                </div>
                </div>
                <div className="text-sm text-gray-600">
                {chapter.completedLessons} of {chapter.totalLessons} lessons completed
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Video Player */}
                <div className="lg:col-span-2">
                <div className="bg-black rounded-lg mb-6 aspect-video relative overflow-hidden">
                    {currentLesson ? (
                    <div className="relative w-full h-full">
                        {/* Video placeholder */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                        <div className="text-center text-white">
                            <div className="text-6xl mb-4">🎥</div>
                            <h3 className="text-xl font-semibold mb-2">{currentLesson.title}</h3>
                            <p className="text-gray-300 mb-4">{currentLesson.description}</p>
                            <p className="text-sm text-gray-400">Duration: {currentLesson.duration}</p>
                        </div>
                        </div>

                        {/* Video Controls */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                            <button
                                onClick={togglePlayPause}
                                className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors"
                            >
                                {isPlaying ? (
                                <Pause className="w-6 h-6 text-white" />
                                ) : (
                                <Play className="w-6 h-6 text-white ml-1" />
                                )}
                            </button>
                            <div className="text-white text-sm">0:00 / {currentLesson.duration}</div>
                            </div>
                            <div className="flex items-center space-x-2">
                            <button className="p-2 text-white hover:bg-white/20 rounded">
                                <Volume2 className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-white hover:bg-white/20 rounded">
                                <Settings className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-white hover:bg-white/20 rounded">
                                <Maximize className="w-5 h-5" />
                            </button>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-white/30 rounded-full h-1 mt-4">
                            <div className="bg-orange-600 h-1 rounded-full w-1/3"></div>
                        </div>
                        </div>
                    </div>
                    ) : (
                    <div className="flex items-center justify-center h-full text-white">
                        <div className="text-center">
                        <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                        <h3 className="text-xl font-semibold mb-2">Select a lesson to start learning</h3>
                        <p className="text-gray-300">Choose from the playlist on the right</p>
                        </div>
                    </div>
                    )}
                </div>

                {/* Lesson Info */}
                {currentLesson && (
                    <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{currentLesson.title}</h2>
                    <p className="text-gray-600 mb-4">{currentLesson.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Duration: {currentLesson.duration}</span>
                        <span>Type: {currentLesson.type}</span>
                        {currentLesson.isCompleted && <span className="text-green-600 font-medium">✓ Completed</span>}
                    </div>
                    </div>
                )}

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
                                ? "border-orange-500 text-orange-600 bg-orange-50"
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
                    {activeTab === "qa" && <QASection courseId={courseId} />}
                    {activeTab === "reviews" && <ReviewsSection courseId={courseId} />}
                </div>
                </div>

                {/* Sidebar - Lessons Playlist */}
                <div className="lg:col-span-1">
                <div className="sticky top-24">
                    <div className="bg-white rounded-lg shadow-sm border">
                    <div className="p-4 border-b">
                        <h3 className="text-lg font-semibold text-gray-900">Chapter Lessons</h3>
                        <p className="text-sm text-gray-600 mt-1">{chapter.lessons.length} lessons</p>
                    </div>

                    <div className="divide-y max-h-96 overflow-y-auto">
                        {chapter.lessons.map((lesson, index) => (
                        <button
                            key={lesson.id}
                            onClick={() => handleLessonSelect(lesson)}
                            className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                            currentLesson?.id === lesson.id ? "bg-orange-50 border-r-4 border-orange-500" : ""
                            }`}
                        >
                            <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                                <span className="text-sm font-medium text-gray-500 w-6">{index + 1}</span>
                            </div>

                            <div className="flex-1 min-w-0">
                                <h4
                                className={`text-sm font-medium truncate ${
                                    currentLesson?.id === lesson.id ? "text-orange-600" : "text-gray-900"
                                }`}
                                >
                                {lesson.title}
                                </h4>
                                <div className="flex items-center space-x-2 mt-1">
                                <span className="text-xs text-gray-500">{lesson.duration}</span>
                                <span
                                    className={`text-xs px-2 py-1 rounded-full ${
                                    lesson.type === "video"
                                        ? "bg-blue-100 text-blue-800"
                                        : lesson.type === "practice"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-purple-100 text-purple-800"
                                    }`}
                                >
                                    {lesson.type}
                                </span>
                                {lesson.isCompleted && <span className="text-green-600 text-xs">✓</span>}
                                </div>
                            </div>
                            </div>
                        </button>
                        ))}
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

    export default LessonsPage
