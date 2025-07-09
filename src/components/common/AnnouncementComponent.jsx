
import { useState } from "react"

  // eslint-disable-next-line no-unused-vars
    import { AnimatePresence, motion } from "framer-motion"

import {
  Search,
  ChevronDown,
  ChevronUp,
  Pin,
  Calendar,
  User,
  Tag,
  Clock,
  AlertCircle,
  Info,
  CheckCircle,
  Megaphone,
} from "lucide-react"

const AnnouncementComponent = ({ userRole = "student" }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [expandedCards, setExpandedCards] = useState(new Set())
  const [readAnnouncements, setReadAnnouncements] = useState(new Set())

  // Mock announcements data - would come from API
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "Welcome to the New Learning Platform!",
      content:
        "We're excited to introduce our enhanced Lebanese Sign Language learning platform with new interactive features, improved video quality, and personalized learning paths. Explore the new dashboard and discover how we've made learning LSL more engaging than ever before.",
      author: "Dr. Sarah Ahmad",
      date: "2024-01-15",
      time: "09:00",
      category: "news",
      priority: "high",
      isPinned: true,
      tags: ["platform", "update", "features"],
      type: "announcement",
    },
    {
      id: 2,
      title: "New Course: Advanced Conversation Skills",
      content:
        "Master advanced Lebanese Sign Language conversation techniques with our new comprehensive course. Learn complex grammar structures, cultural nuances, and professional communication skills.",
      author: "Prof. Ahmad Khalil",
      date: "2024-01-12",
      time: "14:30",
      category: "news",
      priority: "medium",
      isPinned: false,
      tags: ["course", "advanced", "conversation"],
      type: "course",
    },
    {
      id: 3,
      title: "Weekly Practice Session - Join Us!",
      content:
        "Join our weekly group practice session every Thursday at 7 PM. Practice with fellow learners, get feedback from instructors, and improve your signing skills in a supportive environment.",
      author: "Community Team",
      date: "2024-01-10",
      time: "19:00",
      category: "activities",
      priority: "medium",
      isPinned: true,
      tags: ["practice", "community", "weekly"],
      type: "event",
    },
    {
      id: 4,
      title: "System Maintenance Scheduled",
      content:
        "Our platform will undergo scheduled maintenance on January 20th from 2:00 AM to 4:00 AM. During this time, some features may be temporarily unavailable. We apologize for any inconvenience.",
      author: "Technical Team",
      date: "2024-01-08",
      time: "10:15",
      category: "news",
      priority: "low",
      isPinned: false,
      tags: ["maintenance", "system", "schedule"],
      type: "maintenance",
    },
    {
      id: 5,
      title: "Student Showcase: Amazing Progress Stories",
      content:
        "Celebrate the incredible achievements of our LSL learners! Read inspiring stories from students who have mastered Lebanese Sign Language and are now making a difference in their communities.",
      author: "Student Success Team",
      date: "2024-01-05",
      time: "16:45",
      category: "activities",
      priority: "medium",
      isPinned: false,
      tags: ["students", "success", "community"],
      type: "showcase",
    },
  ])

  const tabs = [
    { id: "all", label: "All", count: announcements.length },
    { id: "news", label: "News", count: announcements.filter((a) => a.category === "news").length },
    { id: "activities", label: "Activities", count: announcements.filter((a) => a.category === "activities").length },
  ]

  // Filter announcements based on search and active tab
  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesTab = activeTab === "all" || announcement.category === activeTab

    return matchesSearch && matchesTab
  })

  // Sort announcements (pinned first, then by date)
  const sortedAnnouncements = filteredAnnouncements.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    return new Date(b.date) - new Date(a.date)
  })

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedCards)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
      // Mark as read when expanded
      setReadAnnouncements((prev) => new Set([...prev, id]))
    }
    setExpandedCards(newExpanded)
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="h-4 w-4" />
      case "medium":
        return <Info className="h-4 w-4" />
      case "low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100">
      {/* Header with decorative elements */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 text-white">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-400/20 rounded-full"></div>
          <div className="absolute top-20 left-1/4 w-32 h-32 bg-purple-300/20 rounded-full"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <Megaphone className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Announcements</h1>
                <p className="text-purple-100 text-lg">Stay updated with the latest news and activities</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-300" />
              <input
                type="text"
                placeholder="Search announcements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 mb-8 overflow-hidden">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg"
                    : "text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                }`}
              >
                <span className="text-lg">{tab.label}</span>
                <span
                  className={`ml-2 px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-6">
          <AnimatePresence>
            {sortedAnnouncements.map((announcement) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={`bg-white rounded-2xl shadow-lg border transition-all duration-200 hover:shadow-xl ${
                  !readAnnouncements.has(announcement.id) ? "border-purple-200 bg-purple-50/30" : "border-gray-200"
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        {announcement.isPinned && (
                          <div className="flex items-center space-x-1 bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                            <Pin className="h-3 w-3" />
                            <span>Pinned</span>
                          </div>
                        )}
                        <div
                          className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(announcement.priority)}`}
                        >
                          {getPriorityIcon(announcement.priority)}
                          <span className="capitalize">{announcement.priority}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{announcement.title}</h3>

                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{announcement.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(announcement.date)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{announcement.time}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleExpanded(announcement.id)}
                      className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      {expandedCards.has(announcement.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-600" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-600" />
                      )}
                    </button>
                  </div>

                  {/* Preview content */}
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {expandedCards.has(announcement.id)
                      ? announcement.content
                      : `${announcement.content.substring(0, 150)}${announcement.content.length > 150 ? "..." : ""}`}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {announcement.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center space-x-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        <Tag className="h-3 w-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Expand/Collapse button */}
                  {announcement.content.length > 150 && (
                    <button
                      onClick={() => toggleExpanded(announcement.id)}
                      className="text-purple-600 hover:text-purple-800 font-medium text-sm transition-colors"
                    >
                      {expandedCards.has(announcement.id) ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {sortedAnnouncements.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
                <Megaphone className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No announcements found</h3>
                <p className="text-gray-600">
                  {searchTerm ? "Try adjusting your search terms." : "Check back later for new announcements."}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnnouncementComponent
