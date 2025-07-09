"use client"

import { useState, useEffect } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Bell, Calendar, Users, AlertCircle, CheckCircle, Info, Megaphone } from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"


const AnnouncementsInstructor = () => {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const fetchAnnouncements = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockAnnouncements = [
        {
          id: 1,
          title: "New Course Review Process",
          content:
            "We've updated our course review process to ensure quality content. All new courses will go through a 2-step review before publication. Please allow 3-5 business days for review completion.",
          type: "info",
          priority: "medium",
          targetAudience: "instructors",
          author: "LSL Platform Team",
          publishedAt: "2024-01-22T10:00:00Z",
          isNew: true,
          tags: ["course-creation", "review-process"],
        },
        {
          id: 2,
          title: "Instructor Payment Schedule Update",
          content:
            "Starting February 1st, instructor payments will be processed on the 1st and 15th of each month. This change will provide more frequent payouts and better cash flow for our instructors.",
          type: "important",
          priority: "high",
          targetAudience: "instructors",
          author: "Finance Team",
          publishedAt: "2024-01-21T14:30:00Z",
          isNew: true,
          tags: ["payments", "schedule"],
        },
        {
          id: 3,
          title: "New Analytics Dashboard Features",
          content:
            "We've added new features to the instructor analytics dashboard including student engagement metrics, completion rate trends, and revenue forecasting. Check out the updated dashboard to get better insights into your course performance.",
          type: "feature",
          priority: "medium",
          targetAudience: "instructors",
          author: "Product Team",
          publishedAt: "2024-01-20T09:15:00Z",
          isNew: false,
          tags: ["analytics", "dashboard", "features"],
        },
        {
          id: 4,
          title: "Platform Maintenance Scheduled",
          content:
            "Scheduled maintenance will occur on January 28th from 2:00 AM to 4:00 AM UTC. During this time, course uploads and student messaging may be temporarily unavailable. We apologize for any inconvenience.",
          type: "warning",
          priority: "high",
          targetAudience: "all",
          author: "Technical Team",
          publishedAt: "2024-01-19T16:45:00Z",
          isNew: false,
          tags: ["maintenance", "downtime"],
        },
        {
          id: 5,
          title: "Student Engagement Best Practices",
          content:
            "Based on successful instructor feedback, we've compiled a list of best practices for student engagement. Key strategies include: regular Q&A sessions, interactive assignments, and personalized feedback. Full guide available in the instructor resources section.",
          type: "tip",
          priority: "low",
          targetAudience: "instructors",
          author: "Education Team",
          publishedAt: "2024-01-18T11:20:00Z",
          isNew: false,
          tags: ["best-practices", "engagement", "teaching"],
        },
        {
          id: 6,
          title: "New LSL Dictionary Integration",
          content:
            "We've integrated a comprehensive LSL dictionary into the platform. Students can now look up signs directly within lessons, and instructors can reference dictionary entries in their course materials.",
          type: "feature",
          priority: "medium",
          targetAudience: "all",
          author: "Product Team",
          publishedAt: "2024-01-17T13:10:00Z",
          isNew: false,
          tags: ["dictionary", "integration", "learning-tools"],
        },
      ]

      setAnnouncements(mockAnnouncements)
      setLoading(false)
    }

    fetchAnnouncements()
  }, [])

  const filteredAnnouncements = announcements.filter((announcement) => {
    if (filter === "all") return true
    if (filter === "new") return announcement.isNew
    return announcement.type === filter
  })

  const getAnnouncementIcon = (type) => {
    switch (type) {
      case "important":
        return <AlertCircle className="h-5 w-5 text-red-600" />
      case "warning":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case "feature":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "tip":
        return <Info className="h-5 w-5 text-blue-600" />
      default:
        return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const getAnnouncementColor = (type) => {
    switch (type) {
      case "important":
        return "border-red-200 bg-red-50"
      case "warning":
        return "border-yellow-200 bg-yellow-50"
      case "feature":
        return "border-green-200 bg-green-50"
      case "tip":
        return "border-blue-200 bg-blue-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 mt-15">

      <div className="pt-16 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center">
                <Megaphone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-800">Announcements</h1>
                <p className="text-xl text-gray-600">Stay updated with platform news and instructor resources</p>
              </div>
            </div>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 border border-white/50 shadow-lg mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Announcements", count: announcements.length },
                { id: "new", label: "New", count: announcements.filter((a) => a.isNew).length },
                {
                  id: "important",
                  label: "Important",
                  count: announcements.filter((a) => a.type === "important").length,
                },
                { id: "feature", label: "Features", count: announcements.filter((a) => a.type === "feature").length },
                { id: "tip", label: "Tips", count: announcements.filter((a) => a.type === "tip").length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center space-x-2 ${
                    filter === tab.id
                      ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                        filter === tab.id ? "bg-white/20 text-white" : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Announcements List */}
          <div className="space-y-6">
            {filteredAnnouncements.map((announcement, index) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all ${
                  announcement.isNew ? "ring-2 ring-blue-200" : ""
                }`}
              >
                {/* Announcement Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`p-3 rounded-xl ${getAnnouncementColor(announcement.type)}`}>
                      {getAnnouncementIcon(announcement.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{announcement.title}</h3>
                        {announcement.isNew && (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-bold">
                            NEW
                          </span>
                        )}
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(announcement.priority)}`}
                        >
                          {announcement.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>For {announcement.targetAudience}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(announcement.publishedAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Announcement Content */}
                <div className="ml-16">
                  <p className="text-gray-700 leading-relaxed mb-4">{announcement.content}</p>

                  {/* Tags */}
                  {announcement.tags && announcement.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {announcement.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>Published by</span>
                      <span className="font-medium text-gray-700">{announcement.author}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredAnnouncements.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No announcements found</h3>
              <p className="text-gray-500">
                {filter === "all"
                  ? "There are no announcements at the moment."
                  : `No ${filter} announcements available.`}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnnouncementsInstructor
