"use client"

import { useState } from "react"
import { Play, CheckCircle, Lock, FileText, HelpCircle, Clock } from "lucide-react"

const VideoPlaylist = ({ courseId, onVideoSelect, currentVideo }) => {
  const [completedVideos, setCompletedVideos] = useState([])
  const [expandedSections, setExpandedSections] = useState([1])

  // Mock video data
  const videoSections = [
    {
      id: 1,
      title: "Getting Started",
      videos: [
        {
          id: 1,
          title: "1. Introduction to LSL",
          description: "Welcome to Lebanese Sign Language basics",
          duration: "5:30",
          type: "video",
          isLocked: false,
        },
        {
          id: 2,
          title: "2. Basic Hand Positions",
          description: "Learn fundamental hand shapes and positions",
          duration: "8:45",
          type: "video",
          isLocked: false,
        },
        {
          id: 3,
          title: "3. Practice Exercise 1",
          description: "Practice what you've learned so far",
          duration: "3:20",
          type: "practice",
          isLocked: false,
        },
      ],
    },
    {
      id: 2,
      title: "Basic Greetings",
      videos: [
        {
          id: 4,
          title: "4. Hello and Goodbye Signs",
          description: "Essential greeting signs in LSL",
          duration: "7:15",
          type: "video",
          isLocked: false,
        },
        {
          id: 5,
          title: "5. Polite Expressions",
          description: "Please, thank you, and excuse me signs",
          duration: "6:30",
          type: "video",
          isLocked: false,
        },
        {
          id: 6,
          title: "6. Quiz: Basic Greetings",
          description: "Test your knowledge of greeting signs",
          duration: "5:00",
          type: "quiz",
          isLocked: false,
        },
      ],
    },
    {
      id: 3,
      title: "Advanced Topics",
      videos: [
        {
          id: 7,
          title: "7. Complex Sentences",
          description: "Building complex sign language sentences",
          duration: "12:45",
          type: "video",
          isLocked: true,
        },
        {
          id: 8,
          title: "8. Cultural Context",
          description: "Understanding Lebanese deaf culture",
          duration: "9:20",
          type: "video",
          isLocked: true,
        },
      ],
    },
  ]

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  const toggleVideoComplete = (videoId) => {
    setCompletedVideos((prev) => (prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [...prev, videoId]))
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

  const getSectionProgress = (section) => {
    const totalVideos = section.videos.length
    const completedCount = section.videos.filter((video) => completedVideos.includes(video.id)).length
    return totalVideos > 0 ? (completedCount / totalVideos) * 100 : 0
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-gray-900">Course Content</h3>
        <p className="text-sm text-gray-600 mt-1">
          {videoSections.reduce((total, section) => total + section.videos.length, 0)} lessons
        </p>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {videoSections.map((section) => (
          <div key={section.id} className="border-b last:border-b-0">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{section.title}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">{section.videos.length} lessons</span>
                  <div className="w-4 h-4 flex items-center justify-center">
                    <div
                      className={`w-2 h-2 border-r-2 border-b-2 border-gray-400 transform transition-transform ${
                        expandedSections.includes(section.id) ? "rotate-45" : "-rotate-45"
                      }`}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-1">
                  <div
                    className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                    style={{ width: `${getSectionProgress(section)}%` }}
                  />
                </div>
              </div>
            </button>

            {expandedSections.includes(section.id) && (
              <div className="pb-2">
                {section.videos.map((video) => (
                  <div
                    key={video.id}
                    className={`flex items-center gap-3 p-3 mx-4 mb-2 rounded-lg cursor-pointer transition-colors ${
                      currentVideo?.id === video.id ? "bg-blue-50 border border-blue-200" : "hover:bg-gray-50"
                    } ${video.isLocked ? "opacity-60" : ""}`}
                    onClick={() => !video.isLocked && onVideoSelect(video)}
                  >
                    <div className="flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={completedVideos.includes(video.id)}
                        onChange={() => toggleVideoComplete(video.id)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        disabled={video.isLocked}
                      />
                    </div>

                    <div className="flex-shrink-0 text-gray-600">
                      {video.isLocked ? <Lock className="w-4 h-4" /> : getVideoIcon(video.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-medium text-gray-900 truncate">{video.title}</h5>
                      <p className="text-xs text-gray-600 truncate">{video.description}</p>
                    </div>

                    <div className="flex-shrink-0 flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </div>

                    {completedVideos.includes(video.id) && (
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default VideoPlaylist
