

import { useState, useEffect, useContext } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Bell, Calendar, Users, AlertCircle, CheckCircle, Info, Megaphone, Link as LinkIcon, ExternalLink, Clock } from "lucide-react"
import { announcementAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"

const AnnouncementsInstructor = () => {
  const { user, loading: authLoading } = useContext(AuthContext)
  const [announcements, setAnnouncements] = useState([])
  const [myAnnouncements, setMyAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const [filter, setFilter] = useState("all")

 useEffect(() => {
  const fetchAnnouncements = async () => {
    if (!user) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const allResponse = await announcementAPI.getAll()
      const now = new Date()

      const allAnnouncements = (allResponse.data?.data || [])
        // Filter out cancelled or expired ones
        .filter(a => a.status !== "cancelled" && (!a.date || new Date(a.date) >= now))
        .map(announcement => ({
          id: announcement.id,
          title: announcement.title || "Untitled Announcement",
          description: announcement.description || "No description provided",
          google_meet_link: announcement.google_meet_link,
          date: announcement.date,
          status: announcement.status || "published",
          targetAudience: announcement.target_audience || "all",
          tags: announcement.tags ? announcement.tags.split(',') : [],
          type: getTypeFromStatus(announcement.status),
          isNew: isNewAnnouncement(announcement.date),
          author: announcement.user_id === user.id ? "Me" : announcement.user?.name || "System",
          user_id: announcement.user_id,
          created_at: announcement.created_at,
          updated_at: announcement.updated_at,
          delete_at: announcement.delete_at
        }))

      setAnnouncements(allAnnouncements)
      setMyAnnouncements(allAnnouncements.filter(a => a.user_id === user.id))
    } catch (error) {
      console.error("Error fetching announcements:", error)
      setAnnouncements([])
      setMyAnnouncements([])
    } finally {
      setLoading(false)
    }
  }

  fetchAnnouncements()
}, [user])


  const getTypeFromStatus = (status) => {
    switch (status) {
      case "published": return "info"
      case "pending": return "warning"
      case "cancelled": return "important"
      default: return "info"
    }
  }

  // const getPriorityFromStatus = (status) => {
  //   switch (status) {
  //     case "published": return "medium"
  //     case "pending": return "high"
  //     case "cancelled": return "low"
  //     default: return "medium"
  //   }
  // }

  const isNewAnnouncement = (dateString) => {
    if (!dateString) return false
    const announcementDate = new Date(dateString)
    const now = new Date()
    const diffDays = Math.floor((now - announcementDate) / (1000 * 60 * 60 * 24))
    return diffDays <= 7
  }

  

  const getAnnouncementIcon = (type) => {
    switch (type) {
      case "important": return <AlertCircle className="h-5 w-5 text-red-600" />
      case "warning": return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case "feature": return <CheckCircle className="h-5 w-5 text-green-600" />
      case "tip": return <Info className="h-5 w-5 text-blue-600" />
      default: return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const getAnnouncementColor = (type) => {
    switch (type) {
      case "important": return "border-red-200 bg-red-50"
      case "warning": return "border-yellow-200 bg-yellow-50"
      case "feature": return "border-green-200 bg-green-50"
      case "tip": return "border-blue-200 bg-blue-50"
      default: return "border-gray-200 bg-gray-50"
    }
  }

  // const getPriorityColor = (priority) => {
  //   switch (priority) {
  //     case "high": return "bg-red-100 text-red-800"
  //     case "medium": return "bg-yellow-100 text-yellow-800"
  //     case "low": return "bg-green-100 text-green-800"
  //     default: return "bg-gray-100 text-gray-800"
  //   }


  // }

  const formatDate = (dateString) => {
    if (!dateString) return "No date specified"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "UTC",
    })
  }

  const filteredAnnouncements = (activeTab === "all" ? announcements : myAnnouncements).filter((announcement) => {
    if (filter === "all") return true
    if (filter === "new") return announcement.isNew
    return announcement.type === filter
  })

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-md">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-6">
            You need to be logged in to view announcements. Please sign in to continue.
          </p>
          <button
            onClick={() => window.location.href = "/login"}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 mt-15">
      <div className="pt-16 p-8">
        <div className="max-w-4xl mx-auto">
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 border border-white/50 shadow-lg mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Announcements", count: announcements.length },
                { id: "my", label: "My Announcements", count: myAnnouncements.length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                        activeTab === tab.id ? "bg-white/20 text-white" : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* {activeTab === "all" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 border border-white/50 shadow-lg mb-8"
            >
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All", count: announcements.length },
                  { id: "new", label: "New", count: announcements.filter((a) => a.isNew).length },
                  {
                    id: "important",
                    label: "Important",
                    count: announcements.filter((a) => a.type === "important").length,
                  },
                  { id: "info", label: "Info", count: announcements.filter((a) => a.type === "info").length },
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
          )} */}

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
                        {/* <span className={`text-xs px-2 py-1 rounded-full font-medium `}>
                          {(announcement.priority ?? "medium").toUpperCase()}
                        </span> */}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>For {announcement.targetAudience || "all users"}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(announcement.date)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ml-16">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {announcement.description}
                  </p>

                  {/* Meeting Link Section - Modified for pending status */}
                  {announcement.google_meet_link && (
                    <div className="mb-4">
                      {announcement.status === "pending" ? (
                        <div className="flex items-center text-yellow-600">
                          <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
                          <span>Meeting link will be available when this announcement is published</span>
                        </div>
                      ) : (
                        <a
                          href={announcement.google_meet_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <LinkIcon className="h-4 w-4 mr-2" />
                          <span>Join Google Meet</span>
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      )}
                    </div>
                  )}

                  {announcement.tags?.length > 0 && (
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="font-medium">Status:</span> {announcement.status}
                    </div>
                    <div>
                      <span className="font-medium">Created:</span> {formatDate(announcement.created_at)}
                    </div>
                    {/* <div>
                      <span className="font-medium">Last Updated:</span> {formatDate(announcement.updated_at)}
                    </div> */}
                    {announcement.delete_at === "1" && (
                      <div className="text-red-600">
                        <span className="font-medium">Scheduled for deletion</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>Published by</span>
                      <span className="font-medium text-gray-700">{announcement.author}</span>
                    </div>
                    {announcement.status === "pending" && (
                      <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-medium">
                        PENDING APPROVAL
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredAnnouncements.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                {activeTab === "all" ? "No announcements found" : "You haven't created any announcements"}
              </h3>
              <p className="text-gray-500">
                {activeTab === "all"
                  ? filter === "all"
                    ? "There are no announcements at the moment."
                    : `No ${filter} announcements available.`
                  : "Create your first announcement to share with students or other instructors."}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnnouncementsInstructor