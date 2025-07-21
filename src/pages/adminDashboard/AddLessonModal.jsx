// components/AddLessonModal.jsx
import { useState, useEffect, useContext } from "react"
import { Dialog } from "@headlessui/react"
import { X } from "lucide-react"
import { lessonAPI, userAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"

const AddLessonModal = ({ open, onClose, courseId, onLessonAdded }) => {
  const { user } = useContext(AuthContext)

  const [form, setForm] = useState({
    title: "",
    user_id: "",
  })
  const [instructors, setInstructors] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchInstructors = async () => {
      try {
        if (user?.role_id === 1) {
          const res = await userAPI.getInstructors()
          setInstructors(res.data)
        }
      } catch (err) {
        console.error("Failed to fetch instructors:", err)
      }
    }

    fetchInstructors()
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const payload = {
        title: form.title,
        course_id: courseId,
      }

      // only include user_id if selected by admin
      if (user?.role_id === 1 && form.user_id) {
        payload.user_id = form.user_id
      }

      const res = await lessonAPI.create(payload)
      onLessonAdded(res.data)
      onClose()
    } catch (err) {
      console.error("Error creating lesson:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} className="fixed z-50 inset-0 overflow-y-auto">
      {/* Backdrop with blur and gray */}
      <div className="flex items-center justify-center min-h-screen px-4 backdrop-blur-sm bg-gray-800/20">
        <Dialog.Panel className="bg-white/80 backdrop-blur-lg border border-white/50 rounded-2xl shadow-xl w-full max-w-md p-6">
          <div className="flex justify-between items-center mb-4">
            <Dialog.Title className="text-xl font-bold text-gray-800">Add New Lesson</Dialog.Title>
            <button onClick={onClose}>
              <X className="w-5 h-5 text-gray-600 hover:text-red-600" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="title"
              placeholder="Lesson title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />

            {user?.role_id === 1 && (
              <select
                name="user_id"
                value={form.user_id}
                onChange={handleChange}
                className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="">-- Select Instructor --</option>
                {instructors.map((instructor) => (
                  <option key={instructor.id} value={instructor.id}>
                    {instructor.name} ({instructor.email})
                  </option>
                ))}
              </select>
            )}

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-100 text-gray-700 px-5 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-lg font-medium hover:shadow-lg transition"
              >
                {loading ? "Saving..." : "Add Lesson"}
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}

export default AddLessonModal
