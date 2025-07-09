 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"

const ClassesInstructor = () => {
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-8 text-center"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Classes Management</h1>
          <p className="text-gray-600">Manage your LSL classes and schedules</p>
          <p className="text-sm text-gray-500 mt-4">Coming soon...</p>
        </motion.div>
      </div>
    </div>
  )
}

export default ClassesInstructor
