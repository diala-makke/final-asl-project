import { Play, Lock, CheckCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { lessonAPI } from "../../api"

const CourseLessonsList = ({ course, courseId, isPremium = false  }) => {
  const navigate = useNavigate()

  const handleLessonClick = async (lesson) => {
    if (lesson.isLocked && !isPremium) {
      navigate("/student/payment")
      return
    }

    try {
      const res = await lessonAPI.getVideos(lesson.id)
      const videos = res.data?.videos

      if (videos && videos.length > 0) {
    navigate(`/student/courses/${courseId}/lessons/${lesson.id}/video/${videos[0].id}`)
      } else {
        console.warn(`No videos found for lesson ${lesson.id}`)
      }
    } catch (err) {
      console.error("Failed to fetch lesson videos", err)
    }
  }

  const getLessonStatus = (lesson) => {
    if (lesson.isLocked && !isPremium) return "locked"
    if (lesson.isCompleted) return "completed"
    return "not-started"
  }

  if (!course || !course.lessons) return <div>Loading lessons...</div>

  return (
    <div className="space-y-4">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-purple-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{course.title}</h2>
            <p className="text-white/90 mt-1">{course.lessons.length} lessons</p>
          </div>
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-3xl">{course.icon || "📘"}</span>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      {course.lessons.map((lesson, index) => {
        const status = getLessonStatus(lesson)

        return (
          <div
            key={lesson.id}
            onClick={() => status !== "locked" && handleLessonClick(lesson)}
            className={`relative bg-white border-2 rounded-2xl p-6 transition-all duration-300 cursor-pointer ${
              status === "completed"
                ? "border-green-400"
                : status === "locked"
                ? "border-gray-300 opacity-70 cursor-not-allowed"
                : "border-purple-300 hover:shadow-lg"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-gray-600">Lesson {index + 1}</span>
                  {status === "completed" && <CheckCircle className="h-5 w-5 text-green-500" />}
                  {status === "locked" && <Lock className="h-5 w-5 text-gray-400" />}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{lesson.title}</h3>
                <p className="text-sm text-gray-500">{lesson.duration_minutes} min</p>
                        
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  lesson.isCompleted ? "bg-green-500" : "bg-purple-500"
                }`}
                style={{ width: `${lesson.isCompleted ? 100 : 0}%` }}
              ></div>
            </div>
              </div>

              <div>
                <button
                  disabled={status === "locked"}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    status === "locked"
                      ? "bg-gray-200"
                      : status === "completed"
                      ? "bg-green-500 hover:bg-green-600"
                      : "bg-purple-500 hover:bg-purple-600"
                  }`}
                >
                  <Play className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default CourseLessonsList
