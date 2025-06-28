"use client"

 // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
    import { BookOpen, Play } from "lucide-react"

const CourseUnits = ({ units = [], userLevel = "Beginner", onUnitClick }) => {
  const defaultUnits = [
    {
      id: 1,
      title: "Introduction to LSL",
      subtitle: "Basic foundations",
      chapters: 15,
      completed: 2,
      locked: false,
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 2,
      title: "Basic Greetings",
      subtitle: "Essential daily signs",
      chapters: 12,
      completed: 0,
      locked: false,
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 3,
      title: "Family & Relationships",
      subtitle: "Personal connections",
      chapters: 18,
      completed: 0,
      locked: true,
      color: "from-blue-400 to-cyan-500",
    },
    {
      id: 4,
      title: "Daily Activities",
      subtitle: "Common actions",
      chapters: 20,
      completed: 0,
      locked: true,
      color: "from-purple-400 to-pink-500",
    },
  ]

  const courseUnits = units.length > 0 ? units : defaultUnits

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-4"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Learning Path - {userLevel} Level</h3>

      {courseUnits.map((unit, index) => (
        <motion.div
          key={unit.id}
          whileHover={{ scale: 1.02 }}
          onClick={() => !unit.locked && onUnitClick?.(unit)}
          className={`bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6 transition-all ${
            unit.locked ? "opacity-60" : "cursor-pointer hover:shadow-xl"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${unit.color} flex items-center justify-center shadow-lg`}
              >
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-800">{unit.title}</h4>
                <p className="text-gray-600">{unit.subtitle}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-500">{unit.chapters} chapters</span>
                  {unit.completed > 0 && (
                    <span className="text-sm text-green-600 font-medium">{unit.completed} completed</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {unit.locked ? (
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-gray-500 text-sm">🔒</span>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Play className="h-6 w-6 text-white ml-1" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {unit.completed > 0 && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${unit.color} transition-all duration-500`}
                  style={{ width: `${(unit.completed / unit.chapters) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}

export default CourseUnits
