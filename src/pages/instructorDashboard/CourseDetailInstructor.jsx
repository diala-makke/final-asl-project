
import { useState, useEffect , useContext} from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { 
  ArrowLeft,
  BookOpen,
  Edit,
  Users,
  Clock,
  Video,
  Save,
  X,
  PlayCircle,
  ChevronRight,
  Plus,
  Trash2,
  Star,
  BarChart2,
  Settings
} from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"
import { courseAPI, lessonAPI } from "../../api"
import AddLessonModal from "../adminDashboard/AddLessonModal"
import { AuthContext } from "../../context/AuthContext"


const CourseDetailInstructor = () => {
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
  })
  const [activeTab, setActiveTab] = useState("content")
  const [showAddLessonModal, setShowAddLessonModal] = useState(false)
  const { user } = useContext(AuthContext)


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

      setCourse(prev => ({
        ...prev,
        duration: totalDuration
      }));
    } catch (error) {
      console.error("Error fetching lessons:", error);
    }
  };

  const formatDuration = (minutes) => {
    if (minutes === null || minutes === undefined) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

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
        })
        
        await fetchLessons()
      } catch (error) {
        console.error("Error fetching course:", error)
        navigate("/instructor/courses")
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
      setEditForm({
        title: course.title,
        description: course.description,
        price: course.price,
        is_paid: course.is_paid,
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

 const handleDeleteLesson = async (lessonId, e) => {
    e.stopPropagation(); // prevent card click navigation

  const lesson = lessons.find((l) => l.id === lessonId);

  //  Prevent if not the creator
  const isCreator = lesson?.user_id === user?.id || lesson?.user?.id === user?.id;
  if (!isCreator) {
    alert("You don't have permission to delete this lesson.");
    return;
  }

  if (window.confirm("Are you sure you want to delete this lesson?")) {
    try {
      await lessonAPI.delete(lessonId);
      setLessons(lessons.filter((lesson) => lesson.id !== lessonId));
    } catch (err) {
      alert("Error deleting lesson: " + err.message);
    }
  }
};



  const tabs = [
    { id: "content", label: "Content", icon: BookOpen },
    // { id: "students", label: "Students", icon: Users },
    // { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Course not found</h1>
          <button
            onClick={() => navigate("/instructor/courses")}
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Courses</span>
          </button>
        </div>
      </div>
    )
  }

  const renderContentTab = () => (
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
                  navigate(`/instructor/courses/${courseId}/lessons/${lesson.id}/video/${firstVideo.id}`)
                } else {
                  navigate(`/instructor/courses/${courseId}/lessons/${lesson.id}`)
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

                <div className="flex space-x-2">
                  {lesson.duration_minutes !== null && lesson.duration_minutes !== undefined && (
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {formatDuration(lesson.duration_minutes)}
                    </span>
                  )}
              {(lesson.user_id === user?.id || lesson.user?.id === user?.id) && (
                <button 
                  onClick={(e) => handleDeleteLesson(lesson.id, e)}
                  className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}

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
  )

  // const renderStudentsTab = () => (
  //   <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
  //     <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
  //       <Users className="h-5 w-5 mr-2 text-purple-600" />
  //       Students Enrolled ({course.students || 0})
  //     </h3>
  //     <div className="text-gray-600">
  //       Student management features coming soon...
  //     </div>
  //   </div>
  // )

  // const renderAnalyticsTab = () => (
  //   <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
  //     <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
  //       <BarChart2 className="h-5 w-5 mr-2 text-purple-600" />
  //       Course Analytics
  //     </h3>
  //     <div className="text-gray-600">
  //       Analytics dashboard coming soon...
  //     </div>
  //   </div>
  // )

  const renderSettingsTab = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
        <Settings className="h-5 w-5 mr-2 text-purple-600" />
        Course Settings
      </h3>
      <div className="space-y-4">
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg"
                rows="4"
              />
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleSaveChanges}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700"
              >
                Save Changes
              </button>
              <button
                onClick={handleEditToggle}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <h4 className="font-medium text-gray-800">Course Information</h4>
            <p className="text-gray-700">{course.title}</p>
            <p className="text-gray-600 text-sm">{course.description}</p>
            <button
              onClick={handleEditToggle}
              className="text-purple-600 hover:text-purple-800 font-medium mt-2 flex items-center"
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit Course Details
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarInstructor />

      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <button 
              onClick={() => navigate("/instructor/courses")}
              className="hover:text-purple-600 transition-colors"
            >
              My Courses
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-800 font-medium">{course.title}</span>
          </div>

          {/* Course Header */}
          <div className="bg-purple-100 p-4 rounded-xl mb-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-purple-800">{course.title}</h2>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center text-gray-700">
                  <Users className="h-4 w-4 mr-1" />
                  {course.students || 0} students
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

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-b-2 border-purple-600 text-purple-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "content" && renderContentTab()}
          {/* {activeTab === "students" && renderStudentsTab()}
          {activeTab === "analytics" && renderAnalyticsTab()} */}
          {activeTab === "settings" && renderSettingsTab()}

          <AddLessonModal
            open={showAddLessonModal}
            onClose={() => setShowAddLessonModal(false)}
            courseId={courseId}
            onLessonAdded={handleLessonAdded}
          />

          {/* Back Button */}
          <div className="mt-8">
            <button
              onClick={() => navigate("/instructor/courses")}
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

export default CourseDetailInstructor