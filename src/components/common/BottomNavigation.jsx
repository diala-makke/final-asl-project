"use client"

import { Home, Book, BookOpen, User, Bell, MessageCircle } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"

const BottomNavigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { icon: Home, label: "Home", path: "/student/dashboard" },
    { icon: Book, label: "Practice", path: "/student/practice" },
    { icon: Bell, label: "News", path: "/student/announcements" },
    { icon: BookOpen, label: "Dictionary", path: "/student/dictionary" },
    { icon: MessageCircle, label: "Chat", path: "/student/chat" },

    { icon: User, label: "Profile", path: "/student/profile" },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-white/50 z-50">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex justify-around">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-200 ${
                isActive(item.path)
                  ? "text-purple-600 bg-purple-50 scale-105"
                  : "text-gray-500 hover:text-purple-600 hover:bg-purple-50"
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BottomNavigation
