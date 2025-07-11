import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { lessonAPI, courseAPI } from "../../api"
import CourseChaptersList from "../../components/studentComponent/CourseChaptersList"

const CourseDetailStudent = () => {
  const { courseId } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourseDetails = async () => {
      setLoading(true)
      try {
        // Fetch course basic info
        const courseResponse = await courseAPI.getById(courseId)
        const courseData = courseResponse.data

        // Fetch all lessons under the course
        const lessonsResponse = await lessonAPI.getByCourse(courseId)
        const lessons = lessonsResponse.data || []

        // Optional: Group lessons by chapter if your data supports chapters
        const chaptersMap = {}
        lessons.forEach((lesson) => {
          const chapterId = lesson.chapter_id || "uncategorized"
          if (!chaptersMap[chapterId]) {
            chaptersMap[chapterId] = {
              id: chapterId,
              chapterNumber: lesson.chapter_number || 1,
              title: lesson.chapter_title || `Chapter ${lesson.chapter_number || 1}`,
              description: lesson.chapter_description || "",
              totalLessons: 0,
              completedLessons: 0,
              isLocked: false, // You can handle lock logic based on progress
              lessons: [],
            }
          }
          chaptersMap[chapterId].lessons.push(lesson)
          chaptersMap[chapterId].totalLessons++
          if (lesson.isCompleted) chaptersMap[chapterId].completedLessons++
        })

        const chapters = Object.values(chaptersMap)

        setCourse({
          id: courseData.id,
          title: courseData.title,
          icon: courseData.emoji || "📘",
          chapters,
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
          <Link to="/student/levels" className="hover:text-purple-600 transition-colors">
            Levels
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{course.title}</span>
        </div>

        {/* Course Chapters List */}
        <CourseChaptersList course={course} />

        {/* Back to Levels Button */}
        <div className="mt-8 text-center">
          <Link
            to="/student/levels"
            className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Levels</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailStudent
