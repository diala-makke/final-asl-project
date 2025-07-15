"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Star,
  Lock,
  CheckCircle,
  ArrowRight,
  Trophy,
  Target,
  Clock,
  TrendingUp,
} from "lucide-react"
import { levelAPI, courseAPI, videoAPI } from "../../api"

const LevelsStudent = () => {
  const [userProgress, setUserProgress] = useState({
    currentLevel: 1,
    completedLevels: [1], // Assume Level 1 is completed or in progress
    totalXP: 1250,
    streak: 7,
  })

  const [levels, setLevels] = useState([])
  const [loading, setLoading] = useState(true)
  const [levelProgress, setLevelProgress] = useState({})

  useEffect(() => {
    const fetchLevels = async () => {
      try {
        const res = await levelAPI.getAll()
        setLevels(res.data)
        
        // Fetch progress for each level
        const progressData = {}
        for (const level of res.data) {
          const progressRes = await videoAPI.getLevelProgress(level.id)
          progressData[level.id] = progressRes.data
        }
        setLevelProgress(progressData)
      } catch (error) {
        console.error("Failed to fetch levels:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchLevels()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-80 w-full max-w-md bg-gray-200 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Learning Journey</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Progress through structured levels to master Lebanese Sign Language.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {levels.map((level, index) => {
            // Level 1 is always unlocked and free
            const isLevelOne = level.id === 1
            // Other levels are unlocked only if previous level is completed
            const isUnlocked = isLevelOne || 
              (userProgress.completedLevels.includes(level.id - 1))
            // Level 1 is free, others are paid
            const isPaid = !isLevelOne
            
            const progress = levelProgress[level.id] || {
              total_courses: 0,
              completed_courses: 0,
              is_complete: false
            }
            const progressPercentage = progress.total_courses > 0 
              ? Math.round((progress.completed_courses / progress.total_courses) * 100)
              : 0

            // Only show completed badge if level has courses and all are completed
            const showCompletedBadge = progress.total_courses > 0 && progress.is_complete

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative w-full max-w-md"
              >
                <div
                  className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 h-full ${
                    isUnlocked
                      ? "border-purple-100 hover:border-purple-300 hover:shadow-xl"
                      : "border-gray-200 opacity-60"
                  }`}
                >
                  {/* Lock Overlay */}
                  {!isUnlocked && (
                    <div className="absolute inset-0 bg-gray-50 bg-opacity-90 rounded-2xl flex items-center justify-center z-10">
                      <div className="text-center">
                        <Lock className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500 font-medium">
                          {isLevelOne ? "Available" : "Complete the previous level to unlock"}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Completed Badge - Only show if level has courses and all are completed */}
                  {showCompletedBadge && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-full shadow-lg">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{level.emoji || "📘"}</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{level.name}</h3>
                    <p className="text-gray-600 text-sm">
                      {isPaid ? `Paid • $${level.price || "9.99"}` : "Free"}
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Progress</span>
                      <span className="text-sm font-bold text-purple-600">
                        {progress.total_courses > 0 
                          ? `${progress.completed_courses}/${progress.total_courses} courses`
                          : "No courses yet"}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-500 h-2 rounded-full"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Button */}
                  {isUnlocked ? (
                    isPaid ? (
                      <Link
                        to={`/student/payment?level=${level.id}`}
                        className="w-full bg-yellow-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-yellow-600 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>Buy Now</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <Link
                        to={`/student/levels/${level.id}`}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-4 rounded-xl font-medium hover:from-purple-700 hover:to-pink-600 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>
                          {progress.total_courses === 0 
                            ? "Explore Level" 
                            : progress.is_complete 
                              ? "Review Level" 
                              : "Continue Learning"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )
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
      </div>
    </div>
  )
}

export default LevelsStudent