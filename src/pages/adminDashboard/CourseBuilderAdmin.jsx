
import { BookOpen, Eye } from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"
import CourseBuilder from "../../components/common/CourseBuilder"

const CourseBuilderAdmin = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarAdmin/>
      <div className="pt-16">
        {/* Admin Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Course Management</h1>
                  <p className="text-gray-600">Create and manage LSL courses</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => (window.location.href = "/courses")}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all flex items-center"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View All Courses
                </button>
              </div>
            </div>
          </div>
        </div>

        <CourseBuilder userRole="admin" />
      </div>
    </div>
  )
}

export default CourseBuilderAdmin
