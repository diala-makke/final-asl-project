"use client"

import { Link } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
import { Star, Lock, CheckCircle, ArrowRight, Clock, TrendingUp } from "lucide-react"

const LevelCard = ({ level, index, userProgress }) => {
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

  const progressPercentage = getProgressPercentage(level.completedCourses, level.totalCourses)
  const isCurrentLevel = level.id === userProgress?.currentLevel

  return (
    <motion.div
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
          <div className="text-6xl mb-4">{level.emoji || level.icon}</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">{level.title || level.name}</h3>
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
            {level.completedCourses || 0} of {level.totalCourses || 0} courses completed
          </p>
        </div>

        {/* Level Stats */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">Duration</span>
            </div>
            <span className="text-sm font-medium text-gray-800">{level.estimatedHours || level.duration || 0}h</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">Difficulty</span>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(level.difficulty)}`}>
              {level.difficulty}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">XP Reward</span>
            </div>
            <span className="text-sm font-medium text-gray-800">{level.xpReward || level.xp_reward || 0} XP</span>
          </div>
        </div>

        {/* Skills Preview */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">What you'll learn:</h4>
          <div className="flex flex-wrap gap-1">
            {(level.skills || []).slice(0, 3).map((skill, skillIndex) => (
              <span key={skillIndex} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full">
                {skill}
              </span>
            ))}
            {(level.skills || []).length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                +{(level.skills || []).length - 3} more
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
            <span>{level.isCompleted ? "Review Level" : progressPercentage > 0 ? "Continue" : "Start Level"}</span>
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
}

export default LevelCard
