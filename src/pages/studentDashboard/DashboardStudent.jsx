"use client"

import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../context/AuthContext"
import { levelAPI, courseAPI, lessonAPI, videoAPI } from "../../api"
import { AnimatePresence, motion } from "framer-motion"
import WeeklyGoal from "../../components/common/WeeklyGoal"
import StreakTracker from "../../components/common/StreakTracker"
import UserStats from "../../components/common/UserStats"
import { useNavigate } from "react-router-dom"

const DashboardStudent = () => {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [levels, setLevels] = useState([])
  const [courses, setCourses] = useState([])
  const [lessons, setLessons] = useState([]) // Lessons for the currently selected/active course in modal
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState({
    courses: [], // Progress for all courses in the current level
    lessons: [], // Progress for lessons in the currently selected/active course (for modal)
  })
  const [selectedCourse, setSelectedCourse] = useState(null) // The course whose lessons are shown in the modal
  const [showCourseModal, setShowCourseModal] = useState(false)

  const [userProgress, setUserProgress] = useState({
    currentLevel: null,
    currentCourse: null,
    currentLesson: null,
    currentVideo: null,
    totalXP: user?.total_xp || 0,
    weeklyGoal: user?.weekly_goal || 5,
    completedThisWeek: user?.completed_this_week || 0,
    currentStreak: user?.current_streak || 0,
  })

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)

        // 1. Get all levels
        const levelsRes = await levelAPI.getAll()
        setLevels(levelsRes.data)

        // Determine the user's current level based on backend data (user.level_id)
        const currentLevel = levelsRes.data.find((level) => level.id === user.level_id)

        let fetchedCourses = []
        let currentCourse = null
        let currentLesson = null
        let currentVideo = null
        let allLessonsInCurrentCourse = []
        let allLessonProgressInCurrentCourse = []

        if (currentLevel?.id) {
          // 2. Get courses for the current level
          const coursesRes = await courseAPI.getCoursesByLevel(currentLevel.id)
          fetchedCourses = coursesRes.data
          setCourses(fetchedCourses)

          // 3. Get progress for all courses in the current level
          const courseIds = fetchedCourses.map((c) => c.id)
          const coursesProgressRes = await videoAPI.getBatchCourseProgress(courseIds)
          const progressArray = Object.entries(coursesProgressRes.data).map(([courseId, prog]) => ({
            course_id: Number.parseInt(courseId),
            ...prog,
          }))
          setProgress((prev) => ({ ...prev, courses: progressArray }))

          // 4. Determine the user's current course
          // Prioritize user's last active course from backend, otherwise find the first uncompleted course
          currentCourse = fetchedCourses.find((course) => course.id === user.current_course_id)
          if (!currentCourse) {
            currentCourse =
              fetchedCourses.find((course) => {
                const courseProg = progressArray.find((p) => p.course_id === course.id)
                return !courseProg?.is_completed
              }) || fetchedCourses[0] // Fallback to first course if all are completed or no uncompleted found
          }

          if (currentCourse) {
            // 5. Get lessons for the current course
            const lessonsRes = await lessonAPI.getByCourse(currentCourse.id)
            allLessonsInCurrentCourse = lessonsRes.data
            // Note: setLessons is used for the modal, not the main dashboard lesson list
            // The main dashboard lesson list will filter based on userProgress.currentCourse.id

            // 6. Get progress for all lessons in the current course
            const lessonProgressPromises = allLessonsInCurrentCourse.map((lesson) =>
              videoAPI.getLessonProgress(lesson.id),
            )
            const lessonProgressResponses = await Promise.all(lessonProgressPromises)
            allLessonProgressInCurrentCourse = lessonProgressResponses.flatMap((res) => res.data || [])
            setProgress((prev) => ({ ...prev, lessons: allLessonProgressInCurrentCourse }))

            // 7. Determine the user's current lesson
            currentLesson = allLessonsInCurrentCourse.find((lesson) => lesson.id === user.current_lesson_id)
            if (!currentLesson) {
              currentLesson =
                allLessonsInCurrentCourse.find((lesson) => {
                  const lessonProg = allLessonProgressInCurrentCourse.find((p) => p.lesson_id === lesson.id)
                  return !lessonProg?.is_completed
                }) || allLessonsInCurrentCourse[0] // Fallback to first lesson
            }

            if (currentLesson) {
              // 8. Get videos for the current lesson
              const videosRes = await videoAPI.getVideosByLesson(currentLesson.id)
              currentVideo = videosRes.data.find((video) => video.id === user.current_video_id)
              if (!currentVideo) {
                // For simplicity, assume the first video in the current lesson if no specific video is tracked
                currentVideo = videosRes.data[0]
              }
            }
          }
        }

        // Update userProgress state
        setUserProgress((prev) => ({
          ...prev,
          currentLevel,
          currentCourse,
          currentLesson,
          currentVideo,
          totalXP: user?.total_xp || 0,
          weeklyGoal: user?.weekly_goal || 5,
          completedThisWeek: user?.completed_this_week || 0,
          currentStreak: user?.current_streak || 0,
        }))
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchDashboardData()
    }
  }, [user]) // Re-run when user object changes

  const handleUnitClick = async (course) => {
    try {
      // Fetch lessons and their progress specifically for the clicked course
      const lessonsRes = await lessonAPI.getByCourse(course.id)
      const fetchedLessonsForModal = lessonsRes.data

      const lessonProgressPromises = fetchedLessonsForModal.map((lesson) => videoAPI.getLessonProgress(lesson.id))
      const lessonProgressResponses = await Promise.all(lessonProgressPromises)
      const allLessonProgressForModal = lessonProgressResponses.flatMap((res) => res.data || [])

      // Set state for the modal
      setSelectedCourse(course)
      setLessons(fetchedLessonsForModal) // This will update the lessons displayed in the modal
      setProgress((prev) => ({
        ...prev,
        lessons: allLessonProgressForModal, // Update only the lessons progress part
      }))
      setShowCourseModal(true)
    } catch (error) {
      console.error("Error loading course for modal:", error)
    }
  }

  const handleContinueLearning = () => {
    if (userProgress.currentVideo) {
      navigate(`/student/lessons/${userProgress.currentLesson.id}/video/${userProgress.currentVideo.id}`)
    } else if (userProgress.currentLesson) {
      navigate(`/student/lessons/${userProgress.currentLesson.id}`)
    } else if (userProgress.currentCourse) {
      navigate(`/student/levels/${userProgress.currentLevel.id}/courses/${userProgress.currentCourse.id}`)
    } else if (userProgress.currentLevel) {
      navigate(`/student/levels/${userProgress.currentLevel.id}`)
    } else {
      navigate("/student/levels") // Fallback to levels page
    }
  }

  const handleGoalUpdate = (newCompleted) => {
    setUserProgress((prev) => ({
      ...prev,
      completedThisWeek: newCompleted,
    }))
    // In a real application, you would send this update to your backend
    console.log(`Weekly progress updated: ${newCompleted} of ${userProgress.weeklyGoal} lessons`)
  }

  const handleLessonClick = (lesson) => {
    const lessonProgress = progress.lessons.find((l) => l.lesson_id === lesson.id)
    const isCompleted = lessonProgress?.is_completed
    const isCurrent = lesson.id === userProgress.currentLesson?.id

    // Determine if the lesson is locked based on its position relative to the current lesson
    const allLessonsInModal = lessons.filter((l) => l.course_id === selectedCourse.id)
    const currentLessonIndexInModal = allLessonsInModal.findIndex((l) => l.id === userProgress.currentLesson?.id)
    const clickedLessonIndexInModal = allLessonsInModal.findIndex((l) => l.id === lesson.id)

    const isLocked = !isCompleted && !isCurrent && clickedLessonIndexInModal > currentLessonIndexInModal

    if (isLocked) {
      console.log("Lesson is locked. Cannot navigate.")
      return
    }

    // Navigate to the lesson page
    navigate(`/student/lessons/${lesson.id}`)
    setShowCourseModal(false) // Close modal after navigating
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto"
          ></motion.div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="mt-4 text-purple-700 font-medium"
          >
            Loading your dashboard...
          </motion.p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 pb-20">
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                LearnSign
              </span>
            </div>
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-800 font-medium">
                {user?.name?.charAt(0) || "U"}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {user?.name || "Student"}!</h1>
            <p className="text-purple-600">
              {userProgress.currentLevel
                ? `Currently learning at ${userProgress.currentLevel.name} level`
                : "Ready to start your sign language journey?"}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Continue Learning</h3>

                <div className="space-y-4">
                  {courses.map((course, index) => {
                    const courseProgress = progress.courses.find((p) => p.course_id === course.id)
                    const isCompleted = courseProgress?.is_completed
                    const isCurrent = course.id === userProgress.currentCourse?.id

                    // Determine if a course is locked. A course is locked if it's not completed,
                    // not the current course, and its index is greater than the current course's index.
                    const currentCourseIndex = courses.findIndex((c) => c.id === userProgress.currentCourse?.id)
                    const isLocked = !isCompleted && !isCurrent && index > currentCourseIndex

                    // Only show the current course, completed courses, and the next 3 upcoming courses
                    const showCourse =
                      isCompleted || isCurrent || (index >= currentCourseIndex && index <= currentCourseIndex + 3)

                    if (!showCourse) return null

                    const progressPercentage = course.total_lessons
                      ? ((courseProgress?.completed_lessons || 0) / course.total_lessons) * 100
                      : 0

                    return (
                      <motion.div
                        key={course.id}
                        whileHover={!isLocked ? { scale: 1.01 } : {}}
                        onClick={() => {
                          if (!isLocked) handleUnitClick(course)
                        }}
                        className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                          isCurrent
                            ? "border-purple-500 bg-purple-50 shadow-md"
                            : isCompleted
                              ? "border-green-200 bg-green-50"
                              : isLocked
                                ? "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"
                                : "border-gray-200 hover:border-purple-300 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                              CHAPTER {index + 1}
                            </span>
                            {isCurrent && (
                              <span className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                                CONTINUE
                              </span>
                            )}
                            {isLocked && (
                              <span className="bg-gray-300 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                                LOCKED
                              </span>
                            )}
                            {isCompleted && (
                              <span className="bg-green-300 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                COMPLETED
                              </span>
                            )}
                          </div>
                          <motion.button
                            whileHover={!isLocked ? { scale: 1.1 } : {}}
                            whileTap={!isLocked ? { scale: 0.9 } : {}}
                            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                              isLocked ? "bg-gray-300" : "bg-gradient-to-r from-purple-600 to-pink-500"
                            }`}
                            disabled={isLocked}
                          >
                            <svg
                              className="w-5 h-5 text-white ml-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                          </motion.button>
                        </div>

                        <h4 className="text-lg font-bold text-gray-800 mt-2">{course.title}</h4>
                        <p className="text-gray-600 text-sm">{course.description || "No description"}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          {courseProgress?.completed_lessons || 0} of {course.total_lessons || 0} lessons completed
                        </p>

                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-500"
                              style={{ width: `${progressPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>

              {/* Current Chapters / Lessons Section - Display lessons of the current course */}
              {userProgress.currentCourse && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8"
                >
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    Lessons in {userProgress.currentCourse.title}
                  </h3>
                  <div className="space-y-4">
                    {lessons // 'lessons' state now holds lessons for the selectedCourse (which is currentCourse here)
                      .filter((lesson) => lesson.course_id === userProgress.currentCourse.id)
                      .map((lesson, index, allLessons) => {
                        const lessonProgress = progress.lessons.find((l) => l.lesson_id === lesson.id)
                        const isCompleted = lessonProgress?.is_completed
                        const isCurrent = lesson.id === userProgress.currentLesson?.id
                        const currentLessonIndex = allLessons.findIndex((l) => l.id === userProgress.currentLesson?.id)
                        const isLocked = !isCompleted && !isCurrent && index > currentLessonIndex

                        return (
                          <motion.div
                            key={lesson.id}
                            whileHover={!isLocked ? { x: 5 } : {}}
                            onClick={() => {
                              if (!isLocked) handleLessonClick(lesson)
                            }}
                            className={`p-4 rounded-lg border ${isLocked ? "border-gray-200" : "border-transparent"} shadow-sm mb-4 transition ${
                              isCompleted
                                ? "bg-white"
                                : isCurrent
                                  ? "bg-purple-50"
                                  : isLocked
                                    ? "bg-gray-50 cursor-not-allowed"
                                    : "bg-white hover:bg-purple-50 cursor-pointer"
                            }`}
                          >
                            <div
                              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold mr-4 ${
                                isCompleted
                                  ? "bg-green-100 text-green-800"
                                  : isCurrent
                                    ? "bg-purple-100 text-purple-800"
                                    : isLocked
                                      ? "bg-gray-200 text-gray-600"
                                      : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{lesson.title}</h4>
                              <p className="text-sm text-gray-500 mt-1">{lesson.description || "No description"}</p>
                              <div className="mt-2 text-xs text-gray-400">
                                {isCompleted ? (
                                  <span className="text-green-600">Completed</span>
                                ) : isCurrent ? (
                                  <span className="text-purple-600">In Progress</span>
                                ) : isLocked ? (
                                  <span className="text-gray-500">Locked</span>
                                ) : (
                                  <span>Ready to start</span>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )
                      })}
                  </div>
                </motion.div>
              )}
            </div>

            <div className="space-y-6">
              <WeeklyGoal
                completed={userProgress.completedThisWeek}
                goal={userProgress.weeklyGoal}
                onGoalUpdate={handleGoalUpdate}
              />

              <StreakTracker currentStreak={userProgress.currentStreak} onContinueLearning={handleContinueLearning} />

              <UserStats
                userLevel={userProgress.currentLevel?.name || "Beginner"}
                unitsCompleted={progress.courses.filter((c) => c.is_completed).length}
                totalUnits={courses.length}
                studyTime={user?.total_study_time || "0h"}
                totalXP={userProgress.totalXP}
              />

              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
              >
                <h3 className="font-bold text-xl text-gray-800 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => console.log("Practice vocabulary feature coming soon!")}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-purple-50 to-indigo-50 hover:from-purple-100 hover:to-indigo-100 transition-all border border-purple-100"
                  >
                    <div className="flex items-center">
                      <div className="bg-purple-100 p-2 rounded-lg mr-3">
                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          ></path>
                        </svg>
                      </div>
                      <span className="font-medium text-gray-700">Practice Vocabulary</span>
                    </div>
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 5l7 7-7 7M5 5l7 7-7 7"
                      ></path>
                    </svg>
                  </motion.button>

                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => console.log("Quiz feature coming soon!")}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-all border border-blue-100"
                  >
                    <div className="flex items-center">
                      <div className="bg-blue-100 p-2 rounded-lg mr-3">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          ></path>
                        </svg>
                      </div>
                      <span className="font-medium text-gray-700">Take a Quiz</span>
                    </div>
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 5l7 7-7 7M5 5l7 7-7 7"
                      ></path>
                    </svg>
                  </motion.button>
                </div>
              </motion.div> */}
            </div>
          </div>
        </div>
      </div>

      {/* Course Modal */}
      <AnimatePresence>
        {showCourseModal && selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-purple-900">{selectedCourse.title}</h3>
                <button
                  onClick={() => setShowCourseModal(false)}
                  className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-lg mb-6">
                <p className="text-gray-700">{selectedCourse.description}</p>
              </div>

              <h4 className="font-medium text-gray-800 text-lg mb-4">Lessons in this course</h4>
              <div className="space-y-3 mb-6">
                {lessons // 'lessons' state now holds lessons for the selectedCourse
                  .filter((l) => l.course_id === selectedCourse.id) // Ensure we only show lessons for the current modal course
                  .map((lesson, index, filteredLessons) => {
                    const lessonProgress = progress.lessons.find((p) => p.lesson_id === lesson.id)
                    const isCompleted = lessonProgress?.is_completed
                    const isCurrent = lesson.id === userProgress.currentLesson?.id

                    // Determine if the lesson is locked based on its position relative to the current lesson
                    const currentLessonIndex = filteredLessons.findIndex((l) => l.id === userProgress.currentLesson?.id)
                    const isLocked = !isCompleted && !isCurrent && index > currentLessonIndex

                    // Only show:
                    // 1. All completed lessons
                    // 2. Current lesson
                    // 3. Next 3 lessons after current (locked, but visible)
                    const showLesson =
                      isCompleted ||
                      isCurrent ||
                      (currentLessonIndex >= 0 && index >= currentLessonIndex && index <= currentLessonIndex + 3)

                    if (!showLesson) return null

                    return (
                      <motion.div
                        key={lesson.id}
                        whileHover={!isLocked ? { x: 5 } : {}}
                        onClick={() => handleLessonClick(lesson)}
                        className={`flex items-center p-4 rounded-lg border ${
                          !isLocked ? "cursor-pointer transition-colors" : "cursor-not-allowed"
                        } ${
                          isCurrent
                            ? "bg-purple-50 border-purple-200"
                            : isCompleted
                              ? "bg-green-50 border-green-200"
                              : "bg-gray-50 border-gray-200"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                            isCurrent
                              ? "bg-gradient-to-br from-purple-600 to-indigo-600"
                              : isCompleted
                                ? "bg-gradient-to-br from-green-500 to-teal-500"
                                : "bg-gradient-to-br from-gray-400 to-gray-500"
                          } text-white font-bold`}
                        >
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">
                            {lesson.title}
                            {isCurrent && (
                              <span className="ml-2 text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                                In Progress
                              </span>
                            )}
                            {isCompleted && (
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                Completed
                              </span>
                            )}
                            {isLocked && (
                              <span className="ml-2 text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                                Locked
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-gray-500">{lesson.description || "Lesson content"}</p>
                        </div>
                        {!isLocked && (
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                          </svg>
                        )}
                      </motion.div>
                    )
                  })}
              </div>

              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowCourseModal(false)}
                  className="flex-1 bg-white border border-purple-600 text-purple-600 hover:bg-purple-50 py-3 rounded-xl font-medium transition-colors"
                >
                  Close
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowCourseModal(false)
                    handleContinueLearning() // This will navigate to the current lesson/video
                  }}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 rounded-xl font-medium shadow-md transition-all"
                >
                  {userProgress.currentLesson?.course_id === selectedCourse.id ? "Continue Learning" : "Start Learning"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DashboardStudent
