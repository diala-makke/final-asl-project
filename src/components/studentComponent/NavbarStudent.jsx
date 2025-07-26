"use client"

import { useState, useEffect, useContext } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import {
  Menu,
  X,
  Hand,
  Bell,
  Search,
  User,
  LogOut,
  Settings,
  BookOpen,
  Trophy,
  ChevronDown,
  Layers,
  MessageCircle
} from "lucide-react"
import { AnimatePresence } from "framer-motion"
import { motion } from "framer-motion"
import { AuthContext } from "../../context/AuthContext"
import { levelAPI } from "../../api" // Make sure to import your api client

const NavbarStudent = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showMobileSearch, setShowMobileSearch] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)
  const [level, setLevel] = useState(null) 
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";


  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: "Lesson completed!",
      message: "Great job on completing 'Basic Greetings'",
      time: "5 minutes ago",
      type: "success",
      read: false,
    },
    {
      id: 2,
      title: "Streak reminder",
      message: "Don't forget to practice today to keep your streak!",
      time: "2 hours ago",
      type: "reminder",
      read: false,
    },
    {
      id: 3,
      title: "New lesson available",
      message: "Chapter 3: Family Signs is now unlocked",
      time: "1 day ago",
      type: "info",
      read: true,
    },
  ]

  const unreadCount = notifications.filter((n) => !n.read).length

 useEffect(() => {
  const levelId =  user?.level_id 
  if (levelId) {
    levelAPI.getById(levelId)
      .then(setLevel)
      .catch((err) => console.error("Failed to fetch level data", err))
  }
}, [user])

