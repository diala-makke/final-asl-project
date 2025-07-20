import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { lessonAPI, courseAPI, videoAPI } from "../../api"
import CourseLessonsList from "../../components/studentComponent/CourseLessonList"

const CourseDetailStudent = () => {
  const { courseId, levelId } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  

  useEffect(() => {
    const fetchCourseDetails = async () => {
      setLoading(true)
      try {
        // Fetch base course
        const courseResponse = await courseAPI.getById(courseId)
        const courseData = courseResponse.data

        // Fetch lessons under course
        const lessonsResponse = await lessonAPI.getByCourse(courseId)
        const rawLessons = lessonsResponse.data || []

        // Enrich lessons with video progress for current user
        const lessons = await Promise.all(
          rawLessons.map(async (lesson) => {
            try {
              const res = await videoAPI.getLessonProgress(lesson.id)
              const { total_videos, completed_videos, is_complete } = res.data
              return {
                ...lesson,
                totalVideos: total_videos,
                completedVideos: completed_videos,
                isCompleted: is_complete,
              }
            } catch (err) {
              console.warn("Progress fetch failed for lesson", lesson.id)
              return {
                ...lesson,
                totalVideos: 0,
                completedVideos: 0,
                isCompleted: false,
              }
            }
          })
        )

        const totalLessons = lessons.length
        const completedLessons = lessons.filter((l) => l.isCompleted).length
        const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

        setCourse({
          id: courseData.id,
          title: courseData.title,
          icon: courseData.emoji || "📘",
          lessons,
          totalLessons,
          completedLessons,
          progress,
        })
      } catch (err) {
        console.error("Error fetching course or lessons:", err)
        setCourse(null)
      } finally {
        setLoading(false)
      }
    }

    fetchCourseDetails()
  }, [courseId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Course not found</h1>
          <Link
            to="/student/levels"
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Levels</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link to="/student/levels" className="hover:text-purple-600 transition-colors">Levels</Link>
          <span>/</span>
          <Link to={`/student/levels/${levelId}`} className="hover:text-purple-600 transition-colors">Back</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{course.title}</span>
        </div>

        {/* Course Header + Progress */}
        <div className="bg-orange-100 p-4 rounded-xl mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-orange-800">{course.title}</h2>
            <span className="text-sm font-medium text-gray-700">
              {course.completedLessons} of {course.totalLessons} lessons completed
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2 mt-2">
            <div
              className="bg-orange-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        {/* Lessons List */}
        <CourseLessonsList course={course} courseId={course.id} />

        {/* Back Button */}
        <div className="mt-8 text-center">
          <Link
            to={`/student/levels/${levelId}`}
            className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Courses</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailStudent
