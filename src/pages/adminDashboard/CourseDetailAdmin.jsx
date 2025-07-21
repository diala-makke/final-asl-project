"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { 
  ArrowLeft,
  BookOpen,
  Edit,
  Users,
  Clock,
  Video,
  Eye,
  EyeOff,
  Save,
  X,
  CheckCircle,
  PlayCircle,
  ChevronRight,
  Plus,
  Trash2,
  Star
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"
import AddLessonModal from "./AddLessonModal"

import { courseAPI, lessonAPI } from "../../api"

const CourseDetailAdmin = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    price: 0,
    is_paid: false,
    status: "published",
  })

  const [showAddLessonModal, setShowAddLessonModal] = useState(false)

const handleLessonAdded = (newLesson) => {
  setLessons(prev => [...prev, newLesson])
}

  const fetchLessons = async () => {
  try {
    const response = await lessonAPI.getByCourse(courseId);
    const fetchedLessons = response.data || [];

    setLessons(fetchedLessons);

    const totalDuration = fetchedLessons.reduce((sum, lesson) => {
      return sum + (lesson.duration_minutes || 0);
    }, 0);

    // Update course duration for display
    setCourse(prev => ({
      ...prev,
      duration: totalDuration
    }));
  } catch (error) {
    console.error("Error fetching lessons:", error);
  }
};

  // Format duration in minutes to "Xh Ymin" format
  const formatDuration = (minutes) => {
    if (minutes === null || minutes === undefined) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

  // Fetch course data and lessons
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        const response = await courseAPI.getById(courseId)
        const courseData = response.data

        setCourse(courseData)
        setEditForm({
          title: courseData.title,
          description: courseData.description,
          price: courseData.price,
          is_paid: courseData.is_paid,
          status: courseData.status,
        })
        
        // Fetch lessons
        await fetchLessons()
      } catch (error) {
        console.error("Error fetching course:", error)
        navigate("/admin/course-admin")
      } finally {
        setLoading(false)
      }
    }

    if (courseId) {
      fetchCourse()
    }
  }, [courseId, navigate])

  const handleEditToggle = () => {
    setIsEditing(!isEditing)
    if (isEditing) {
      // Reset form if canceling
      setEditForm({
        title: course.title,
        description: course.description,
        price: course.price,
        is_paid: course.is_paid,
        status: course.status,
      })
    }
  }

  const handleSaveChanges = async () => {
    try {
      setLoading(true)
      await courseAPI.update(course.id, editForm)
      setCourse({
        ...course,
        ...editForm,
        updated_at: new Date().toISOString(),
      })
      setIsEditing(false)
    } catch (error) {
      console.error("Error updating course:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusToggle = async () => {
    try {
      setLoading(true)
      const newStatus = course.status === "published" ? "draft" : "published"
      await courseAPI.update(course.id, { status: newStatus })
      setCourse({
        ...course,
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
    } catch (error) {
      console.error("Error updating course status:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteLesson = async (lessonId, e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this lesson?")) {
      try {
        await lessonAPI.delete(lessonId)
        fetchLessons() // Refresh the lessons list
      } catch (error) {
        console.error("Error deleting lesson:", error)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Course not found</h1>
          <button
            onClick={() => navigate("/admin/course-admin")}
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Courses</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarAdmin />

      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <button 
              onClick={() => navigate("/admin/course-admin")}
              className="hover:text-purple-600 transition-colors"
            >
              Courses
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-800 font-medium">{course.title}</span>
          </div>

          {/* Course Header */}
          <div className="bg-orange-100 p-4 rounded-xl mb-6">
            <div className="flex justify-between items-center">
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="text-xl font-semibold bg-transparent border-b-2 border-orange-500 focus:outline-none w-full"
                />
              ) : (
                <h2 className="text-xl font-semibold text-orange-800">{course.title}</h2>
              )}
              
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  course.status === "published" 
                    ? "bg-green-100 text-green-800" 
                    : "bg-yellow-100 text-yellow-800"
                }`}>
                  {course.status}
                </span>
                
                <button
                  onClick={handleStatusToggle}
                  className={`p-1 rounded-lg ${
                    course.status === "published" 
                      ? "text-green-600 hover:bg-green-100" 
                      : "text-yellow-600 hover:bg-yellow-100"
                  }`}
                >
                  {course.status === "published" ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                
                {isEditing ? (
                  <>
                    <button 
                      onClick={handleSaveChanges}
                      className="p-1 text-green-600 hover:bg-green-100 rounded-lg"
                    >
                      <Save size={18} />
                    </button>
                    <button 
                      onClick={handleEditToggle}
                      className="p-1 text-red-600 hover:bg-red-100 rounded-lg"
                    >
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={handleEditToggle}
                    className="p-1 text-blue-600 hover:bg-blue-100 rounded-lg"
                  >
                    <Edit size={18} />
                  </button>
                )}
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center text-gray-700">
                  <Users className="h-4 w-4 mr-1" />
                  {course.students} students
                </span>
                <span className="flex items-center text-gray-700">
                  <Star className="h-4 w-4 mr-1 text-yellow-400 fill-yellow-400" />
                  {course.rating}
                </span>
                <span className="flex items-center text-gray-700">
                  <Clock className="h-4 w-4 mr-1" />
                  {formatDuration(course.duration)}
                </span>
              </div>
              
              <div className="text-sm font-medium text-gray-700">
                Created: {new Date(course.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Course Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
            <div className="border-b border-gray-200 px-6 py-4 bg-gray-50 flex justify-between items-center">
              <h3 className="font-semibold text-gray-800 flex items-center">
                <BookOpen className="h-5 w-5 mr-2 text-purple-600" />
                Course Content ({lessons.length} lessons)
              </h3>
              <button
              onClick={() => setShowAddLessonModal(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center text-sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Lesson
            </button>

            </div>
            
            <div className="divide-y divide-gray-200">
              {lessons.length > 0 ? (
                lessons.map((lesson) => (
                  <div 
                    key={lesson.id} 
                    className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                   onClick={() => {
                      const firstVideo = lesson.videos?.[0]
                      if (firstVideo) {
                        navigate(`/admin/courses/${courseId}/lessons/${lesson.id}/video/${firstVideo.id}`)
                      } else {
                        navigate(`/admin/courses/${courseId}/lessons/${lesson.id}`)
                      }
                    }}

                  >
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-full bg-purple-100 text-purple-600">
                          
                          <PlayCircle className="h-5 w-5" />
                        </div>
                        
                        <h4 className="font-medium text-gray-800">
                          {lesson.title}
                        </h4>
                        
                      </div>
                          <div className="text-sm text-gray-500 pl-11">
                          Created by: {lesson.user?.name || `User #${lesson.user_id}`}
                        </div>

                      <div className="flex space-x-2">
                        <span className="text-sm text-gray-500 flex items-center">
                          {lesson.duration_minutes !== null && lesson.duration_minutes !== undefined && (
                            <span className="text-sm text-gray-500 flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {formatDuration(lesson.duration_minutes)}
                            </span>
                          )}
                        </span>
                        {/* <Link 
                          to={`/admin/courses/${courseId}/lessons/${lesson.id}/edit`}
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Edit className="h-4 w-4" />
                        </Link> */}
                        <button 
                          onClick={(e) => handleDeleteLesson(lesson.id, e)}
                          className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 pl-11 mb-2">
                      {lesson.description}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-gray-500">
                  No lessons found for this course
                </div>
              )}
            </div>
          </div>

          <AddLessonModal
            open={showAddLessonModal}
            onClose={() => setShowAddLessonModal(false)}
            courseId={courseId}
            onLessonAdded={handleLessonAdded}
          />

          {/* Back Button */}
          <div className="mt-8">
            <button
              onClick={() => navigate("/admin/course-admin")}
              className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Courses</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailAdmin