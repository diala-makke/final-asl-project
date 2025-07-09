import { useState, useEffect } from "react"
import { Bell, Pin, Calendar, Filter, ChevronDown, ChevronUp } from "lucide-react"

const AnnouncementsSection = ({ courseId }) => {
  const [filterCategory, setFilterCategory] = useState("all")
  const [expandedAnnouncements, setExpandedAnnouncements] = useState(new Set())
  const [readAnnouncements, setReadAnnouncements] = useState(new Set())

  // Sample announcements data - replace with API call
  const announcements = [
    {
      id: 1,
      title: "New Practice Videos Added!",
      content:
        "I've just added 5 new practice videos to help you master the alphabet. These include slow-motion demonstrations and common mistakes to avoid. Check them out in the 'Alphabet and Numbers' section!",
      author: "Dr. Ahmad Khalil",
      timestamp: "2024-01-15T10:30:00Z",
      category: "content",
      isPinned: true,
      priority: "high",
    },
    {
      id: 2,
      title: "Live Q&A Session This Friday",
      content:
        "Join me this Friday at 7 PM Beirut time for a live Q&A session. We'll cover common questions about hand positions, regional variations, and practice techniques. Link will be shared 30 minutes before the session.",
      author: "Dr. Ahmad Khalil",
      timestamp: "2024-01-14T14:20:00Z",
      category: "event",
      isPinned: true,
      priority: "high",
    },
    {
      id: 3,
      title: "Course Update: Mobile App Coming Soon",
      content:
        "Great news! We're working on a mobile app version of this course that will include offline video downloads and practice mode. Expected release: March 2024.",
      author: "Course Team",
      timestamp: "2024-01-12T09:15:00Z",
      category: "update",
      isPinned: false,
      priority: "medium",
    },
    {
      id: 4,
      title: "Student Spotlight: Amazing Progress!",
      content:
        "Congratulations to all students who completed the first two modules! Your dedication is inspiring. Remember, practice makes perfect - even 10 minutes a day makes a huge difference.",
      author: "Dr. Ahmad Khalil",
      timestamp: "2024-01-10T16:45:00Z",
      category: "general",
      isPinned: false,
      priority: "low",
    },
    {
      id: 5,
      title: "Technical Issue Resolved",
      content:
        "The video playback issue that some students experienced yesterday has been resolved. If you're still having problems, please clear your browser cache or try a different browser.",
      author: "Technical Support",
      timestamp: "2024-01-08T11:30:00Z",
      category: "technical",
      isPinned: false,
      priority: "medium",
    },
  ]

  // Load read announcements from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`read-announcements-${courseId}`)
    if (saved) {
      setReadAnnouncements(new Set(JSON.parse(saved)))
    }
  }, [courseId])

  // Save read announcements to localStorage
  const saveReadAnnouncements = (newRead) => {
    localStorage.setItem(`read-announcements-${courseId}`, JSON.stringify([...newRead]))
  }

  const markAsRead = (announcementId) => {
    const newRead = new Set(readAnnouncements)
    newRead.add(announcementId)
    setReadAnnouncements(newRead)
    saveReadAnnouncements(newRead)
  }

  const toggleExpanded = (announcementId) => {
    const newExpanded = new Set(expandedAnnouncements)
    if (newExpanded.has(announcementId)) {
      newExpanded.delete(announcementId)
    } else {
      newExpanded.add(announcementId)
      markAsRead(announcementId)
    }
    setExpandedAnnouncements(newExpanded)
  }

  const filteredAnnouncements = announcements.filter((announcement) => {
    return filterCategory === "all" || announcement.category === filterCategory
  })

  const sortedAnnouncements = [...filteredAnnouncements].sort((a, b) => {
    // Pinned announcements first
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1

    // Then by timestamp (newest first)
    return new Date(b.timestamp) - new Date(a.timestamp)
  })

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString()
  }

  const getCategoryColor = (category) => {
    const colors = {
      content: "bg-blue-100 text-blue-800",
      event: "bg-green-100 text-green-800",
      update: "bg-purple-100 text-purple-800",
      general: "bg-gray-100 text-gray-800",
      technical: "bg-red-100 text-red-800",
    }
    return colors[category] || colors.general
  }

  const getPriorityIcon = (priority) => {
    if (priority === "high") {
      return <div className="w-2 h-2 bg-red-500 rounded-full"></div>
    }
    if (priority === "medium") {
      return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
    }
    return <div className="w-2 h-2 bg-green-500 rounded-full"></div>
  }

  const unreadCount = announcements.filter((a) => !readAnnouncements.has(a.id)).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-semibold text-gray-900">Announcements</h3>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">{unreadCount} new</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            <option value="content">Content Updates</option>
            <option value="event">Events</option>
            <option value="update">Course Updates</option>
            <option value="general">General</option>
            <option value="technical">Technical</option>
          </select>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {sortedAnnouncements.map((announcement) => {
          const isExpanded = expandedAnnouncements.has(announcement.id)
          const isRead = readAnnouncements.has(announcement.id)
          const isLongContent = announcement.content.length > 150
          const displayContent =
            isExpanded || !isLongContent ? announcement.content : `${announcement.content.substring(0, 150)}...`

          return (
            <div
              key={announcement.id}
              className={`bg-white border rounded-lg p-4 transition-all ${
                !isRead ? "border-blue-200 bg-blue-50" : "border-gray-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {announcement.isPinned ? (
                    <Pin className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Bell className="w-5 h-5 text-gray-400" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`font-medium ${!isRead ? "text-blue-900" : "text-gray-900"}`}>
                        {announcement.title}
                      </h4>
                      {announcement.isPinned && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Pinned</span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(announcement.category)}`}>
                        {announcement.category.charAt(0).toUpperCase() + announcement.category.slice(1)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {getPriorityIcon(announcement.priority)}
                      <span className="text-sm text-gray-500">{formatDate(announcement.timestamp)}</span>
                    </div>
                  </div>

                  <p className={`text-gray-700 mb-3 ${!isRead ? "font-medium" : ""}`}>{displayContent}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>By {announcement.author}</span>
                    </div>

                    {isLongContent && (
                      <button
                        onClick={() => toggleExpanded(announcement.id)}
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors text-sm"
                      >
                        {isExpanded ? (
                          <>
                            <span>Show less</span>
                            <ChevronUp className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            <span>Read more</span>
                            <ChevronDown className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {sortedAnnouncements.length === 0 && (
        <div className="text-center py-8">
          <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No announcements</h3>
          <p className="text-gray-600">
            {filterCategory === "all"
              ? "No announcements have been posted yet."
              : `No announcements in the ${filterCategory} category.`}
          </p>
        </div>
      )}
    </div>
  )
}

export default AnnouncementsSection
