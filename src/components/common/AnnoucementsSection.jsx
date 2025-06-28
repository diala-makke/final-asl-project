"use client"

import { useState, useEffect } from "react"
import { Bell, Pin, Calendar, Filter, ChevronDown, ChevronUp } from "lucide-react"

const AnnouncementsSection = ({ courseId }) => {
  const [filterType, setFilterType] = useState("all")
  const [expandedAnnouncements, setExpandedAnnouncements] = useState([])
  const [readAnnouncements, setReadAnnouncements] = useState([])

  // Mock announcements data
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "New Practice Exercises Added",
      content:
        "We've added 5 new practice exercises to help you master the basic hand positions. These exercises include interactive feedback and are available in the Practice section. Make sure to complete them before moving to the next module.",
      author: "Dr. Ahmad Khalil",
      timestamp: "2024-01-15T10:30:00Z",
      type: "content",
      isPinned: true,
      priority: "high",
    },
    {
      id: 2,
      title: "Live Q&A Session This Friday",
      content:
        "Join us for a live Q&A session this Friday at 3 PM EST. We'll be answering your questions about Lebanese Sign Language and demonstrating some advanced techniques. The session will be recorded for those who can't attend live.",
      author: "Course Team",
      timestamp: "2024-01-14T14:20:00Z",
      type: "event",
      isPinned: true,
      priority: "medium",
    },
    {
      id: 3,
      title: "Course Materials Updated",
      content:
        "All course materials have been updated with the latest LSL standards. Please download the new PDF guides from the resources section.",
      author: "Dr. Ahmad Khalil",
      timestamp: "2024-01-12T09:15:00Z",
      type: "update",
      isPinned: false,
      priority: "low",
    },
    {
      id: 4,
      title: "Welcome to the Course!",
      content:
        "Welcome to the Complete Lebanese Sign Language Course! We're excited to have you join our learning community. Don't forget to introduce yourself in the discussion forum and let us know what you hope to achieve in this course.",
      author: "Course Team",
      timestamp: "2024-01-10T08:00:00Z",
      type: "general",
      isPinned: false,
      priority: "medium",
    },
  ])

  // Load read announcements from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`readAnnouncements_${courseId}`)
    if (saved) {
      setReadAnnouncements(JSON.parse(saved))
    }
  }, [courseId])

  // Save read announcements to localStorage
  useEffect(() => {
    localStorage.setItem(`readAnnouncements_${courseId}`, JSON.stringify(readAnnouncements))
  }, [readAnnouncements, courseId])

  const toggleExpanded = (announcementId) => {
    setExpandedAnnouncements((prev) =>
      prev.includes(announcementId) ? prev.filter((id) => id !== announcementId) : [...prev, announcementId],
    )

    // Mark as read when expanded
    if (!readAnnouncements.includes(announcementId)) {
      setReadAnnouncements((prev) => [...prev, announcementId])
    }
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getTypeColor = (type) => {
    switch (type) {
      case "content":
        return "bg-blue-100 text-blue-800"
      case "event":
        return "bg-green-100 text-green-800"
      case "update":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return "🔴"
      case "medium":
        return "🟡"
      case "low":
        return "🟢"
      default:
        return ""
    }
  }

  const filteredAnnouncements = announcements.filter((announcement) => {
    if (filterType === "all") return true
    if (filterType === "unread") return !readAnnouncements.includes(announcement.id)
    if (filterType === "pinned") return announcement.isPinned
    return announcement.type === filterType
  })

  // Sort: pinned first, then by date
  const sortedAnnouncements = filteredAnnouncements.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    return new Date(b.timestamp) - new Date(a.timestamp)
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Announcements</h3>
          {readAnnouncements.length < announcements.length && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {announcements.length - readAnnouncements.length} new
            </span>
          )}
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-400" />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">All Announcements</option>
          <option value="unread">Unread</option>
          <option value="pinned">Pinned</option>
          <option value="content">Content Updates</option>
          <option value="event">Events</option>
          <option value="update">System Updates</option>
          <option value="general">General</option>
        </select>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {sortedAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`border rounded-lg p-4 transition-all ${
              readAnnouncements.includes(announcement.id) ? "border-gray-200 bg-white" : "border-blue-200 bg-blue-50"
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Priority and Pin Indicators */}
              <div className="flex flex-col items-center gap-1">
                {announcement.isPinned && <Pin className="w-4 h-4 text-blue-600" />}
                <span className="text-sm">{getPriorityIcon(announcement.priority)}</span>
              </div>

              <div className="flex-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{announcement.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span>By {announcement.author}</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(announcement.timestamp)}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(announcement.type)}`}>
                        {announcement.type}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleExpanded(announcement.id)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    {expandedAnnouncements.includes(announcement.id) ? (
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    )}
                  </button>
                </div>

                {/* Content Preview */}
                <div className="text-gray-700">
                  {expandedAnnouncements.includes(announcement.id) ? (
                    <p className="whitespace-pre-wrap">{announcement.content}</p>
                  ) : (
                    <p className="line-clamp-2">{announcement.content.substring(0, 150)}...</p>
                  )}
                </div>

                {/* Read Status */}
                {!readAnnouncements.includes(announcement.id) && (
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      New
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedAnnouncements.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No announcements found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

export default AnnouncementsSection
