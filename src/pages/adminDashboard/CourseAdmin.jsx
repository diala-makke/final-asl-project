

import { useState, useEffect } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import {
  BookOpen,
  Plus,
  Edit,
  Eye,
  Trash2,
  Search,
  Filter,
  Users,
  Clock,
  DollarSign,
  Star,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Video,
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"
import { courseAPI , levelAPI} from "../../api"


const CoursesAdmin = () => {
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [levels, setLevels] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [coursesPerPage] = useState(8)
  const [stats, setStats] = useState({
    totalCourses: 0,
    freeCourses: 0,
    paidCourses: 0,
    totalStudents: 0,
  })

const getLevelById = (levelId) => levels.find((level) => level.id === levelId);

const isCourseInPaidLevel = (course) => {
  const level = getLevelById(course.level_id);
  return level?.is_paid;
};

const getLevelPrice = (course) => {
  const level = getLevelById(course.level_id);
  return level?.price || 0;
};

const getLevelName = (levelId) => {
  const level = getLevelById(levelId);
  return level?.name || "Unknown";
};


  // Mock data - replace with actual API calls
useEffect(() => {
  const fetchData = async () => {
    try {
      const [coursesRes, levelsRes] = await Promise.all([
        courseAPI.getAll(),
        levelAPI.getAll()
      ]);

      const fetchedCourses = coursesRes.data;
      const fetchedLevels = levelsRes.data;
console.log("Levels fetched:", fetchedLevels);
console.log("Courses with invalid levels:", fetchedCourses.filter(c => !getLevelById(c.level_id)));

      setCourses(fetchedCourses);
      setLevels(fetchedLevels);

      // Calculate stats correctly based on level
      const freeCourses = fetchedCourses.filter((course) => {
        const level = fetchedLevels.find((l) => l.id === course.level_id);
        return level && !level.is_paid;
      }).length;

      const paidCourses = fetchedCourses.filter((course) => {
        const level = fetchedLevels.find((l) => l.id === course.level_id);
        return level && level.is_paid;
      }).length;

      const totalStudents = fetchedCourses.reduce((sum, course) => sum + (course.students || 0), 0);

      setStats({
        totalCourses: fetchedCourses.length,
        freeCourses,
        paidCourses,
        totalStudents,
      });

    } catch (err) {
      console.error("Failed to fetch data:", err);
    }
  };

  fetchData();
}, []);



  // Filter and search courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesLevel = selectedLevel === "" || course.level_id === Number.parseInt(selectedLevel)

    return matchesSearch && matchesLevel
  })

  // Sort courses by level and order
  const sortedCourses = filteredCourses.sort((a, b) => {
    if (a.level_id !== b.level_id) {
      return a.level_id - b.level_id
    }
    return a.order - b.order
  })

  // Pagination
  const indexOfLastCourse = currentPage * coursesPerPage
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage
  const currentCourses = sortedCourses.slice(indexOfFirstCourse, indexOfLastCourse)
  const totalPages = Math.ceil(sortedCourses.length / coursesPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const handleViewCourse = (courseId) => {
    navigate(`/admin/courses/${courseId}`);
  }

  const handleEditCourse = (courseId) => {
    navigate(`/admin/course/${courseId}/edit`)
  }

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))
        setCourses(courses.filter((course) => course.id !== courseId))
      } catch (err) {
        alert("Error deleting course: " + err.message)
      }
    }
  }



  const getLevelColor = (levelId) => {
    const colors = {
      1: "bg-green-100 text-green-800 border-green-200",
      2: "bg-blue-100 text-blue-800 border-blue-200",
      3: "bg-purple-100 text-purple-800 border-purple-200",
      4: "bg-red-100 text-red-800 border-red-200",
    }
    return colors[levelId] || "bg-gray-100 text-gray-800 border-gray-200"
  }

  const getStatusColor = (status) => {
    return status === "published"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-yellow-100 text-yellow-800 border-yellow-200"
  }

  const statCards = [
    {
      title: "Total Courses",
      value: stats.totalCourses,
      icon: BookOpen,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      title: "Free Courses",
      value: stats.freeCourses,
      icon: GraduationCap,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
    {
      title: "Paid Courses",
      value: stats.paidCourses,
      icon: DollarSign,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
    {
      title: "Total Students",
      value: stats.totalStudents.toLocaleString(),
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
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Course Management</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Manage all Lebanese Sign Language courses. View, edit, and organize your educational content.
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
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  />
                </div>

                {/* Level Filter */}
                <div className="relative min-w-[200px]">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  >
                    <option value="">All Levels</option>
                  {levels.map((level, index) => (
                      <option key={level?.id || `level-${index}`} value={level.id}>
                        {level.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/admin/courses")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Create New Course</span>
              </motion.button>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            <AnimatePresence>
              {currentCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Course Image */}
                  <div className="relative h-48 bg-gradient-to-br from-purple-400 to-pink-400">
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = "none"
                      }}
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(course.level_id)}`}
                      >
                       Level {getLevelName(course.level_id)}
                      </span>
                      {/* <span
                        className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(course.status)}`}
                      >
                        {course.status}
                      </span> */}
                    </div>
                <div className="absolute top-4 right-4">
                    {isCourseInPaidLevel(course) ? (
                      <span className="bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                       In Paid level :(${getLevelPrice(course)})
                      </span>
                    ) : (
                      <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                       In Free level
                      </span>
                    )}
                  </div>
                  </div>

                  {/* Course Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{course.description}</p>
                    {/* <p className="text-sm text-purple-600 font-medium mb-4">by {course.instructor}</p> */}

                    {/* Course Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {course.duration}
                      </div>
                      <div className="flex items-center">
                        <Video className="h-3 w-3 mr-1" />
                        {course.videos} videos
                      </div>
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {course.students} students
                      </div>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 mr-1 text-yellow-400" />
                        {course.rating}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleViewCourse(course.id)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleEditCourse(course.id)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteCourse(course.id)}
                        className="bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {sortedCourses.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No courses found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || selectedLevel
                  ? "Try adjusting your search or filters"
                  : "Get started by creating your first course"}
              </p>
              {!searchTerm && !selectedLevel && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate("/admin/course-builder")}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                >
                  <Plus className="h-5 w-5" />
                  <span>Create First Course</span>
                </motion.button>
              )}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-8">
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

export default CoursesAdmin
