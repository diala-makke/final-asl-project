
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import ProfileComponent from "../../components/common/ProfileComponent"

const ProfileInstructor = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-4"
      >
        <ProfileComponent userType="instructor" />
      </motion.div>
    </div>
  )
}

export default ProfileInstructor
