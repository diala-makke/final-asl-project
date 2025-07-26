"use client"

import { useState, useContext } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Home,
  BookOpen,
  Users,
  MessageSquare,
  Bell,
  User,
  Menu,
  X,
  Hand,
  Plus,
  BarChart3,
  BarChart2,
  Settings,
  Award,
  Star,
  ChevronDown,
  ChevronRight
} from "lucide-react"
import { AuthContext } from "../../context/AuthContext"

const NavbarInstructor = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [expandedGroups, setExpandedGroups] = useState({
    courses: false,
    exams: false,
    students: false,
    announcements: false
  })
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)

  const toggleGroup = (group) => {
    setExpandedGroups(prev => ({
      ...prev,
      [group]: !prev[group]
    }))
  }

const navigationGroups = [
  {
    name: "Dashboard",
    path: "/instructor/dashboard",
    icon: Home,
    single: true
  },
  {
    name: "Courses",
    icon: BookOpen,
    items: [
      { name: "My Courses", path: "/instructor/courses" },
      { name: "Create Course", path: "/instructor/course-builder", icon: Plus }
    ]
  },
  {
    name: "Exams",
    icon: Award,
    items: [
      { name: "My Exams", path: "/instructor/exams" },
      { name: "All Exams", path: "/instructor/exams-instructor" },
      { name: "Exam Grades", path: "/instructor/exam-grades" }
    ]
  },
  {
    name: "Student Progress",  
    path: "/instructor/student-progress",  
    icon: BarChart2,  
    single: true
  },
  // {
  //   name: "Levels",
  //   path: "/instructor/levels",
  //   icon: BarChart3,
  //   single: true
  // },
  // {
  //   name: "Messages",
  //   path: "/instructor/chat",
  //   icon: MessageSquare,
  //   single: true
  // },
  {
    name: "Announcements",
    icon: Bell,
    items: [
      { name: "View Announcements", path: "/instructor/announcements" },
      { name: "Create Announcement", path: "/instructor/create-announcements", icon: Plus }
    ]
  },
  {
    name: "Ratings",
    path: "/instructor/ratings",
    icon: Star,
    single: true
  }
]

  const isActiveLink = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <motion.nav
      className="fixed w-full z-50 bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-200"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/instructor/dashboard" className="flex items-center space-x-2 shrink-0">
            <motion.div
              whileHover={{ rotate: 20 }}
              className="bg-gradient-to-r from-blue-600 to-indigo-500 p-2 rounded-full shadow-lg"
            >
              <Hand className="h-6 w-6 text-white" />
            </motion.div>
            <div>
              <span className="font-bold text-xl text-blue-700">LSL Connect</span>
              <span className="block text-xs text-gray-500">Instructor</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationGroups.map((group) => (
              <div key={group.name} className="relative group">
                {group.single ? (
                  <Link
                    to={group.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActiveLink(group.path)
                        ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg"
                        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <group.icon className="h-4 w-4" />
                    <span>{group.name}</span>
                  </Link>
                ) : (
                  <div className="relative">
                    <button
                      onClick={() => toggleGroup(group.name.toLowerCase())}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        group.items.some(item => isActiveLink(item.path))
                          ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg"
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      <group.icon className="h-4 w-4" />
                      <span>{group.name}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                        expandedGroups[group.name.toLowerCase()] ? "rotate-180" : ""
                      }`} />
                    </button>

                    {/* Dropdown Menu */}
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: expandedGroups[group.name.toLowerCase()] ? 1 : 0,
                        height: expandedGroups[group.name.toLowerCase()] ? "auto" : 0
                      }}
                      transition={{ duration: 0.2 }}
                      className={`absolute left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50 ${
                        expandedGroups[group.name.toLowerCase()] ? "block" : "hidden"
                      }`}
                    >
                      {group.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className={`flex items-center space-x-2 px-4 py-2 text-sm ${
                            isActiveLink(item.path)
                              ? "bg-blue-50 text-blue-600 font-medium"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                          onClick={() => setExpandedGroups(prev => ({...prev, [group.name.toLowerCase()]: false}))}
                        >
                          {item.icon && <item.icon className="h-4 w-4" />}
                          <span>{item.name}</span>
                        </Link>
                      ))}
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Profile */}
          <div className="hidden md:flex items-center space-x-4 shrink-0">
            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 p-2 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {(user?.image || user?.profile_image) ? (
                  <img
                    src={
                      user.image?.startsWith("http")
                        ? user.image
                        : `${import.meta.env.VITE_BACKEND_URL}/storage/${user.image || user.profile_image}`
                    }
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover border-2 border-blue-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {user?.first_name?.[0] ?? ""}
                      {user?.last_name?.[0] ?? ""}
                    </span>
                  </div>
                )}

                <div className="text-left">
                  <p className="text-sm font-medium text-gray-700">
                    {user?.name || `${user?.first_name ?? ""} ${user?.last_name ?? ""}`}
                  </p>
                  <p className="text-xs text-gray-500">Instructor</p>
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50"
                >
                  <Link
                    to="/instructor/profile"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <User className="h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                  {/* <Link
                    to="/instructor/settings"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link> */}
                  <hr className="my-2" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <span>Sign Out</span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-lg text-gray-700 hover:bg-gray-50">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-4 py-2 space-y-1">
            {navigationGroups.map((group) => (
              <div key={group.name}>
                {group.single ? (
                  <Link
                    to={group.path}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                      isActiveLink(group.path)
                        ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                        : "text-gray-700 hover:bg-blue-50"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center space-x-3">
                      <group.icon className="h-5 w-5" />
                      <span>{group.name}</span>
                    </div>
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => toggleGroup(group.name.toLowerCase())}
                      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium ${
                        group.items.some(item => isActiveLink(item.path))
                          ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                          : "text-gray-700 hover:bg-blue-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <group.icon className="h-5 w-5" />
                        <span>{group.name}</span>
                      </div>
                      <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${
                        expandedGroups[group.name.toLowerCase()] ? "rotate-180" : ""
                      }`} />
                    </button>

                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: expandedGroups[group.name.toLowerCase()] ? 1 : 0,
                        height: expandedGroups[group.name.toLowerCase()] ? "auto" : 0
                      }}
                      transition={{ duration: 0.2 }}
                      className={`overflow-hidden ${
                        expandedGroups[group.name.toLowerCase()] ? "block" : "hidden"
                      }`}
                    >
                      <div className="ml-8 space-y-1 mt-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center space-x-3 px-4 py-2 rounded-xl text-sm ${
                              isActiveLink(item.path)
                                ? "bg-blue-50 text-blue-600 font-medium"
                                : "text-gray-600 hover:bg-gray-50"
                            }`}
                            onClick={() => setIsOpen(false)}
                          >
                            {item.icon && <item.icon className="h-4 w-4" />}
                            <span>{item.name}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </div>
            ))}

            <div className="border-t border-gray-200 pt-2 mt-2">
              <Link
                to="/instructor/profile"
                className="flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                <User className="h-5 w-5" />
                <span>Profile</span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Click outside to close profile menu */}
      {showProfileMenu && <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />}
    </motion.nav>
  )
}

export default NavbarInstructor