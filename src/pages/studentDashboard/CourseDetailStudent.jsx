"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import CourseChaptersList from "../../components/studentComponent/CourseChaptersList" // Updated import

const CourseDetailStudent = () => {
  const { courseId } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  // Sample course data with chapters and lessons (consistent with LessonsPage.jsx)
  const sampleCourseData = {
    1: {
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
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Introduction to the course and what you'll learn",
            },
            {
              id: 2,
              title: "Basic Hand Positions",
              duration: "5:20",
              type: "video",
              isCompleted: true,
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Learn the fundamental hand positions for signing",
            },
            {
              id: 3,
              title: "Hello and Goodbye Signs",
              duration: "4:15",
              type: "video",
              isCompleted: false,
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Practice common greeting signs",
            },
            {
              id: 4,
              title: "Practice Session",
              duration: "6:30",
              type: "practice",
              isCompleted: false,
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Interactive practice with greeting signs",
            },
            {
              id: 5,
              title: "Chapter Quiz",
              duration: "10:00",
              type: "quiz",
              isCompleted: false,
              videoUrl: "/placeholder.svg?height=400&width=600",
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
          isLocked: false, // Changed to false for testing
          lessons: [
            {
              id: 6,
              title: "Asking Questions",
              duration: "7:00",
              type: "video",
              isCompleted: false,
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Learn how to ask questions in LSL",
            },
            {
              id: 7,
              title: "Responding to Questions",
              duration: "6:10",
              type: "video",
              isCompleted: false,
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Practice giving responses in LSL",
            },
          ],
        },
        {
          id: 3,
          chapterNumber: 3,
          title: "Family Members",
          description: "Learn to sign family relationships",
          totalLessons: 5,
          completedLessons: 0,
          isLocked: true, // Locked chapter
          lessons: [
            {
              id: 8,
              title: "Mother and Father",
              duration: "4:00",
              type: "video",
              isCompleted: false,
              videoUrl: "/placeholder.svg?height=400&width=600",
              description: "Signs for mother and father",
            },
          ],
        },
      ],
    },
    // Add more mock courses if needed for other courseIds
  }

  useEffect(() => {
    const fetchCourseDetails = async () => {
      setLoading(true)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      setCourse(sampleCourseData[courseId])
      setLoading(false)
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
