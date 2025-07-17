
    import { useState, useEffect, useRef } from "react"
    import { useParams, useNavigate, useLocation } from "react-router-dom"
    import { ArrowLeft, Play, Pause, Volume2, Settings, Maximize, BookOpen, MessageCircle, Star } from "lucide-react"
    import NavbarStudent from "../../components/studentComponent/NavbarStudent"
    import QASection from "../../components/common/QASection"
    import ReviewsSection from "../../components/common/ReviewsSection"
    import VideoPlaylist from "../../components/studentComponent/VideoPlaylist"

    import { videoAPI, commentAPI } from "../../api" // make sure this is correctly imported



    const LessonsPage = () => {
const { lessonId, videoId , courseId } = useParams();

    const navigate = useNavigate()
    const videoPlaylistRef = useRef();
    const [currentLesson, setCurrentLesson] = useState(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [activeTab, setActiveTab] = useState("playlist")
    const [course, setCourse] = useState(null)
    const [chapter, setChapter] = useState(null)
    const [pageLoading, setPageLoading] = useState(true)
    const [videoLoading, setVideoLoading] = useState(false)

const [loading, setLoading] = useState(false)
    const location = useLocation();

    // FOR VIDEO CONTROLLER 
    const videoRef = useRef(null)
const [isMuted, setIsMuted] = useState(false)
const [currentTime, setCurrentTime] = useState(0)
const [videoDuration, setVideoDuration] = useState(0)
const [isScrubbing, setIsScrubbing] = useState(false)


const hasPrevVideo = chapter?.lessons?.some((v, i) => i > 0 && v.id === currentLesson?.id)
const hasNextVideo = chapter?.lessons?.some((v, i) => i < chapter.lessons.length - 1 && v.id === currentLesson?.id)

const handlePrevVideo = () => {
  const index = chapter.lessons.findIndex(v => v.id === currentLesson.id)
  if (index > 0) {
    handleLessonSelect(chapter.lessons[index - 1])
  }
}

const handleNextVideo = () => {
  const index = chapter.lessons.findIndex(v => v.id === currentLesson.id)
  if (index < chapter.lessons.length - 1) {
    handleLessonSelect(chapter.lessons[index + 1])
  }
}

const toggleMute = () => {
  if (videoRef.current) {
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }
}

const toggleFullscreen = () => {
  const video = videoRef.current
  if (video.requestFullscreen) video.requestFullscreen()
}

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const handleSeek = (e) => {
  const time = parseFloat(e.target.value)
  setCurrentTime(time)
  if (videoRef.current) {
    videoRef.current.currentTime = time
  }
}

const handleTimeUpdate = () => {
  if (videoRef.current && !isScrubbing) {
    setCurrentTime(videoRef.current.currentTime)
  }
}

useEffect(() => {
  const handleKey = (e) => {
    const tag = document.activeElement?.tagName.toLowerCase()
    const isTyping = ["input", "textarea"].includes(tag) || document.activeElement?.isContentEditable

    if (e.code === "Space" && !isTyping) {
      e.preventDefault()
      togglePlayPause()
    }
  }

  window.addEventListener("keydown", handleKey)
  return () => window.removeEventListener("keydown", handleKey)
}, [])


const handleMetadataLoaded = () => {
  if (videoRef.current) {
    setVideoDuration(videoRef.current.duration)
  }
}

const handleVideoEnd = async () => {
  try {
    await videoAPI.markCompleted(currentLesson.id);
    console.log(" Video marked completed in backend");

        // Dynamically notify the playlist to update the checkbox + progress
   if (typeof handleVideoAutoComplete === 'function') {
      handleVideoAutoComplete(currentLesson.id)
    }

    //  STEP 4: Move to next
    handleNextVideo();
  } catch (err) {
    console.error("❌ Error marking video completed", err);
  }
};

const handleVideoAutoComplete = (videoId) => {
  const key = `completed-videos-${lessonId}`;
  const saved = localStorage.getItem(key);
  const completed = new Set();

  if (saved) {
    try {
      JSON.parse(saved).forEach(id => completed.add(id));
    } catch (e) {
      console.warn("Parse error", e);
    }
  }

  if (!completed.has(videoId)) {
    completed.add(videoId);
    localStorage.setItem(key, JSON.stringify([...completed]));
  }

  //  Call markVideoAsCompleted from VideoPlaylist (if needed)
  if (typeof videoPlaylistRef.current?.markVideoAsCompleted === "function") {
    videoPlaylistRef.current.markVideoAsCompleted(videoId);
  }
};


  const backUrl = location.state?.from || `/student/courses/${courseId}`


    console.log("lessonId from URL:", lessonId)

useEffect(() => {
  const fetchLessonData = async () => {
    try {
        if (!currentLesson) {
          setPageLoading(true)
        } else {
          setVideoLoading(true)
        }
      const response = await videoAPI.getByLesson(lessonId)
      const videos = response.data

      if (!videos || videos.length === 0) {
        setCurrentLesson(null)
        setChapter(null)
        setCourse(null)
        return
      }

      // Find video from URL (or fallback to first)
      const selectedVideo = videos.find(v => v.id === Number(videoId)) || videos[0]

      const formattedLesson = {
        id: selectedVideo.id,
        title: selectedVideo.title,
        description: selectedVideo.description,
        duration: `${selectedVideo.duration_minutes}:00`,
        videoUrl: selectedVideo.video_url,
        type: "video",
        isCompleted: false,
        chapter: {
          id: selectedVideo.lesson_id,
          title: "Lesson Title",
          chapterNumber: 1,
          completedLessons: 0,
          totalLessons: videos.length,
          course: {
            id: 1,
            title: "Course Title"
          },
          lessons: videos.map(v => ({
            id: v.id,
            title: v.title,
            duration: `${v.duration_minutes}:00`,
            type: "video",
            videoUrl: v.video_url,
            description: v.description,
            isCompleted: false
          }))
        }
      }

      setCurrentLesson(formattedLesson)
      setChapter(formattedLesson.chapter)
      setCourse(formattedLesson.chapter.course)
    } catch (err) {
      console.error("Error loading videos", err)
    } finally {
setPageLoading(false)
setVideoLoading(false)
    }
  }

  fetchLessonData()
}, [lessonId, videoId])


   const handleLessonSelect = (lesson) => {
  setCurrentLesson(lesson)
  setActiveTab("playlist")
navigate(`/student/courses/${courseId}/lessons/${lessonId}/video/${lesson.id}`, {
  replace: true,
  state: { from: `/student/courses/${courseId}` },
})
}


 const togglePlayPause = () => {
  if (!videoRef.current) return

  if (videoRef.current.paused || videoRef.current.ended) {
    videoRef.current.play()
  } else {
    videoRef.current.pause()
  }
}

    const tabs = [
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
        <div className="w-full max-w-[1440px] mx-auto px-8 py-8">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Chapter Not Found</h2>
                <button
                onClick={() =>   navigate(`/student/courses/${courseId}`)}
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
                    onClick={() => navigate(backUrl)}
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
                       <div className="bg-black rounded-lg mb-6 aspect-video relative overflow-hidden flex items-center justify-center">
                       <div className="relative w-full h-full">
                           <video
                            ref={videoRef}
                            className="w-full h-full object-contain bg-black"
                            src={`http://localhost:8000${currentLesson.videoUrl}`}
                            onEnded={handleVideoEnd}
                            onLoadedMetadata={handleMetadataLoaded}
                            onTimeUpdate={handleTimeUpdate}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            />


                            {/* Overlay Controls */}
                            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-4 space-y-4">
                                {/* Seek Bar */}
                              <input
                                type="range"
                                min="0"
                                max={videoDuration || 0}
                                step="0.1"
                                value={currentTime}
                                onChange={handleSeek}
                                onMouseDown={() => setIsScrubbing(true)}
                                onMouseUp={() => setIsScrubbing(false)}
                                className="w-full h-2 accent-orange-600 cursor-pointer"
                                />


                                {/* Bottom Controls */}
                                <div className="flex justify-between items-center text-white text-sm">
                                <div className="flex items-center gap-4">
                                    <button onClick={togglePlayPause}>
                                    {isPlaying ? <Pause /> : <Play />}
                                    </button>
                                    <button onClick={toggleMute}>
                                    {isMuted ? (
                                        <Volume2 className="opacity-50" />
                                    ) : (
                                        <Volume2 />
                                    )}
                                    </button>
                                    <span>{formatTime(currentTime)} / {formatTime(videoDuration)}</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button onClick={handlePrevVideo} disabled={!hasPrevVideo}>
                                    ← Prev
                                    </button>
                                    <button onClick={handleNextVideo} disabled={!hasNextVideo}>
                                    Next →
                                    </button>
                                    <button onClick={toggleFullscreen}>
                                    <Maximize />
                                    </button>
                                </div>
                                </div>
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
                    {activeTab === "qa" && <QASection videoId={videoId} />}
                    {activeTab === "reviews" && <ReviewsSection videoId={videoId} />}
                </div>
                </div>

                {/* Sidebar - Video Playlist */}
                <div className="lg:col-span-1">
                <div className="sticky top-24">
                    <VideoPlaylist
                    ref={videoPlaylistRef}  
                    lessonId={lessonId}
                    currentVideo={currentLesson}
                    onVideoSelect={handleLessonSelect}
                    onVideoCompleted={handleVideoAutoComplete}
                    />
                </div>
                </div>

            </div>
            </div>
        </div>
        </div>
    )
    }

    export default LessonsPage
