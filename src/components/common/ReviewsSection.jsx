"use client"

import { useState } from "react"
import { Star, Search, ThumbsUp, ThumbsDown, Filter } from "lucide-react"

const ReviewsSection = ({ courseId }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRating, setFilterRating] = useState("all")
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" })
  const [helpfulVotes, setHelpfulVotes] = useState({})

  // Mock reviews data
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: "Sarah Johnson",
      rating: 5,
      comment:
        "Excellent course! Dr. Khalil explains everything clearly and the practice exercises are very helpful. I've learned so much about Lebanese Sign Language.",
      timestamp: "2024-01-10T14:30:00Z",
      helpful: 12,
      notHelpful: 1,
      verified: true,
    },
    {
      id: 2,
      author: "Mike Rodriguez",
      rating: 4,
      comment:
        "Great content and well-structured lessons. The video quality is excellent. Would love to see more advanced topics covered in future updates.",
      timestamp: "2024-01-08T09:15:00Z",
      helpful: 8,
      notHelpful: 0,
      verified: true,
    },
    {
      id: 3,
      author: "Emma Chen",
      rating: 5,
      comment:
        "As someone new to sign language, this course made learning LSL accessible and enjoyable. The cultural context provided is invaluable.",
      timestamp: "2024-01-05T16:45:00Z",
      helpful: 15,
      notHelpful: 2,
      verified: false,
    },
    {
      id: 4,
      author: "David Kim",
      rating: 3,
      comment:
        "Good course overall, but I wish there were more interactive elements. The content is solid but could use more engagement features.",
      timestamp: "2024-01-03T11:20:00Z",
      helpful: 5,
      notHelpful: 3,
      verified: true,
    },
    {
      id: 5,
      author: "Lisa Thompson",
      rating: 5,
      comment:
        "Outstanding course! The instructor's expertise shines through every lesson. Highly recommend for anyone interested in Lebanese Sign Language.",
      timestamp: "2023-12-28T13:10:00Z",
      helpful: 20,
      notHelpful: 0,
      verified: true,
    },
  ])

  const handleHelpfulVote = (reviewId, voteType) => {
    setHelpfulVotes((prev) => ({
      ...prev,
      [reviewId]: voteType,
    }))
  }

  const handleSubmitReview = () => {
    if (newReview.comment.trim()) {
      const review = {
        id: reviews.length + 1,
        author: "You",
        rating: newReview.rating,
        comment: newReview.comment,
        timestamp: new Date().toISOString(),
        helpful: 0,
        notHelpful: 0,
        verified: true,
      }
      setReviews([review, ...reviews])
      setNewReview({ rating: 5, comment: "" })
      setShowReviewForm(false)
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

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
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
  }

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    reviews.forEach((review) => {
      distribution[review.rating]++
    })
    return distribution
  }

  const getAverageRating = () => {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0)
    return (total / reviews.length).toFixed(1)
  }

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRating = filterRating === "all" || review.rating === Number.parseInt(filterRating)
    return matchesSearch && matchesRating
  })

  const distribution = getRatingDistribution()

  return (
    <div className="space-y-6">
      {/* Header with Rating Summary */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Overall Rating */}
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">{getAverageRating()}</div>
            <div className="flex items-center justify-center mb-2">
              {renderStars(Math.round(Number.parseFloat(getAverageRating())))}
            </div>
            <p className="text-gray-600">{reviews.length} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-8">{rating} ★</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${reviews.length > 0 ? (distribution[rating] / reviews.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-8">{distribution[rating]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Review Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Student Reviews</h3>
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Write a Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h4 className="font-medium text-gray-900 mb-4">Write Your Review</h4>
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
                placeholder="Share your experience with this course..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowReviewForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReview}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-medium text-sm">{review.author.charAt(0).toUpperCase()}</span>
              </div>

              <div className="flex-1">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <h5 className="font-medium text-gray-900">{review.author}</h5>
                    {review.verified && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-500">{formatDate(review.timestamp)}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  {renderStars(review.rating)}
                  <span className="text-sm text-gray-600">({review.rating}/5)</span>
                </div>

                {/* Comment */}
                <p className="text-gray-700 mb-4">{review.comment}</p>

                {/* Helpful Votes */}
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600">Was this helpful?</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleHelpfulVote(review.id, "helpful")}
                      className={`flex items-center gap-1 px-2 py-1 rounded transition-colors ${
                        helpfulVotes[review.id] === "helpful"
                          ? "bg-green-100 text-green-700"
                          : "hover:bg-gray-100 text-gray-600"
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>{review.helpful}</span>
                    </button>
                    <button
                      onClick={() => handleHelpfulVote(review.id, "not-helpful")}
                      className={`flex items-center gap-1 px-2 py-1 rounded transition-colors ${
                        helpfulVotes[review.id] === "not-helpful"
                          ? "bg-red-100 text-red-700"
                          : "hover:bg-gray-100 text-gray-600"
                      }`}
                    >
                      <ThumbsDown className="w-3 h-3" />
                      <span>{review.notHelpful}</span>
                    </button>
                  </div>
                </div>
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
