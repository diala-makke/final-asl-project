"use client"

import { useEffect, useState, useContext } from "react"
import { Star, Search, ThumbsUp, ThumbsDown, Filter, Trash2 } from "lucide-react"
import { ratingAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"

const ReviewsSection = ({ videoId }) => {
  const { user } = useContext(AuthContext)

  const [searchTerm, setSearchTerm] = useState("")
  const [filterRating, setFilterRating] = useState("all")
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" })
  const [userReviewId, setUserReviewId] = useState(null)
  const [reviews, setReviews] = useState([])
  const [helpfulVotes, setHelpfulVotes] = useState({})

  
  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";


  useEffect(() => {
    if (videoId) {
      ratingAPI.getVideoRatings(videoId).then((res) => setReviews(res.data))
      ratingAPI.getUserRating(videoId).then((res) => {
        if (res.data) {
          setNewReview({ rating: res.data.stars, comment: res.data.feedback })
          setUserReviewId(res.data.id)
        }
      })
    }
  }, [videoId])

  const handleSubmitReview = async () => {
    if (!newReview.comment.trim()) return

    try {
      const res = await ratingAPI.rateVideo({
        video_id: videoId,
        stars: newReview.rating,
        feedback: newReview.comment,
      })

      const updated = res.data.rating
      setUserReviewId(updated.id)

      setReviews((prev) => {
        const existing = prev.filter((r) => r.id !== updated.id)
        return [updated, ...existing]
      })

      setShowReviewForm(false)
      setNewReview({ rating: 5, comment: "" })
    } catch (err) {
      console.error("Failed to submit review", err)
    }
  }

  const handleDeleteReview = async (reviewId) => {
    try {
      await ratingAPI.deleteRating(reviewId)
      setReviews((prev) => prev.filter((r) => r.id !== reviewId))
      if (reviewId === userReviewId) {
        setUserReviewId(null)
        setNewReview({ rating: 5, comment: "" })
      }
    } catch (err) {
      console.error("Failed to delete review", err)
    }
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const renderStars = (rating, interactive = false, onRatingChange = null) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => interactive && onRatingChange && onRatingChange(star)}
          className={`${interactive ? "cursor-pointer hover:scale-110" : "cursor-default"} transition-transform`}
          disabled={!interactive}
        >
          <Star className={`w-4 h-4 ${star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
        </button>
      ))}
    </div>
  )

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.feedback.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.user?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRating = filterRating === "all" || review.stars === parseInt(filterRating)
    return matchesSearch && matchesRating
  })

  const getAverageRating = () => {
    const total = reviews.reduce((sum, r) => sum + r.stars, 0)
    return reviews.length ? (total / reviews.length).toFixed(1) : "0.0"
  }

  const getRatingDistribution = () => {
    const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    reviews.forEach((r) => dist[r.stars]++)
    return dist
  }

  const distribution = getRatingDistribution()

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">{getAverageRating()}</div>
            <div className="flex items-center justify-center mb-2">
              {renderStars(Math.round(Number(getAverageRating())))}</div>
            <p className="text-gray-600">{reviews.length} reviews</p>
          </div>

          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-8">{rating} ★</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${(distribution[rating] / reviews.length) * 100 || 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-8">{distribution[rating]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Header + Write Review Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Student Reviews</h3>
        {user && (
          <button
            onClick={() => setShowReviewForm((prev) => !prev)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            {userReviewId ? "Edit Review" : "Write a Review"}
          </button>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h4 className="font-medium text-gray-900 mb-4">
            {userReviewId ? "Update Your Review" : "Write Your Review"}
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              {renderStars(newReview.rating, true, (rating) => setNewReview((prev) => ({ ...prev, rating })))}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                placeholder="Share your thoughts..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowReviewForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >Cancel</button>
              <button
                onClick={handleSubmitReview}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >Submit</button>
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Ratings</option>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>{r} Stars</option>
            ))}
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
               <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-purple-100 text-purple-800 font-bold text-sm uppercase">
                   <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden flex items-center justify-center">
            {review.user?.profile_image ? (
              <img
                src={`${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}/storage/${review.user.profile_image}`}
                alt={review.user.name || "User"}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm uppercase">
                {review.user?.name
                  ? review.user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .substring(0, 2)
                  : "U"}
              </div>
            )}
          </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <h5 className="font-medium text-gray-900">{review.user?.name}</h5>
                  </div>
                  <span className="text-sm text-gray-500">{formatDate(review.created_at)}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  {renderStars(review.stars)}
                  <span className="text-sm text-gray-600">({review.stars}/5)</span>
                  {user && review.user_id === user.id && (
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      className="text-red-600 hover:text-red-800 ml-4"
                      title="Delete review"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-gray-700 mb-2">{review.feedback}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Star className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No reviews found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

export default ReviewsSection
