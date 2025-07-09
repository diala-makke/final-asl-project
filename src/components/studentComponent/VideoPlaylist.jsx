"use client"

import { useState, useEffect } from "react"
import { Play, CheckCircle, Lock, Clock, FileText, HelpCircle } from "lucide-react"

const VideoPlaylist = ({ courseId, onVideoSelect, currentVideo }) => {
  const [completedVideos, setCompletedVideos] = useState(new Set())
  const [expandedSections, setExpandedSections] = useState(new Set([1])) // First section expanded by default

  // Sample playlist data - replace with API call
  const playlistData = [
    {
      id: 1,
      title: "Getting Started",
      videos: [
        { id: 1, title: "Welcome to Lebanese Sign Language", duration: "3:45", type: "video", isLocked: false },
        { id: 2, title: "Basic Hand Positions", duration: "5:20", type: "video", isLocked: false },
        { id: 3, title: "Practice: Hand Positions", duration: "2:30", type: "practice", isLocked: false },
        { id: 4, title: "Quiz: Basic Concepts", duration: "5:00", type: "quiz", isLocked: false },
      ],
    },
    {
      id: 2,
      title: "Alphabet and Numbers",
      videos: [
        { id: 5, title: "Lebanese Sign Language Alphabet A-M", duration: "8:15", type: "video", isLocked: false },
        { id: 6, title: "Lebanese Sign Language Alphabet N-Z", duration: "7:30", type: "video", isLocked: false },
        { id: 7, title: "Numbers 1-20", duration: "6:45", type: "video", isLocked: false },
        { id: 8, title: "Practice: Spelling Your Name", duration: "4:00", type: "practice", isLocked: false },
        { id: 9, title: "Quiz: Alphabet and Numbers", duration: "8:00", type: "quiz", isLocked: false },
      ],
    },
    {
      id: 3,
      title: "Common Phrases",
      videos: [
        { id: 10, title: "Greetings and Introductions", duration: "9:20", type: "video", isLocked: true },
        { id: 11, title: "Family Members", duration: "7:15", type: "video", isLocked: true },
        { id: 12, title: "Daily Activities", duration: "10:30", type: "video", isLocked: true },
        { id: 13, title: "Practice: Conversations", duration: "6:00", type: "practice", isLocked: true },
        { id: 14, title: "Quiz: Common Phrases", duration: "10:00", type: "quiz", isLocked: true },
      ],
    },
  ]

  // Load completed videos from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`completed-videos-${courseId}`)
    if (saved) {
      setCompletedVideos(new Set(JSON.parse(saved)))
    }
  }, [courseId])

  // Save completed videos to localStorage
  const saveCompletedVideos = (newCompleted) => {
    localStorage.setItem(`completed-videos-${courseId}`, JSON.stringify([...newCompleted]))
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

  const toggleSection = (sectionId) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId)
    } else {
      newExpanded.add(sectionId)
    }
    setExpandedSections(newExpanded)
  }

  const getSectionProgress = (section) => {
    const completed = section.videos.filter((video) => completedVideos.has(video.id)).length
    return (completed / section.videos.length) * 100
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

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold text-gray-900">Course Content</h3>
        <p className="text-sm text-gray-600 mt-1">
          {playlistData.reduce((total, section) => total + section.videos.length, 0)} lessons •
          {Math.floor(Math.random() * 3 + 2)}h {Math.floor(Math.random() * 60)}m total length
        </p>
      </div>

      <div className="divide-y">
        {playlistData.map((section, sectionIndex) => {
          const progress = getSectionProgress(section)
          const isExpanded = expandedSections.has(section.id)

          return (
            <div key={section.id} className="border-b last:border-b-0">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{section.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{section.videos.length} lessons</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">{Math.round(progress)}%</span>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="bg-gray-50">
                  {section.videos.map((video, videoIndex) => {
                    const isCompleted = completedVideos.has(video.id)
                    const isCurrent = currentVideo?.id === video.id
                    const position =
                      playlistData.slice(0, sectionIndex).reduce((total, s) => total + s.videos.length, 0) +
                      videoIndex +
                      1

                    return (
                      <div
                        key={video.id}
                        className={`flex items-center p-3 border-l-4 ${
                          isCurrent ? "border-blue-500 bg-blue-50" : "border-transparent hover:bg-white"
                        } transition-colors`}
                      >
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-gray-500 w-6">{position}</span>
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

                          <div className={`${getVideoTypeColor(video.type)}`}>{getVideoIcon(video.type)}</div>

                          <button
                            onClick={() => !video.isLocked && onVideoSelect(video)}
                            disabled={video.isLocked}
                            className={`flex-1 text-left ${
                              video.isLocked ? "text-gray-400 cursor-not-allowed" : "text-gray-700 hover:text-blue-600"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className={`text-sm ${isCurrent ? "font-medium" : ""}`}>{video.title}</span>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-gray-500 flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {video.duration}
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
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default VideoPlaylist
