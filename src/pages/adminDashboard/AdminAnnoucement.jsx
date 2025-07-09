"use client"

import { useState, useEffect } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Calendar,
  Clock,
  Megaphone,
  Save,
  AlertCircle,
  CalendarPlus,
  MessageSquare,
  Users,
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"

const AnnouncementsAdmin = () => {
  const [announcements, setAnnouncements] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingAnnouncement, setEditingAnnouncement] = useState(null)
  const [formData, setFormData] = useState({
    meeting_id: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [stats, setStats] = useState({
    totalAnnouncements: 0,
    newToday: 0,
    thisWeek: 0,
  })

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockAnnouncements = [
      {
        id: 1,
        meeting_id: "MEET-001",
        message:
          "Welcome to the new Lebanese Sign Language learning platform! We're excited to have you join our community.",
        created_at: "2024-01-15T09:00:00Z",
        updated_at: "2024-01-15T09:00:00Z",
      },
      {
        id: 2,
        meeting_id: "MEET-002",
        message:
          "New advanced course available: Master complex conversation skills and cultural nuances in Lebanese Sign Language.",
        created_at: "2024-01-14T14:30:00Z",
        updated_at: "2024-01-14T14:30:00Z",
      },
      {
        id: 3,
        meeting_id: "MEET-003",
        message:
          "Weekly practice session every Thursday at 7 PM. Join us for interactive learning and community building.",
        created_at: "2024-01-13T19:00:00Z",
        updated_at: "2024-01-13T19:00:00Z",
      },
      {
        id: 4,
        meeting_id: "MEET-004",
        message:
          "System maintenance scheduled for January 20th from 2:00 AM to 4:00 AM. Some features may be temporarily unavailable.",
        created_at: "2024-01-12T10:15:00Z",
        updated_at: "2024-01-12T10:15:00Z",
      },
      {
        id: 5,
        meeting_id: "MEET-005",
        message:
          "Student showcase: Amazing progress stories from our LSL learners. Celebrate achievements and inspire others!",
        created_at: "2024-01-11T16:45:00Z",
        updated_at: "2024-01-11T16:45:00Z",
      },
    ]

    setAnnouncements(mockAnnouncements)

    // Calculate stats
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    const newToday = mockAnnouncements.filter((ann) => new Date(ann.created_at) >= today).length

    const thisWeek = mockAnnouncements.filter((ann) => new Date(ann.created_at) >= weekAgo).length

    setStats({
      totalAnnouncements: mockAnnouncements.length,
      newToday,
      thisWeek,
    })
  }, [])

  // Filter announcements based on search term
  const filteredAnnouncements = announcements.filter(
    (announcement) =>
      announcement.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.meeting_id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Sort announcements by creation date (newest first)
  const sortedAnnouncements = filteredAnnouncements.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

  const resetForm = () => {
    setFormData({
      meeting_id: "",
      message: "",
    })
    setEditingAnnouncement(null)
    setError("")
  }

  const handleOpenModal = (announcement = null) => {
    if (announcement) {
      setEditingAnnouncement(announcement)
      setFormData({
        meeting_id: announcement.meeting_id || "",
        message: announcement.message || "",
      })
    } else {
      resetForm()
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    resetForm()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const now = new Date().toISOString()

      if (editingAnnouncement) {
        // Update existing announcement
        const updatedAnnouncements = announcements.map((ann) =>
          ann.id === editingAnnouncement.id
            ? {
                ...ann,
                ...formData,
                updated_at: now,
              }
            : ann,
        )
        setAnnouncements(updatedAnnouncements)
      } else {
        // Add new announcement
        const newAnnouncement = {
          id: Math.max(...announcements.map((a) => a.id)) + 1,
          ...formData,
          created_at: now,
          updated_at: now,
        }
        setAnnouncements([newAnnouncement, ...announcements])

        // Update stats
        setStats((prev) => ({
          ...prev,
          totalAnnouncements: prev.totalAnnouncements + 1,
          newToday: prev.newToday + 1,
          thisWeek: prev.thisWeek + 1,
        }))
      }

      handleCloseModal()
    } catch (err) {
      setError(err.message || "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (announcementId) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        const announcementToDelete = announcements.find((ann) => ann.id === announcementId)
        setAnnouncements(announcements.filter((ann) => ann.id !== announcementId))

        // Update stats
        if (announcementToDelete) {
          const today = new Date()
          const createdDate = new Date(announcementToDelete.created_at)
          const isToday = createdDate.toDateString() === today.toDateString()
          const isThisWeek = (today - createdDate) / (1000 * 60 * 60 * 24) <= 7

          setStats((prev) => ({
            ...prev,
            totalAnnouncements: prev.totalAnnouncements - 1,
            newToday: isToday ? prev.newToday - 1 : prev.newToday,
            thisWeek: isThisWeek ? prev.thisWeek - 1 : prev.thisWeek,
          }))
        }
      } catch (err) {
        alert("Error deleting announcement: " + err.message)
      }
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

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const isNew = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)
    return diffInHours <= 24
  }

  const statCards = [
    {
      title: "Total Announcements",
      value: stats.totalAnnouncements,
      icon: Megaphone,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      title: "New Today",
      value: stats.newToday,
      icon: Calendar,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
    {
      title: "This Week",
      value: stats.thisWeek,
      icon: Clock,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
    {
      title: "Active Users",
      value: "1,234",
      icon: Users,
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 mt-15">

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Announcements Management</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Create and manage announcements for your Lebanese Sign Language learning platform. Keep your community
                informed and engaged.
              </p>
            </motion.div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-lg`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Controls Section */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search announcements..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOpenModal()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                >
                  <Plus className="h-5 w-5" />
                  <span>Add Announcement</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOpenModal()}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                >
                  <CalendarPlus className="h-5 w-5" />
                  <span>Add Appointment</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Announcements Table */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      ID
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Meeting ID
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Message
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Created
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {sortedAnnouncements.map((announcement, index) => (
                    <motion.tr
                      key={announcement.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-white/50 transition-all duration-200"
                    >
                      <td className="py-4 px-6">
                        <span className="text-sm font-medium text-gray-600">#{announcement.id}</span>
                      </td>

                      <td className="py-4 px-6">
                        <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium border border-blue-200">
                          {announcement.meeting_id}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        <div className="max-w-md">
                          <p className="text-sm text-gray-800 line-clamp-2">
                            {announcement.message.length > 100
                              ? `${announcement.message.substring(0, 100)}...`
                              : announcement.message}
                          </p>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-800 flex items-center">
                            <Calendar className="h-3 w-3 mr-2 text-gray-400" />
                            {formatDate(announcement.created_at)}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center">
                            <Clock className="h-3 w-3 mr-2 text-gray-400" />
                            {formatTime(announcement.created_at)}
                          </p>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        {isNew(announcement.created_at) ? (
                          <span className="inline-flex px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium border border-green-200 animate-pulse">
                            NEW
                          </span>
                        ) : (
                          <span className="inline-flex px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium border border-gray-200">
                            Published
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex justify-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleOpenModal(announcement)}
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                            title="Edit Announcement"
                          >
                            <Edit className="h-4 w-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(announcement.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                            title="Delete Announcement"
                          >
                            <Trash2 className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {sortedAnnouncements.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Megaphone className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No announcements found</h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm ? "Try adjusting your search terms" : "Get started by creating your first announcement"}
                </p>
                {!searchTerm && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOpenModal()}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Create First Announcement</span>
                  </motion.button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                {/* Modal Header */}
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800">
                      {editingAnnouncement ? "Edit Announcement" : "Create New Announcement"}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {editingAnnouncement
                        ? "Update announcement details"
                        : "Share important information with your community"}
                    </p>
                  </div>
                  <button onClick={handleCloseModal} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="h-6 w-6 text-gray-500" />
                  </button>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center"
                  >
                    <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                    <p className="text-red-700">{error}</p>
                  </motion.div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Meeting ID */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meeting ID *</label>
                    <div className="relative">
                      <CalendarPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="text"
                        value={formData.meeting_id}
                        onChange={(e) => setFormData({ ...formData, meeting_id: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
                        placeholder="e.g., MEET-001, APPT-2024-001"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Unique identifier for this announcement or meeting</p>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors resize-none"
                        placeholder="Enter your announcement message..."
                        rows="6"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{formData.message.length}/500 characters</p>
                  </div>

                  {/* Form Actions */}
                  <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Save className="h-5 w-5" />
                          <span>{editingAnnouncement ? "Update Announcement" : "Create Announcement"}</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AnnouncementsAdmin
