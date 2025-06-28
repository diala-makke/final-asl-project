// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"
import { useState } from "react"

const StreakTracker = ({ currentStreak = 3, weekDays = [], onContinueLearning }) => {
  const [page, setPage] = useState(0)
  const itemsPerPage = 4

  const defaultWeekDays = [
    { day: "Su", date: 15, completed: false },
    { day: "Mo", date: 16, completed: true },
    { day: "Tu", date: 17, completed: true },
    { day: "We", date: 18, completed: true },
    { day: "Th", date: 19, completed: false },
    { day: "Fr", date: 20, completed: false },
    { day: "Sa", date: 21, completed: false },
  ]

  const days = weekDays.length > 0 ? weekDays : defaultWeekDays
  const totalPages = Math.ceil(days.length / itemsPerPage)
  const startIndex = page * itemsPerPage
  const visibleDays = days.slice(startIndex, startIndex + itemsPerPage)

  const DiamondIcon = ({ className, showNumber = false, number = 0 }) => (
    <div className="relative">
      <svg viewBox="0 0 100 100" className={className}>
        <defs>
          <linearGradient id="diamondGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="30%" stopColor="#c084fc" />
            <stop offset="60%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#f0abfc" />
          </linearGradient>
        </defs>
        <path
          d="M50 5 L80 25 L80 45 L50 85 L20 45 L20 25 Z"
          fill="url(#diamondGradient)"
          stroke="#7c3aed"
          strokeWidth="2"
        />
        <circle cx="30" cy="20" r="2" fill="#ffffff" opacity="0.8" />
        <circle cx="70" cy="30" r="1.5" fill="#ffffff" opacity="0.6" />
        <circle cx="45" cy="15" r="1" fill="#ffffff" opacity="0.9" />
      </svg>

      {showNumber && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-xl drop-shadow-lg">{number}</span>
        </div>
      )}
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-6 text-center"
    >
      <div className="mb-6">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut",
          }}
          className="inline-flex items-center justify-center w-20 h-20 mb-4 mx-auto"
        >
          <DiamondIcon className="w-full h-full" showNumber={true} number={currentStreak} />
        </motion.div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{currentStreak} day streak!</h2>
        <p className="text-gray-600 text-sm">
          Solve a lesson every day to build your streak. Skip a day and it will reset.
        </p>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-2 mb-4">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="text-purple-500 hover:text-purple-700 font-semibold disabled:opacity-30"
        >
          ⬅ Prev
        </button>
        <span className="text-sm text-gray-600">
          {startIndex + 1}–{Math.min(startIndex + itemsPerPage, days.length)} of {days.length}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={page >= totalPages - 1}
          className="text-purple-500 hover:text-purple-700 font-semibold disabled:opacity-30"
        >
          Next ➡
        </button>
      </div>

      {/* Weekday Tracker */}
      <div className="flex justify-center flex-wrap gap-2">
        {visibleDays.map((day, index) => (
          <div key={index} className="text-center">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center mb-1 transition-all ${
                day.completed
                  ? "bg-gradient-to-br from-purple-500 to-pink-500 shadow-md"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {day.completed ? (
                <DiamondIcon className="w-5 h-5" />
              ) : (
                <span className="text-gray-500 font-medium text-sm">{day.date}</span>
              )}
            </div>
            <span
              className={`text-xs ${
                day.completed ? "text-purple-600 font-semibold" : "text-gray-500"
              }`}
            >
              {day.day}
            </span>
          </div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinueLearning}
        className="mt-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-lg font-medium shadow hover:shadow-md transition-all text-sm"
      >
        Next Lesson
      </motion.button>
    </motion.div>
  )
}

export default StreakTracker
