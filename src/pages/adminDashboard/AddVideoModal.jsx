"use client"

import { useState } from "react"
import { Upload, X, Save } from "lucide-react"
import { videoAPI } from "../../api"

const AddVideoModal = ({ lessonId, onClose, onVideoAdded }) => {
  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    video_file: null,
    duration_minutes: 0,
    lesson_id: lessonId
  })

  const [uploadProgress, setUploadProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = (file) => {
    if (!file) return

    const video = document.createElement("video")
    video.preload = "metadata"
    video.onloadedmetadata = function () {
      window.URL.revokeObjectURL(video.src)
      const durationSeconds = video.duration
      const durationMinutes = Math.ceil(durationSeconds / 60)

      setVideoForm(prev => ({
        ...prev,
        video_file: file,
        duration_minutes: durationMinutes
      }))
    }

    video.onerror = function () {
      console.error("Failed to read video metadata.")
    }

    video.src = URL.createObjectURL(file)
  }

  const fetchNextVideoOrder = async () => {
    try {
      const response = await videoAPI.getVideosByLesson(lessonId)
      const videos = response.data || []
      const maxOrder = Math.max(...videos.map(v => v.order || 0), 0)
      return maxOrder + 1
    } catch (err) {
      console.error("Failed to fetch video order:", err)
      return 1
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!videoForm.title || !videoForm.video_file) {
      alert("Title and video file are required.")
      return
    }

    setIsSubmitting(true)

    try {
      const nextOrder = await fetchNextVideoOrder()

      const formData = new FormData()
      formData.append("lesson_id", lessonId)
      formData.append("title", videoForm.title)
      formData.append("description", videoForm.description || "")
      formData.append("duration_minutes", videoForm.duration_minutes || 1)
      formData.append("order", nextOrder.toString()) // always a string
      formData.append("video_file", videoForm.video_file)

      console.log("Submitting form data:")
      for (let pair of formData.entries()) {
        console.log(`${pair[0]}:`, pair[1])
      }

      const config = {
        onUploadProgress: progressEvent => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          setUploadProgress(percentCompleted)
        }
      }

      const res = await videoAPI.create(formData, config)
      onVideoAdded(res.data)
      onClose()
    } catch (err) {
      console.error("Error uploading video:", err)
      alert("Failed to upload video.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
       <div
  className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-white/30"
  style={{
    backgroundColor: "rgba(255,255,255,0.3)",
    backdropFilter: "blur(6px)", 
    WebkitBackdropFilter: "blur(6px)"
  }}
>

      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Add New Video</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Video Title</label>
              <input
                type="text"
                value={videoForm.title}
                onChange={e => setVideoForm(prev => ({ ...prev, title: e.target.value }))}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={videoForm.description}
                onChange={e => setVideoForm(prev => ({ ...prev, description: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-24 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Video</label>
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                {videoForm.video_file ? (
                  <video src={URL.createObjectURL(videoForm.video_file)} controls className="w-full h-full object-contain rounded-lg" />
                ) : (
                  <div className="flex flex-col items-center pt-5 pb-6">
                    <Upload className="w-10 h-10 text-gray-400" />
                    <p className="text-sm text-gray-500 mt-2">Click to upload</p>
                    <p className="text-xs text-gray-400">MP4, AVI, MOV (max 100MB)</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={e => handleFileUpload(e.target.files?.[0])}
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
              <input
                type="number"
                min="1"
                value={videoForm.duration_minutes}
                onChange={e => setVideoForm(prev => ({ ...prev, duration_minutes: parseInt(e.target.value) || 1 }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg" disabled={isSubmitting}>
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2" disabled={isSubmitting}>
                {isSubmitting ? "Uploading..." : <>
                  <Save className="w-4 h-4" />
                  Save Video
                </>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddVideoModal
