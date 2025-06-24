
import { Hand, Play } from "lucide-react"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const SignCard = ({ word, description, index = 0 }) => {
  const colors = ["from-purple-600 to-pink-500", "from-pink-500 to-orange-400", "from-yellow-400 to-orange-500"]

  const bgColors = ["bg-purple-50", "bg-pink-50", "bg-yellow-50"]

  const colorIndex = index % colors.length

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all border border-gray-100 group"
      whileHover={{ y: -5 }}
    >
      <div className="p-6">
        <div
          className={`flex items-center justify-center h-48 ${bgColors[colorIndex]} rounded-xl mb-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-300`}
        >
          <div className="absolute inset-0 bg-[url('/placeholder.svg?height=200&width=200')] bg-center bg-no-repeat opacity-10"></div>
          <motion.div
            animate={{ rotate: [0, 10, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2, ease: "easeInOut" }}
          >
            <Hand
              className={`h-20 w-20 bg-gradient-to-r ${colors[colorIndex]} p-4 rounded-full text-white shadow-lg`}
            />
          </motion.div>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{word}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <button
          className={`text-transparent bg-clip-text bg-gradient-to-r ${colors[colorIndex]} font-medium hover:opacity-80 transition-colors flex items-center`}
        >
          Watch Video
          <div className={`ml-2 bg-gradient-to-r ${colors[colorIndex]} rounded-full p-1`}>
            <Play className="h-3 w-3 text-white" />
          </div>
        </button>
      </div>
    </motion.div>
  )
}

export default SignCard
