"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Play, Lock, CheckCircle, Menu } from "lucide-react"

const CourseChaptersList = ({ course, isPremium = false }) => {
  const navigate = useNavigate()
  const [expandedChapters, setExpandedChapters] = useState(new Set([1])) // Keep first chapter expanded by default

  
const handleChapterClick = (chapter) => {
  if (chapter.isLocked && !isPremium) {
    navigate("/student/payment")
    return
  }

  const firstLessonId = chapter?.lessons?.[0]?.id
  if (firstLessonId) {
    navigate(`/student/lessons/${firstLessonId}`)
  } else {
    console.warn(`No lessons found in chapter ${chapter.id}`)
  }
}


  const toggleChapterExpansion = (chapterId) => {
    const newExpanded = new Set(expandedChapters)
    if (newExpanded.has(chapterId)) {
      newExpanded.delete(chapterId)
    } else {
      newExpanded.add(chapterId)
    }
    setExpandedChapters(newExpanded)
  }

  const getProgressPercentage = (completed, total) => {
    return total > 0 ? (completed / total) * 100 : 0
  }

  const getChapterStatus = (chapter) => {
    if (chapter.isLocked && !isPremium) return "locked"
    if (chapter.completedLessons === chapter.totalLessons) return "completed"
    if (chapter.completedLessons > 0) return "in-progress"
    return "not-started"
  }

  if (!course) {
    return <div>Loading course chapters...</div> // Or a more elaborate loading state
  }

  return (
    <div className="space-y-4">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-white/20 rounded-lg">
              <Menu className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{course.title}</h2>
              <div className="flex items-center space-x-2 mt-1">
                <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  UNIT {course.unitNumber}
                </span>
                <span className="text-white/90">{course.chapters.length} chapters</span>
              </div>
            </div>
          </div>
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-3xl">{course.icon}</span>
          </div>
        </div>
      </div>

      {/* Chapters List */}
      <div className="space-y-4">
        {course.chapters.map((chapter, index) => {
          const status = getChapterStatus(chapter)
          const progressPercentage = getProgressPercentage(chapter.completedLessons, chapter.totalLessons)
          // const isExpanded = expandedChapters.has(chapter.id) // Not used for this design, but kept for reference

          return (
            <div key={chapter.id} className="relative">
              {/* Connection Line */}
              {index < course.chapters.length - 1 && (
                <div className="absolute left-1/2 bottom-0 w-0.5 h-8 bg-yellow-300 transform translate-y-full -translate-x-0.5 z-0"></div>
              )}

              <div
                className={`relative bg-white rounded-2xl border-2 p-6 transition-all duration-300 cursor-pointer ${
                  status === "in-progress"
                    ? "border-orange-400 shadow-lg"
                    : status === "completed"
                      ? "border-green-400"
                      : status === "locked"
                        ? "border-gray-300 opacity-75"
                        : "border-gray-200 hover:border-orange-300"
                }`}
                onClick={() => handleChapterClick(chapter)}
              >
                {/* Continue Badge */}
                {status === "in-progress" && (
                  <div className="absolute -top-3 right-6 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    CONTINUE
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                        CHAPTER {chapter.chapterNumber}
                      </span>
                      {status === "completed" && <CheckCircle className="h-5 w-5 text-green-500" />}
                      {status === "locked" && <Lock className="h-5 w-5 text-gray-400" />}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{chapter.title}</h3>

                    <p className="text-gray-600 mb-4">
                      {chapter.completedLessons} of {chapter.totalLessons} lessons completed
                    </p>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          status === "completed" ? "bg-green-500" : "bg-orange-500"
                        }`}
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>

                    {/* Chapter Description (optional, based on image it's not explicitly there for each chapter) */}
                    {/* {chapter.description && <p className="text-sm text-gray-500">{chapter.description}</p>} */}
                  </div>

                  <div className="ml-6">
                    <button
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                        status === "locked"
                          ? "bg-gray-200 cursor-not-allowed"
                          : status === "completed"
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-orange-500 hover:bg-orange-600"
                      }`}
                      disabled={status === "locked"}
                    >
                      {status === "locked" ? (
                        <Lock className="h-6 w-6 text-gray-400" />
                      ) : (
                        <Play className="h-6 w-6 text-white ml-1" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Premium Badge for Locked Content */}
                {status === "locked" && (
                  <div className="mt-4 p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-purple-800">Premium Content</p>
                        <p className="text-xs text-purple-600">Upgrade to access this chapter</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate("/student/payment")
                        }}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                      >
                        Upgrade
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CourseChaptersList
