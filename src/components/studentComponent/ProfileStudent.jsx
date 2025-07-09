
import { useContext } from "react"
  // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
import BottomNavigation from "../common/BottomNavigation"
import NavbarStudent from "./NavbarStudent"
import ProfileComponent from "../common/ProfileComponent"
import { AuthContext } from "../../context/AuthContext" // adjust path to your AuthContext

const ProfileStudent = () => {
  // ✅ Get user and loading state from context
  const { user, loading } = useContext(AuthContext)

  // ✅ Show loading until user data is ready
  if (loading) return <div className="text-center py-20">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <NavbarStudent />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-4"
      >
        {/* ✅ Pass the fetched user data to ProfileComponent */}
        <ProfileComponent userType="student" userData={user} />
      </motion.div>

      <BottomNavigation />
    </div>
  )
}

export default ProfileStudent
