"use client"
 // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"

const WeeklyGoal = ({ completed = 3, goal = 5 }) => {
  const percentage = (completed / goal) * 100
  const circumference = 2 * Math.PI * 40

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
    >
      <h4 className="text-lg font-bold text-gray-800 mb-4">Weekly Goal</h4>
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-4">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - percentage / 100)}
              className="text-gradient-to-r from-purple-600 to-pink-500"
              style={{
                stroke: "url(#weeklyGoalGradient)",
              }}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - percentage / 100) }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <defs>
              <linearGradient id="weeklyGoalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold text-gray-800">
              {completed}/{goal}
            </span>
          </div>
        </div>
        <p className="text-gray-600">lessons this week</p>
        <div className="mt-2">
          <div className="text-sm text-purple-600 font-medium">{Math.round(percentage)}% complete</div>
        </div>
      </div>
    </motion.div>
  )
}

export default WeeklyGoal
