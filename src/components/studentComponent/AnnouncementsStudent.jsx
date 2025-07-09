 // eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

import AnnouncementComponent from "../common/AnnouncementComponent"
import BottomNavigation from "../common/BottomNavigation"
import NavbarStudent from "./NavbarStudent"


const AnnouncementsStudent = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <NavbarStudent />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header with Decorative Elements */}
          <div className="relative mb-8">
            {/* Background Decorative Shapes */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-10 -z-10"></div>
            <div className="absolute top-10 right-20 w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full opacity-15 -z-10"></div>
            <div className="absolute -top-5 right-10 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 -z-10"></div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <AnnouncementComponent userRole="student" showSearch={true} showTabs={true} />
            </motion.div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default AnnouncementsStudent