console.log("User:", user)
console.log("Image path:", user?.profile_image);
console.log("Full URL:", `${import.meta.env.VITE_BACKEND_URL}/storage/${user?.profile_image}`);



  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".profile-menu")) {
        setShowProfileMenu(false)
      }
      if (!event.target.closest(".notifications-menu")) {
        setShowNotifications(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
    setShowMobileSearch(false)
  }, [location.pathname])

  const isActiveLink = (path) => {
    return location.pathname === path || location.pathname.startsWith(path)
  }

  const getLinkClasses = (path) => {
    if (isActiveLink(path)) {
      return "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg"
    } else {
      return "text-gray-700 hover:bg-purple-100"
    }
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Diamond/Gem SVG Component for XP display
  const DiamondIcon = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <defs>
        <linearGradient id="navDiamondGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>
      </defs>
      <path
        d="M50 5 L80 25 L80 45 L50 85 L20 45 L20 25 Z"
        fill="url(#navDiamondGradient)"
        stroke="#7c3aed"
        strokeWidth="2"
      />
      <path d="M50 5 L65 25 L50 35 L35 25 Z" fill="#ffffff" opacity="0.6" />
    </svg>
  )

  const navigationItems = [
    // { name: "Dashboard", path: "/student/dashboard", icon: BookOpen },
    { name: "Levels", path: "/student/levels", icon: Layers },
    // { name: "Practice", path: "/student/practice", icon: BookOpen },
    { name: "Announcements", path: "/student/announcements", icon: Bell },
    // { name: "Dictionary", path: "/student/dictionary", icon: Search },
    // { icon: MessageCircle, name: "Chat", path: "/student/chat" },
    // { name: "Exam Level", path: "/student/exam/:levelId", icon: Search },
 { name: "Certificate",
  path: user ? `/student/certificate/${user.id}` : "#",
  icon: Search}
  ]

  return (
    <>
      <motion.nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-lg shadow-lg" : "bg-white/90 backdrop-blur-lg"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo - Responsive sizing */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/student/dashboard" className="flex items-center">
                <motion.div
                  whileHover={{ rotate: 20 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 p-1.5 sm:p-2 rounded-full mr-2 sm:mr-3 shadow-lg"
                >
                  <Hand className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                </motion.div>
                <div className="hidden xs:block">
                  <span className="font-bold text-lg sm:text-xl text-purple-700">LSL Connect</span>
                  <div className="text-xs text-gray-500 hidden sm:block">Student Portal</div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Hidden on mobile/tablet */}
            <div className="hidden lg:block">
              <div className="flex items-baseline space-x-2 xl:space-x-4">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${getLinkClasses(item.path)}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Side - Responsive layout */}
            <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4">
              {/* Search - Desktop only, mobile has separate search */}
              {/* <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowMobileSearch(true)}
                className="p-1.5 sm:p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors lg:hidden"
              >
                <Search className="h-4 w-4 sm:h-5 sm:w-5" />
              </motion.button> */}

              {/* <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:flex p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
              >
                <Search className="h-5 w-5" />
              </motion.button> */}

              {/* Notifications - Responsive sizing */}
              {/* <div className="relative notifications-menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-1.5 sm:p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
                >
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </motion.button> */}

                {/* Notifications Dropdown - Responsive positioning */}
                {/* <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50"
                    >
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-800">Notifications</h3>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`px-4 py-3 hover:bg-gray-50 transition-colors ${
                              !notification.read ? "bg-purple-50" : ""
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              <div
                                className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                                  notification.type === "success"
                                    ? "bg-green-500"
                                    : notification.type === "reminder"
                                      ? "bg-yellow-500"
                                      : "bg-blue-500"
                                }`}
                              />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-800 text-sm truncate">{notification.title}</p>
                                <p className="text-gray-600 text-xs line-clamp-2">{notification.message}</p>
                                <p className="text-gray-400 text-xs mt-1">{notification.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 py-2 border-t border-gray-100">
                        <button className="text-purple-600 text-sm font-medium hover:text-purple-800">
                          View all notifications
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div> */}

              {/* Profile Menu - Responsive sizing */}
              <div className="relative profile-menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 rounded-full p-1 sm:p-2 transition-all"
                >

               {user?.profile_image ? (
                        <img
                          src={`${BACKEND_URL}/storage/${user.profile_image}`}
                          alt={user?.name || "User"}
                          className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-semibold">
                          {user?.name
                            ? user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .substring(0, 2)
                                .toUpperCase()
                            : "U"}
                        </div>
                      )}


                  <span className="hidden sm:inline-block font-medium text-gray-700 text-sm max-w-[150px] truncate">
                    {user?.name || "User"}
                  </span>

                  <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-600 hidden sm:block" />
                </motion.button>

                {/* Profile Dropdown - Responsive positioning */}
                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50"
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-medium text-gray-800 truncate">{user?.name || "User"}</p>
                        <p className="text-sm text-gray-600 truncate">{user?.email || "—"}</p>
                        <div className="flex items-center space-x-2 mt-2">
                            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                              Level: {level?.name || user?.level_id || "—"}
                            </span>
                          {/* <span className="text-xs text-gray-500">{user?.xp || 0} XP</span> */}
                        </div>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/student/profile"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <User className="h-4 w-4 mr-3" />
                          My Profile
                        </Link>
                        {/* <Link
                          to="/student/settings"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <Settings className="h-4 w-4 mr-3" />
                          Settings
                        </Link> */}
                        {/* <Link
                          to="/student/achievements"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <Trophy className="h-4 w-4 mr-3" />
                          Achievements
                        </Link> */}
                      </div>

                      <div className="border-t border-gray-100 py-1">
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4 mr-3" />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="inline-flex items-center justify-center p-1.5 sm:p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-purple-50 focus:outline-none transition-colors"
                >
                  {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-lg shadow-lg border-t border-gray-200"
            >
              <div className="px-3 sm:px-4 pt-2 pb-3 space-y-1">
                {/* User Info - Mobile */}
                <div className="flex items-center space-x-3 px-3 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg mb-3">
                 <img
                  src={
                    user?.profile_image
                      ? `${import.meta.env.VITE_BACKEND_URL}/storage/${user.profile_image}`
                      : "/placeholder.svg"
                  }
                  alt={user?.name || "User"}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm"
                />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">{user?.name || "User"}</p>
                    <p className="text-sm text-gray-600">
                      {level?.name || user?.level || "—"} • {user?.xp || 0} XP • {user?.streak || 0} day streak
                    </p>
                  </div>
                  <div className="flex flex-col items-center space-y-1">
                    <div className="flex items-center bg-orange-100 px-2 py-1 rounded-full">
                      <Trophy className="h-3 w-3 text-orange-600 mr-1" />
                      <span className="font-semibold text-orange-700 text-xs">{user?.xp || 0}</span>
                    </div>
                    <div className="flex items-center bg-purple-100 px-2 py-1 rounded-full">
                      <DiamondIcon className="h-3 w-3 mr-1" />
                      <span className="font-semibold text-purple-700 text-xs">{user?.streak || 0}</span>
                    </div>
                  </div>
                </div>

                {/* Navigation Links - Mobile */}
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center px-3 py-3 rounded-md text-base font-medium transition-colors ${
                      isActiveLink(item.path)
                        ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                        : "text-gray-700 hover:bg-purple-100"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                ))}

                {/* Quick Actions - Mobile */}
                <div className="border-t border-gray-200 pt-3 mt-3 space-y-1">
                  <Link
                    to="/student/profile"
                    className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-100 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <User className="h-5 w-5 mr-3" />
                    My Profile
                  </Link>
                  <Link
                    to="/student/settings"
                    className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-100 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <Settings className="h-5 w-5 mr-3" />
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-5 w-5 mr-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {showMobileSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setShowMobileSearch(false)}
          >
            <motion.div
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              exit={{ y: -100 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-4 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search lessons, signs, or content..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    autoFocus
                  />
                </div>
                <button onClick={() => setShowMobileSearch(false)} className="p-2 text-gray-600 hover:text-gray-800">
                  <X className="h-6 w-6" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default NavbarStudent