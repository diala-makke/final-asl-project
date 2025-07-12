"use client"

import { useState, useEffect } from "react"
import { Play, CheckCircle, Lock, Clock, FileText, HelpCircle } from "lucide-react"
import { videoAPI } from "../../api" // make sure the path matches your project structure

const VideoPlaylist = ({ lessonId, onVideoSelect, currentVideo }) => {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [completedVideos, setCompletedVideos] = useState(new Set())

  // Fetch videos for this lesson
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true)
        const response = await videoAPI.getByLesson(lessonId)
        setVideos(response.data || [])
      } catch (err) {
        console.error("Failed to load videos:", err)
        setVideos([])
      } finally {
        setLoading(false)
      }
    }

    if (lessonId) {
      fetchVideos()
    }
  }, [lessonId])

  // Load completed state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`completed-videos-${lessonId}`)
    if (saved) {
      setCompletedVideos(new Set(JSON.parse(saved)))
    }
  }, [lessonId])

  const saveCompletedVideos = (newCompleted) => {
    localStorage.setItem(`completed-videos-${lessonId}`, JSON.stringify([...newCompleted]))
  }

  const toggleVideoCompletion = (videoId) => {
    const newCompleted = new Set(completedVideos)
    if (newCompleted.has(videoId)) {
      newCompleted.delete(videoId)
    } else {
      newCompleted.add(videoId)
    }
    setCompletedVideos(newCompleted)
    saveCompletedVideos(newCompleted)
  }

  const getVideoIcon = (type) => {
    switch (type) {
      case "practice":
        return <FileText className="w-4 h-4" />
      case "quiz":
        return <HelpCircle className="w-4 h-4" />
      default:
        return <Play className="w-4 h-4" />
    }
  }

  const getVideoTypeColor = (type) => {
    switch (type) {
      case "practice":
        return "text-green-600"
      case "quiz":
        return "text-purple-600"
      default:
        return "text-blue-600"
    }
  }

  if (loading) {
    return (
      <div className="p-4 text-center text-gray-500">
        Loading playlist...
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold text-gray-900">Lesson Videos</h3>
        <p className="text-sm text-gray-600 mt-1">{videos.length} videos</p>
      </div>

      <div className="divide-y">
        {videos.map((video, index) => {
          const isCompleted = completedVideos.has(video.id)
          const isCurrent = currentVideo?.id === video.id

          return (
            <div
              key={video.id}
              className={`flex items-center p-3 border-l-4 ${
                isCurrent ? "border-orange-500 bg-orange-50" : "border-transparent hover:bg-gray-50"
              } transition-colors`}
            >
              <div className="flex items-center space-x-3 flex-1">
                {/* Position + Completion */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-500 w-6">{index + 1}</span>
                  <button
                    onClick={() => toggleVideoCompletion(video.id)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      isCompleted
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 hover:border-green-400"
                    }`}
                  >
                    {isCompleted && <CheckCircle className="w-3 h-3" />}
                  </button>
                </div>

                {/* Type Icon */}
                <div className={`${getVideoTypeColor(video.type)}`}>
                  {getVideoIcon(video.type)}
                </div>

                {/* Title + Duration */}
                <button
                  onClick={() => !video.isLocked && onVideoSelect(video)}
                  disabled={video.isLocked}
                  className={`flex-1 text-left ${
                    video.isLocked ? "text-gray-400 cursor-not-allowed" : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isCurrent ? "font-medium" : ""}`}>
                      {video.title}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {video.duration_minutes}:00
                      </span>
                      {video.isLocked && <Lock className="w-4 h-4 text-gray-400" />}
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default VideoPlaylist
