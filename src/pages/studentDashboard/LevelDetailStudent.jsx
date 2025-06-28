"use client"

import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
  // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
import {
  ArrowLeft,
  BookOpen,
  Play,
  Lock,
  CheckCircle,
  Clock,
  Star,
  Trophy,
  ArrowRight,
  Award,
  TrendingUp,
} from "lucide-react"

const LevelDetailStudent = () => {
  const { levelId } = useParams()
  const navigate = useNavigate()
  const [level, setLevel] = useState(null)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [userProgress, setUserProgress] = useState({
    completedCourses: [1, 2],
    currentCourse: 3,
    totalXP: 1250,
  })

  useEffect(() => {
    const fetchLevelData = async () => {
      // Simulate API call
      setTimeout(() => {
        // Mock level data
        const levelData = {
          1: {
            id: 1,
            title: "Beginner",
            description: "Start your LSL journey with basic signs and greetings",
            emoji: "🌱",
            totalCourses: 8,
            estimatedHours: 12,
            difficulty: "Easy",
            xpReward: 500,
          },
          2: {
            id: 2,
            title: "Elementary",
            description: "Build on basics with everyday conversations",
            emoji: "🌿",
            totalCourses: 10,
            estimatedHours: 18,
            difficulty: "Easy",
            xpReward: 750,
          },
        }

        // Mock courses data
        const coursesData = {
          1: [
            {
              id: 1,
              title: "Basic Greetings",
              description: "Learn essential greeting signs for daily interactions",
              emoji: "👋",
              chapters: 6,
              duration: "45 min",
              difficulty: "Easy",
              xpReward: 100,
              isCompleted: true,
              isUnlocked: true,
              completedChapters: 6,
              skills: ["Hello", "Goodbye", "Nice to meet you", "How are you?"],
            },
            {
              id: 2,
              title: "Numbers 1-20",
              description: "Master number signs from 1 to 20",
              emoji: "🔢",
              chapters: 4,
              duration: "30 min",
              difficulty: "Easy",
              xpReward: 80,
              isCompleted: true,
              isUnlocked: true,
              completedChapters: 4,
              skills: ["Numbers 1-10", "Numbers 11-20", "Counting", "Age"],
            },
            {
              id: 3,
              title: "Family Members",
              description: "Learn to sign family relationships",
              emoji: "👨‍👩‍👧‍👦",
              chapters: 5,
              duration: "40 min",
              difficulty: "Easy",
              xpReward: 90,
              isCompleted: false,
              isUnlocked: true,
              completedChapters: 2,
              skills: ["Mother", "Father", "Sister", "Brother", "Grandparents"],
            },
            {
              id: 4,
              title: "Colors",
              description: "Express colors in Lebanese Sign Language",
              emoji: "🌈",
              chapters: 4,
              duration: "35 min",
              difficulty: "Easy",
              xpReward: 75,
              isCompleted: false,
              isUnlocked: true,
              completedChapters: 0,
              skills: ["Primary Colors", "Secondary Colors", "Describing Objects"],
            },
            {
              id: 5,
              title: "Basic Emotions",
              description: "Share your feelings through signs",
              emoji: "😊",
              chapters: 6,
              duration: "50 min",
              difficulty: "Easy",
              xpReward: 95,
              isCompleted: false,
              isUnlocked: false,
              completedChapters: 0,
              skills: ["Happy", "Sad", "Angry", "Excited", "Tired", "Confused"],
            },
            {
              id: 6,
              title: "Days & Time",
              description: "Talk about time and days of the week",
              emoji: "📅",
              chapters: 5,
              duration: "45 min",
              difficulty: "Easy",
              xpReward: 85,
              isCompleted: false,
              isUnlocked: false,
              completedChapters: 0,
              skills: ["Days of Week", "Months", "Time", "Yesterday/Today/Tomorrow"],
            },
            {
              id: 7,
              title: "Common Objects",
              description: "Sign everyday items and objects",
              emoji: "🏠",
              chapters: 7,
              duration: "55 min",
              difficulty: "Easy",
              xpReward: 105,
              isCompleted: false,
              isUnlocked: false,
              completedChapters: 0,
              skills: ["House Items", "School Items", "Personal Items", "Technology"],
            },
            {
              id: 8,
              title: "Basic Conversations",
              description: "Put it all together in simple conversations",
              emoji: "💬",
              chapters: 8,
              duration: "60 min",
              difficulty: "Medium",
              xpReward: 120,
              isCompleted: false,
              isUnlocked: false,
              completedChapters: 0,
              skills: ["Introductions", "Small Talk", "Asking Questions", "Responses"],
            },
          ],
          2: [
            {
              id: 9,
              title: "Daily Activities",
              description: "Express daily routines and activities",
              emoji: "🏃‍♂️",
              chapters: 6,
              duration: "50 min",
              difficulty: "Easy",
              xpReward: 110,
              isCompleted: false,
              isUnlocked: true,
              completedChapters: 0,
              skills: ["Morning Routine", "Work/School", "Exercise", "Hobbies"],
            },
            // Add more courses for level 2...
          ],
        }

        setLevel(levelData[levelId])
        setCourses(coursesData[levelId] || [])
        setLoading(false)
      }, 1000)
    }

    fetchLevelData()
  }, [levelId])

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600 bg-green-100"
      case "Medium":
        return "text-yellow-600 bg-yellow-100"
      case "Hard":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getProgressPercentage = (completed, total) => {
    return total > 0 ? Math.round((completed / total) * 100) : 0
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="h-32 bg-gray-200 rounded-2xl mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!level) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Level not found</h1>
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

  const completedCoursesCount = courses.filter((course) => course.isCompleted).length
  const levelProgress = getProgressPercentage(completedCoursesCount, courses.length)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-2 text-sm text-gray-600 mb-8"
        >
          <Link to="/student/levels" className="hover:text-purple-600 transition-colors">
            Levels
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{level.title}</span>
        </motion.div>

        {/* Level Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-4 mb-6 lg:mb-0">
              <div className="text-6xl">{level.emoji}</div>
              <div>
                <h1 className="text-4xl font-bold mb-2">{level.title} Level</h1>
                <p className="text-lg opacity-90 mb-4">{level.description}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{level.totalCourses} Courses</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{level.estimatedHours} Hours</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4" />
                    <span>{level.xpReward} XP Total</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white bg-opacity-20 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold mb-2">{levelProgress}%</div>
              <div className="text-sm opacity-90 mb-3">Level Progress</div>
              <div className="w-32 bg-white bg-opacity-30 rounded-full h-2">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${levelProgress}%` }}
                ></div>
              </div>
              <div className="text-xs opacity-80 mt-2">
                {completedCoursesCount} of {courses.length} courses
              </div>
            </div>
          </div>
        </motion.div>

        {/* Progress Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg border border-purple-100">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{completedCoursesCount}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-blue-100">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 rounded-full">
                <Play className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {courses.filter((c) => c.isUnlocked && !c.isCompleted).length}
                </p>
                <p className="text-sm text-gray-600">Available</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gray-100 rounded-full">
                <Lock className="h-6 w-6 text-gray-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{courses.filter((c) => !c.isUnlocked).length}</p>
                <p className="text-sm text-gray-600">Locked</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-orange-100">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-orange-100 rounded-full">
                <Trophy className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {courses.reduce((sum, course) => sum + (course.isCompleted ? course.xpReward : 0), 0)}
                </p>
                <p className="text-sm text-gray-600">XP Earned</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {courses.map((course, index) => {
            const progressPercentage = getProgressPercentage(course.completedChapters, course.chapters)
            const isCurrentCourse = course.id === userProgress.currentCourse

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={`relative group ${course.isUnlocked ? "cursor-pointer" : "cursor-not-allowed"}`}
              >
                <div
                  className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 h-full ${
                    course.isUnlocked
                      ? "border-purple-100 hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
                      : "border-gray-200 opacity-60"
                  } ${isCurrentCourse ? "ring-2 ring-purple-400 ring-opacity-50" : ""}`}
                >
                  {/* Lock Overlay for Locked Courses */}
                  {!course.isUnlocked && (
                    <div className="absolute inset-0 bg-gray-50 bg-opacity-90 rounded-2xl flex items-center justify-center z-10">
                      <div className="text-center">
                        <Lock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500 text-sm font-medium">Complete previous courses</p>
                      </div>
                    </div>
                  )}

                  {/* Current Course Badge */}
                  {isCurrentCourse && (
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      CURRENT
                    </div>
                  )}

                  {/* Completed Badge */}
                  {course.isCompleted && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-full shadow-lg">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  )}

                  {/* Course Content */}
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-3">{course.emoji}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{course.description}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Progress</span>
                      <span className="text-sm font-bold text-purple-600">{progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {course.completedChapters} of {course.chapters} chapters
                    </p>
                  </div>

                  {/* Course Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Chapters</span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{course.chapters}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Duration</span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{course.duration}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Difficulty</span>
                      </div>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(course.difficulty)}`}
                      >
                        {course.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">XP Reward</span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{course.xpReward} XP</span>
                    </div>
                  </div>

                  {/* Skills Preview */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Skills you'll learn:</h4>
                    <div className="flex flex-wrap gap-1">
                      {course.skills.slice(0, 2).map((skill, skillIndex) => (
                        <span key={skillIndex} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                      {course.skills.length > 2 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{course.skills.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  {course.isUnlocked ? (
                    <Link
                      to={`/student/courses/${course.id}`}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-4 rounded-xl font-medium hover:from-purple-700 hover:to-pink-600 transition-all duration-300 flex items-center justify-center space-x-2 group"
                    >
                      <span>
                        {course.isCompleted ? "Review Course" : progressPercentage > 0 ? "Continue" : "Start Course"}
                      </span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-500 py-3 px-4 rounded-xl font-medium cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      <Lock className="h-4 w-4" />
                      <span>Locked</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Level Completion Reward */}
        {levelProgress === 100 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white text-center"
          >
            <Award className="h-16 w-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">🎉 Level Completed!</h2>
            <p className="text-lg opacity-90 mb-6">
              Congratulations! You've mastered the {level.title} level. Ready for the next challenge?
            </p>
            <Link
              to="/student/levels"
              className="inline-flex items-center space-x-2 bg-white text-green-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors"
            >
              <span>Continue to Next Level</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}

        {/* Back to Levels Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-8 text-center"
        >
          <Link
            to="/student/levels"
            className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Levels</span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default LevelDetailStudent
