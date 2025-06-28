"use client"

import { useState, useEffect, useContext } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
  // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
import { Download, Share2, Award, Calendar, User, CheckCircle, ArrowLeft } from "lucide-react"
import { AuthContext } from "../../context/AuthContext"
import api from "../../api"

const Certificate = () => {
  const { levelId } = useParams()
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [certificate, setCertificate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCertificate()
  }, [levelId, user])

  const fetchCertificate = async () => {
    try {
      setLoading(true)
      setError(null)

      if (!user?.id) {
        throw new Error("User not found")
      }

      // Fetch certificate data using the API instance
      const response = await api.get(`/api/certificates/generate/${user.id}/${levelId}`)

      if (response.data) {
        setCertificate(response.data)
      } else {
        throw new Error("No certificate data received")
      }
    } catch (error) {
      console.error("Error fetching certificate:", error)
      setError(error.response?.data?.message || error.message || "Failed to fetch certificate")
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    try {
      // Request certificate download
      const response = await api.get(`/api/certificates/download/${user.id}/${levelId}`, {
        responseType: "blob",
      })

      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `LSL_Certificate_Level_${levelId}_${user.first_name}_${user.last_name}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error downloading certificate:", error)
      alert("Failed to download certificate. Please try again.")
    }
  }

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `LSL Certificate - Level ${levelId}`,
          text: `I've completed Level ${levelId} of Lebanese Sign Language! 🎉`,
          url: window.location.href,
        })
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href)
        alert("Certificate link copied to clipboard!")
      }
    } catch (error) {
      console.error("Error sharing certificate:", error)
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href)
        alert("Certificate link copied to clipboard!")
      } catch (clipboardError) {
        console.error("Clipboard error:", clipboardError)
        alert("Unable to share certificate. Please copy the URL manually.")
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading certificate...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-4">
            <h2 className="text-xl font-bold mb-2">Certificate Not Available</h2>
            <p className="text-sm">{error}</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={fetchCertificate}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Try Again
            </button>
            <Link
              to="/student/levels"
              className="block w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-center"
            >
              Back to Levels
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const certificateDate = certificate?.created_at
    ? new Date(certificate.created_at).toLocaleDateString()
    : new Date().toLocaleDateString()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full">
              <Award className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Congratulations! 🎉</h1>
          <p className="text-xl text-gray-600">You've earned your Level {levelId} certificate!</p>
        </motion.div>

        {/* Certificate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8 mb-8 border-8 border-gradient-to-r from-purple-500 to-pink-500 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 h-32 opacity-10">
            <div className="text-8xl">🏆</div>
          </div>
          <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10">
            <div className="text-8xl">🤟</div>
          </div>

          <div className="text-center relative z-10">
            {/* Certificate Header */}
            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-2">Certificate of Completion</h2>
              <div className="w-32 h-1 bg-yellow-400 mx-auto rounded-full"></div>
            </div>

            {/* Certificate Body */}
            <div className="mb-8">
              <p className="text-lg mb-4">This is to certify that</p>
              <h3 className="text-3xl font-bold mb-4 text-yellow-300">
                {user?.first_name} {user?.last_name}
              </h3>
              <p className="text-lg mb-4">has successfully completed</p>
              <h4 className="text-2xl font-bold mb-6 text-yellow-300">Lebanese Sign Language - Level {levelId}</h4>
              <p className="text-base text-white/80 max-w-2xl mx-auto">
                This certificate acknowledges the successful completion of all coursework, assessments, and examinations
                required for this level of proficiency in Lebanese Sign Language.
              </p>
            </div>

            {/* Certificate Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-xl p-4">
                <User className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <p className="text-sm font-semibold">Student</p>
                <p className="text-xs truncate">{user?.email}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <p className="text-sm font-semibold">Date Completed</p>
                <p className="text-xs">{certificateDate}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <CheckCircle className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <p className="text-sm font-semibold">Level</p>
                <p className="text-xs">Level {levelId}</p>
              </div>
            </div>

            {/* Certificate Footer */}
            <div className="border-t border-white/20 pt-6">
              <p className="text-sm font-medium">Lebanese Sign Language Learning Platform</p>
              <p className="text-xs text-white/70 mt-1">
                Certificate ID: {certificate?.id || `LSL-${levelId}-${user?.id}-${Date.now()}`}
              </p>
              <div className="flex justify-center items-center mt-4 space-x-8">
                <div className="text-center">
                  <div className="w-16 h-0.5 bg-white/50 mb-2"></div>
                  <p className="text-xs text-white/70">Authorized Signature</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-0.5 bg-white/50 mb-2"></div>
                  <p className="text-xs text-white/70">Date</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={handleDownload}
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Certificate
          </button>
          <button
            onClick={handleShare}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Share Certificate
          </button>
          <Link
            to="/student/levels"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-center"
          >
            Continue Learning
          </Link>
        </motion.div>

        {/* Certificate Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">About Your Certificate</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-medium text-gray-800 mb-1">Verification</p>
              <p>This certificate can be verified using the certificate ID provided above.</p>
            </div>
            <div>
              <p className="font-medium text-gray-800 mb-1">Validity</p>
              <p>This certificate is valid indefinitely and represents your achievement in LSL.</p>
            </div>
            <div>
              <p className="font-medium text-gray-800 mb-1">Skills Demonstrated</p>
              <p>Completion of Level {levelId} coursework and successful examination.</p>
            </div>
            <div>
              <p className="font-medium text-gray-800 mb-1">Next Steps</p>
              <p>Continue to the next level to further advance your LSL skills.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Certificate
