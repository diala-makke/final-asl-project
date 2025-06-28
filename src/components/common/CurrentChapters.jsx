"use client"

 // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
    import { Play } from "lucide-react"

const CurrentChapters = ({ chapters = [], onChapterClick }) => {
  const defaultChapters = [
    {
      id: 1,
      title: "Hello and Welcome",
      subtitle: "Basic greeting signs",
      lessons: 5,
      completed: 3,
      current: false,
    },
    {
      id: 2,
      title: "Introducing Yourself",
      subtitle: "Personal information signs",
      lessons: 6,
      completed: 0,
      current: true,
    },
    {
      id: 3,
      title: "Basic Courtesy",
      subtitle: "Please, thank you, sorry",
      lessons: 4,
      completed: 0,
      current: false,
    },
  ]

  const currentChapters = chapters.length > 0 ? chapters : defaultChapters

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Continue Learning</h3>

      <div className="space-y-4">
        {currentChapters.map((chapter) => (
          <motion.div
            key={chapter.id}
            whileHover={{ scale: 1.01 }}
            onClick={() => onChapterClick?.(chapter)}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
              chapter.current
                ? "border-purple-500 bg-purple-50 shadow-md"
                : "border-gray-200 hover:border-purple-300 hover:shadow-sm"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                    CHAPTER {chapter.id}
                  </span>
                  {chapter.current && (
                    <span className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      CONTINUE
                    </span>
                  )}
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <Play className="h-5 w-5 text-white ml-1" />
              </motion.button>
            </div>

            <h4 className="text-lg font-bold text-gray-800 mt-2">{chapter.title}</h4>
            <p className="text-gray-600 text-sm">{chapter.subtitle}</p>
            <p className="text-sm text-gray-500 mt-1">
              {chapter.completed} of {chapter.lessons} lessons completed
            </p>

            {/* Progress Bar */}
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-500"
                  style={{ width: `${(chapter.completed / chapter.lessons) * 100}%` }}
                ></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default CurrentChapters
