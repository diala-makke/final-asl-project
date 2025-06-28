"use client"

 // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
    
import { Target, BookOpen, Clock, Star, Trophy } from "lucide-react"

const UserStats = ({
  userLevel = "Beginner",
  unitsCompleted = 0,
  totalUnits = 4,
  studyTime = "2.5h",
  totalXP = 1250,
  achievements = [],
}) => {
  const defaultAchievements = [
    {
      id: 1,
      title: "First Lesson",
      description: "Completed your first LSL lesson",
      icon: Star,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      id: 2,
      title: "3 Day Streak",
      description: "Keep up the momentum!",
      icon: Trophy,
      color: "bg-purple-100 text-purple-600",
    },
  ]

  const userAchievements = achievements.length > 0 ? achievements : defaultAchievements

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
      >
        <h4 className="text-lg font-bold text-gray-800 mb-4">Your Progress</h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-500" />
              <span className="text-gray-600">Current Level</span>
            </div>
            <span className="font-semibold text-blue-600">{userLevel}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-green-500" />
              <span className="text-gray-600">Units Completed</span>
            </div>
            <span className="font-semibold text-green-600">
              {unitsCompleted}/{totalUnits}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-purple-500" />
              <span className="text-gray-600">Study Time</span>
            </div>
            <span className="font-semibold text-purple-600">{studyTime}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-orange-500" />
              <span className="text-gray-600">Total XP</span>
            </div>
            <span className="font-semibold text-orange-600">{totalXP}</span>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
      >
        <h4 className="text-lg font-bold text-gray-800 mb-4">Recent Achievements</h4>
        <div className="space-y-3">
          {userAchievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${achievement.color}`}>
                <achievement.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-gray-800">{achievement.title}</p>
                <p className="text-sm text-gray-500">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default UserStats
