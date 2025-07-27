"use client"

import { useState, useEffect, useRef, useContext } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  Maximize,
  Edit,
  Trash2,
  Plus,
  MessageCircle, 
  Star,
  ChevronRight,
  X,
  FileVideo,
  Upload,
  Save
} from "lucide-react"
import QASection from "../../components/common/QASection"
import ReviewsSection from "../../components/common/ReviewsSection"
import VideoPlaylist from "../../components/studentComponent/VideoPlaylist"
import { videoAPI, lessonAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"

const AddVideoModal = ({ lessonId, onClose, onVideoAdded }) => {
  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    video_url: "",
    video_file: null,
    duration_minutes: 0,
    lesson_id: lessonId
  })
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = (file) => {
    if (!file) return

    const video = document.createElement("video")
    video.preload = "metadata"

    video.onloadedmetadata = function() {
      window.URL.revokeObjectURL(video.src)
      const durationSeconds = video.duration
      const durationMinutes = Math.ceil(durationSeconds / 60)

      setVideoForm(prev => ({
        ...prev,
        video_file: file,
        duration_minutes: durationMinutes
      }))
    }

    video.onerror = function() {
      console.error("Failed to read video metadata.")
    }

    video.src = URL.createObjectURL(file)
  }


  

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!videoForm.title) return
    
    setIsSubmitting(true)
    
    try {
      const formData = new FormData()
      formData.append("lesson_id", lessonId)
      formData.append("title", videoForm.title)
      formData.append("description", videoForm.description || "")
      formData.append("duration_minutes", videoForm.duration_minutes || 0)

      if (videoForm.video_file) {
        formData.append("video_file", videoForm.video_file)
      } else if (videoForm.video_url) {
        formData.append("video_url", videoForm.video_url)
      } else {
        alert("Please upload a video file or provide a video URL")
        setIsSubmitting(false)
        return
      }

      const config = {
        onUploadProgress: progressEvent => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          )
          setUploadProgress(percentCompleted)
        }
      }

      const res = await videoAPI.create(formData, config)
      onVideoAdded(res.data)
      onClose()
    } catch (err) {
      console.error("Error uploading video:", err)
      alert("Failed to upload video. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-white/30">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Add New Video</h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video Title
              </label>
              <input
                type="text"
                placeholder="Enter video title"
                value={videoForm.title}
                onChange={(e) => setVideoForm(prev => ({
                  ...prev,
                  title: e.target.value
                }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description (Optional)
              </label>
              <textarea
                placeholder="Enter video description"
                value={videoForm.description}
                onChange={(e) => setVideoForm(prev => ({
                  ...prev,
                  description: e.target.value
                }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload Video
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                  {videoForm.video_file ? (
                    <video
                      src={URL.createObjectURL(videoForm.video_file)}
                      controls
                      className="w-full h-full rounded-lg object-contain"
                    />
                  ) : videoForm.video_url ? (
                    <video
                      src={videoForm.video_url}
                      controls
                      className="w-full h-full rounded-lg object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                      <Upload className="w-10 h-10 mb-3 text-gray-400" />
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload video</span>
                      </p>
                      <p className="text-xs text-gray-500">
                        MP4, AVI, MOV (MAX. 100MB) or paste a video URL below
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    accept="video/*"
                    onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                value={videoForm.duration_minutes}
                onChange={(e) => setVideoForm(prev => ({
                  ...prev,
                  duration_minutes: Number(e.target.value) || 0
                }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
              />
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Uploading..."
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Video
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

const LessonDetailInstructor = () => {
  const { courseId, lessonId, videoId } = useParams();
  const navigate = useNavigate()
  const videoRef = useRef(null)
  const videoPlaylistRef = useRef(null)
  const { user } = useContext(AuthContext)
  
  const [lesson, setLesson] = useState(null)
  const [videos, setVideos] = useState([])
  const [currentVideo, setCurrentVideo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showAddVideoModal, setShowAddVideoModal] = useState(false)
  const [isCreator, setIsCreator] = useState(false)
  
  // Video player states
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [videoDuration, setVideoDuration] = useState(0)
  const [isScrubbing, setIsScrubbing] = useState(false)
  const [activeTab, setActiveTab] = useState("qa")

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Fetch videos independently
  const fetchVideos = async () => {
    try {
      const videosResponse = await videoAPI.getVideosByLesson(lessonId)
      let videosData = videosResponse.data

      // Handle case where response might be an object with videos array
      if (videosData && !Array.isArray(videosData)) {
        videosData = videosData.videos || []
      }

      setVideos(videosData || [])
      
      // Set current video (from URL or first video)
      let selectedVideo = null
      if (videoId) {
        selectedVideo = videosData.find(v => v.id === Number(videoId))
      }
      if (!selectedVideo && videosData.length > 0) {
        selectedVideo = videosData[0]
      }
      setCurrentVideo(selectedVideo)
    } catch (error) {
      console.error("Error fetching videos:", error)
      setVideos([])
    }
  }

  // Fetch lesson and videos data
// Fetch lesson and videos data
useEffect(() => {
  if (!user) return

  const fetchData = async () => {
    try {
      setLoading(true)
      
      const lessonResponse = await lessonAPI.getLessonVideos(lessonId)
      const lessonData = lessonResponse.data
      setLesson(lessonData)

      console.log("user.id", user?.id)
      console.log("lesson.user_id", lessonData.user_id)
      console.log("lesson.user.id", lessonData.user?.id)
     console.log("Lesson API response:", lessonResponse);
        console.log("Data:", lessonResponse.data);


     const lessonOwnerId = lessonData.user_id || lessonData.user?.id;
        setIsCreator(user.id === lessonOwnerId);

      await fetchVideos()
    } catch (error) {
      console.error("Error fetching lesson data:", error)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [lessonId, videoId, user])

 const handleVideoAdded = (newVideo) => {
  fetchVideos();

if (videoPlaylistRef.current?.refreshAll) {
  videoPlaylistRef.current.refreshAll(); 
}


navigate(`/instructor/courses/${courseId}/lessons/${lessonId}/video/${newVideo.id}`);
};

  // Video controls functions
  const togglePlayPause = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const toggleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen()
    }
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

  const handleMetadataLoaded = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration)
    }
  }

  const handleVideoSelect = (video) => {
    setCurrentVideo(video)
    navigate(`/instructor/courses/${courseId}/lessons/${lessonId}/video/${video.id}`)
  }

  const handleDeleteVideo = async (videoId) => {
    if (!isCreator) {
      alert("You don't have permission to delete this video")
      return
    }
    
    if (window.confirm("Are you sure you want to delete this video?")) {
      try {
        await videoAPI.delete(videoId)
        // Refresh the videos list
        await fetchVideos()
        
        // If we deleted the current video, select another one
        if (currentVideo?.id === videoId) {
          if (videos.length > 1) {
            const nextVideo = videos.find(v => v.id !== videoId)
            if (nextVideo) {
              handleVideoSelect(nextVideo)
            }
          } else {
            setCurrentVideo(null)
          }
        }
      } catch (error) {
        console.error("Error deleting video:", error)
      }
    }
  }

  const handleDeleteLesson = async () => {
    if (!isCreator) {
      alert("You don't have permission to delete this lesson")
      return
    }
    
    if (window.confirm("Are you sure you want to delete this lesson and all its videos?")) {
      try {
        await lessonAPI.delete(lessonId)
        navigate(`/instructor/courses/${courseId}`)
      } catch (error) {
        console.error("Error deleting lesson:", error)
      }
    }
  }

  const hasPrevVideo = Array.isArray(videos) && videos.some((v, i) => i > 0 && v.id === currentVideo?.id)
  const hasNextVideo = Array.isArray(videos) && videos.some((v, i) => i < videos.length - 1 && v.id === currentVideo?.id)

  const handlePrevVideo = () => {
    const index = videos.findIndex(v => v.id === currentVideo.id)
    if (index > 0) {
      handleVideoSelect(videos[index - 1])
    }
  }

  const handleNextVideo = () => {
    const index = videos.findIndex(v => v.id === currentVideo.id)
    if (index < videos.length - 1) {
      handleVideoSelect(videos[index + 1])
    }
  }

  const tabs = [
    { id: "qa", label: "Q&A", icon: MessageCircle },
    { id: "reviews", label: "Reviews", icon: Star },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavbarInstructor />
        <div className="flex items-center justify-center h-96 pt-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    )
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavbarInstructor />
        <div className="w-full max-w-[1440px] mx-auto px-8 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Lesson Not Found</h2>
            <button
              onClick={() => navigate(`/instructor/courses/${courseId}`)}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Back to Course
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarInstructor />

      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Breadcrumb and Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(`/instructor/courses/${courseId}`)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="flex items-center text-sm text-gray-600">
                <button 
                  onClick={() => navigate(`/instructor/courses/${courseId}`)}
                  className="hover:text-purple-600"
                >
                  Course
                </button>
                <ChevronRight className="h-4 w-4 mx-2" />
                <span className="font-medium text-gray-800">{lesson.title}</span>
              </div>
            </div>
            {isCreator && (
              <div className="flex gap-4">
                <button
                  onClick={() => setShowAddVideoModal(true)}
                  className="flex items-center gap-2 text-sm bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
                >
                  <Plus className="w-4 h-4" />
                  Add Video
                </button>
                
                <button
                  onClick={handleDeleteLesson}
                  className="flex items-center gap-2 text-sm bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Lesson
                </button>
              </div>
          )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content - Video Player */}
            <div className="lg:col-span-2 space-y-6">
              {/* Video Player */}
              <div className="bg-black rounded-lg aspect-video relative overflow-hidden">
                {currentVideo ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <video
                      ref={videoRef}
                      className="w-full h-full object-contain bg-black"
                      src={`http://localhost:8000${currentVideo.video_url}`}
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
                        className="w-full h-2 accent-purple-600 cursor-pointer"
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
                          <span>
                            {formatTime(currentTime)} / {formatTime(videoDuration)}
                          </span>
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
                ) : (
                  <div className="flex items-center justify-center h-full text-white">
                    <div className="text-center">
                      <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                      <h3 className="text-xl font-semibold mb-2">No videos in this lesson</h3>
                      {isCreator && (
                        <button
                          onClick={() => setShowAddVideoModal(true)}
                          className="text-purple-400 hover:text-purple-300 font-medium"
                        >
                          Add your first video
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Current Video Info */}
              {currentVideo && (
                <div className="bg-white rounded-lg shadow-sm border p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold text-gray-900">{currentVideo.title}</h2>
                    {isCreator && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDeleteVideo(currentVideo.id)}
                          className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">{currentVideo.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>Duration: {currentVideo.duration_minutes} min</span>
                    <span>Uploaded: {new Date(currentVideo.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              )}

              {/* Tab Navigation */}
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="flex overflow-x-auto">
                  {tabs.map((tab) => {
                    const IconComponent = tab.icon
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                          activeTab === tab.id
                            ? "border-purple-500 text-purple-600 bg-purple-50"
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
              {currentVideo && (
                <div className="bg-white rounded-lg shadow-sm border p-6">
                  {activeTab === "qa" && <QASection videoId={currentVideo.id} />}
                  {activeTab === "reviews" && <ReviewsSection videoId={currentVideo.id} />}
                </div>
              )}
            </div>
            
            {/* Sidebar - Video Playlist */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border overflow-hidden sticky top-24">
                <VideoPlaylist
                  ref={videoPlaylistRef}
                  lessonId={lessonId}
                  currentVideo={currentVideo}
                  onVideoSelect={handleVideoSelect}
                  isAdmin={false}
                  isInstructor={true}
                  isCreator={isCreator}
                  onAddVideo={() => setShowAddVideoModal(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Video Modal */}
       {showAddVideoModal && isCreator &&(
        <AddVideoModal 
          lessonId={lessonId}
          onClose={() => setShowAddVideoModal(false)}
          onVideoAdded={handleVideoAdded}
        />
      )}
    </div>
  )
}

export default LessonDetailInstructor