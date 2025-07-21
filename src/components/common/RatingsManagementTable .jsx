
import { useState } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  X,
  User,
  Star,
  Film,
  MessageSquare,
  Filter,
  ChevronLeft,
  ChevronRight,
  Trash2,
  AlertCircle
} from "lucide-react"

const RatingsManagementTable = ({
  ratings = [],
  videos = [],
  users = [],
  onDeleteRating,
}) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedVideo, setSelectedVideo] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [ratingsPerPage] = useState(10)
  const [error, setError] = useState("")

  // Filter ratings based on search term and video filter
  const filteredRatings = ratings.filter((rating) => {
    const user = users.find(u => u.id === rating.user_id)
    const userName = user?.name || "Unknown User"
    
    const matchesSearch =
      userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rating.feedback?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesVideo = selectedVideo === "" || rating.video_id === Number(selectedVideo)

    return matchesSearch && matchesVideo
  })

  // Pagination
  const indexOfLastRating = currentPage * ratingsPerPage
  const indexOfFirstRating = indexOfLastRating - ratingsPerPage
  const currentRatings = filteredRatings.slice(indexOfFirstRating, indexOfLastRating)
  const totalPages = Math.ceil(filteredRatings.length / ratingsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const handleDelete = async (ratingId) => {
    try {
      await onDeleteRating(ratingId)
      setError("")
    } catch (err) {
      setError(err.message || "Failed to delete rating")
    }
  }

  const getUserName = (userId) => {
    const user = users.find(u => u.id === userId)
    return user?.name || "Unknown User"
  }

  const getVideoTitle = (videoId) => {
    const video = videos.find(v => v.id === videoId)
    return video?.title || "Unknown Video"
  }

  const renderStars = (stars) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${i < stars ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 p-4 sm:p-6 lg:p-8 mt-15">
      <div className="max-w-full mx-auto">
        {/* Header Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Ratings Management</h1>
              <p className="text-gray-600">View and manage user ratings for videos</p>
              <div className="flex items-center space-x-4 mt-3">
                <span className="text-sm text-gray-500">Total Ratings: {ratings.length}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">Filtered: {filteredRatings.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center">
            <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Filters Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by user name or feedback..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1) // Reset to first page when searching
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
              />
            </div>

            {/* Video Filter */}
            <div className="relative min-w-[200px]">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedVideo}
                onChange={(e) => {
                  setSelectedVideo(e.target.value)
                  setCurrentPage(1) // Reset to first page when filtering
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
              >
                <option value="">All Videos</option>
                {videos.map((video) => (
                  <option key={video.id} value={video.id}>
                    {video.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
          {/* Table Container with proper scrolling */}
          <div className="overflow-x-auto">
            <div className="min-w-[1200px]">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700 text-sm uppercase tracking-wider w-16">
                      ID
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-48">
                      User
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-64">
                      Video
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-32">
                      Rating
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-96">
                      Feedback
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-48">
                      Date
                    </th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-32">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {currentRatings.map((rating, index) => (
                    <motion.tr
                      key={rating.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-white/50 transition-all duration-200 group"
                    >
                      <td className="py-4 px-4">
                        <span className="text-sm font-medium text-gray-600">#{rating.id}</span>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="h-5 w-5 text-white" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-gray-800 truncate">
                              {getUserName(rating.user_id)}
                            </p>
                            <p className="text-xs text-gray-500">ID: {rating.user_id}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <Film className="h-4 w-4 text-gray-400 flex-shrink-0" />
                          <span className="text-sm text-gray-600 truncate">
                            {getVideoTitle(rating.video_id)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">Video ID: {rating.video_id}</p>
                      </td>

                      <td className="py-4 px-6">
                        {renderStars(rating.stars)}
                        <span className="text-xs text-gray-500 mt-1">{rating.stars} out of 5</span>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-start space-x-2">
                          <MessageSquare className="h-4 w-4 text-gray-400 flex-shrink-0 mt-1" />
                          <p className="text-sm text-gray-600">
                            {rating.feedback || "No feedback provided"}
                          </p>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className="text-sm text-gray-600">
                          {new Date(rating.created_at).toLocaleDateString()}
                        </span>
                        <p className="text-xs text-gray-500">
                          {new Date(rating.created_at).toLocaleTimeString()}
                        </p>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex justify-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(rating.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                            title="Delete Rating"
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
          </div>

          {/* Empty State */}
          {currentRatings.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No ratings found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || selectedVideo
                  ? "Try adjusting your search or filters"
                  : "No ratings have been submitted yet"}
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 p-6 border-t border-gray-200">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-white/80 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentPage === page
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                      : "bg-white/80 border border-gray-200 text-gray-700 hover:bg-white"
                  }`}
                >
                  {page}
                </motion.button>
              ))}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-white/80 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RatingsManagementTable