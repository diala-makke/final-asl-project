"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
  // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
import { Star, Lock, CheckCircle, ArrowRight, Trophy, Target, Clock, TrendingUp } from "lucide-react"

const LevelsStudent = () => {
  const [userProgress, setUserProgress] = useState({
    currentLevel: 1,
    completedLevels: [1],
    totalXP: 1250,
    streak: 7,
  })

  const [levels, setLevels] = useState([])
  const [loading, setLoading] = useState(true)

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchLevels = async () => {
      // Simulate API call
      setTimeout(() => {
        setLevels([
          {
            id: 1,
            title: "Beginner",
            description: "Start your LSL journey with basic signs and greetings",
            emoji: "🌱",
            totalCourses: 8,
            completedCourses: 6,
            estimatedHours: 12,
            difficulty: "Easy",
            isUnlocked: true,
            isCompleted: false,
            xpReward: 500,
            skills: ["Basic Greetings", "Numbers 1-10", "Family Signs", "Colors"],
          },
          {
            id: 2,
            title: "Elementary",
            description: "Build on basics with everyday conversations",
            emoji: "🌿",
            totalCourses: 10,
            completedCourses: 0,
            estimatedHours: 18,
            difficulty: "Easy",
            isUnlocked: true,
            isCompleted: false,
            xpReward: 750,
            skills: ["Daily Activities", "Food & Drinks", "Time & Calendar", "Weather"],
          },
          {
            id: 3,
            title: "Intermediate",
            description: "Express complex ideas and emotions",
            emoji: "🌳",
            totalCourses: 12,
            completedCourses: 0,
            estimatedHours: 25,
            difficulty: "Medium",
            isUnlocked: false,
            isCompleted: false,
            xpReward: 1000,
            skills: ["Emotions", "Descriptions", "Past & Future", "Questions"],
          },
          {
            id: 4,
            title: "Upper Intermediate",
            description: "Master advanced grammar and storytelling",
            emoji: "🌲",
            totalCourses: 15,
            completedCourses: 0,
            estimatedHours: 35,
            difficulty: "Medium",
            isUnlocked: false,
            isCompleted: false,
            xpReward: 1250,
            skills: ["Storytelling", "Complex Grammar", "Cultural Context", "Idioms"],
          },
          {
            id: 5,
            title: "Advanced",
            description: "Achieve fluency and cultural understanding",
            emoji: "🏆",
            totalCourses: 18,
            completedCourses: 0,
            estimatedHours: 45,
            difficulty: "Hard",
            isUnlocked: false,
            isCompleted: false,
            xpReward: 1500,
            skills: ["Fluent Conversation", "Cultural Nuances", "Professional Signs", "Teaching Others"],
          },
        ])
        setLoading(false)
      }, 1000)
    }

    fetchLevels()
  }, [])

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
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Your Learning Journey</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Progress through structured levels to master Lebanese Sign Language. Each level builds upon the previous
            one.
          </p>

          {/* Progress Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-purple-100 rounded-full">
                  <Trophy className="h-6 w-6 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-800">{userProgress.totalXP}</p>
                  <p className="text-sm text-gray-600">Total XP</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-orange-100 rounded-full">
                  <Target className="h-6 w-6 text-orange-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-800">{userProgress.streak}</p>
                  <p className="text-sm text-gray-600">Day Streak</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-100 rounded-full">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-800">{userProgress.completedLevels.length}</p>
                  <p className="text-sm text-gray-600">Levels Completed</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Levels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {levels.map((level, index) => {
            const progressPercentage = getProgressPercentage(level.completedCourses, level.totalCourses)
            const isCurrentLevel = level.id === userProgress.currentLevel

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative group ${level.isUnlocked ? "cursor-pointer" : "cursor-not-allowed"}`}
              >
                <div
                  className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 h-full ${
                    level.isUnlocked
                      ? "border-purple-100 hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
                      : "border-gray-200 opacity-60"
                  } ${isCurrentLevel ? "ring-2 ring-purple-400 ring-opacity-50" : ""}`}
                >
                  {/* Lock Overlay for Locked Levels */}
                  {!level.isUnlocked && (
                    <div className="absolute inset-0 bg-gray-50 bg-opacity-90 rounded-2xl flex items-center justify-center z-10">
                      <div className="text-center">
                        <Lock className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500 font-medium">Complete previous level to unlock</p>
                      </div>
                    </div>
                  )}

                  {/* Current Level Badge */}
                  {isCurrentLevel && (
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      CURRENT
                    </div>
                  )}

                  {/* Completed Badge */}
                  {level.isCompleted && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-full shadow-lg">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  )}

                  {/* Level Content */}
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{level.emoji}</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{level.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{level.description}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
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
                      {level.completedCourses} of {level.totalCourses} courses completed
                    </p>
                  </div>

                  {/* Level Stats */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Duration</span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{level.estimatedHours}h</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Difficulty</span>
                      </div>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(level.difficulty)}`}
                      >
                        {level.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">XP Reward</span>
                      </div>
                      <span className="text-sm font-medium text-gray-800">{level.xpReward} XP</span>
                    </div>
                  </div>

                  {/* Skills Preview */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">What you'll learn:</h4>
                    <div className="flex flex-wrap gap-1">
                      {level.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span key={skillIndex} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                      {level.skills.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{level.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  {level.isUnlocked ? (
                    <Link
                      to={`/student/levels/${level.id}`}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-4 rounded-xl font-medium hover:from-purple-700 hover:to-pink-600 transition-all duration-300 flex items-center justify-center space-x-2 group"
                    >
                      <span>
                        {level.isCompleted ? "Review Level" : progressPercentage > 0 ? "Continue" : "Start Level"}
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
        </div>

        {/* Motivational Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Keep Going! 🚀</h2>
          <p className="text-lg opacity-90 mb-6">
            Every sign you learn brings you closer to connecting with the deaf community.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm opacity-80">Signs to Learn</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm opacity-80">Students Learning</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">95%</div>
              <div className="text-sm opacity-80">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default LevelsStudent
