"use client"
import { useState, useEffect, useContext } from "react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { 
  Users, BookOpen, TrendingUp, Clock, Award, MessageSquare, 
  Plus, Eye, Star, FileText, CheckCircle, Calendar
} from "lucide-react"
import Chart from "react-apexcharts"
import { AuthContext } from "../../context/AuthContext"
import { 
  courseAPI, userAPI, examAPI, ratingAPI , lessonAPI,
  instructorAPI
} from "../../api"

const DashboardInstructor = () => {
  const { user } = useContext(AuthContext)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
  totalStudents: 0,
  totalCourses: 0,
  averageRating: "0.0",
  totalLessons: 0,
  completedLessons: 0,
  engagementRate: 0,
  totalExams: 0
})

  
  const [courses, setCourses] = useState([])
  const [recentStudents, setRecentStudents] = useState([])
const [ratingsData, setRatingsData] = useState([])

  // Ratings chart options
  const ratingsChartOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
      height: 350
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        endingShape: 'rounded'
      },
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: ['1 Star', '2 Stars', '3 Stars', '4 Stars', '5 Stars'],
    },
    yaxis: {
      title: {
        text: 'Number of Ratings'
      }
    },
    fill: {
      opacity: 1
    },
    colors: ['#3B82F6'],
    tooltip: {
      y: {
        formatter: function (val) {
          return val + " ratings"
        }
      }
    }
  }


const fetchDashboardData = async (user) => {
  try {
    // Use the existing instructor stats API
    const res = await instructorAPI.getStats();
    const stats = res.data;

    console.log("📊 Instructor Stats API:", stats);

    return {
      totalStudents: stats.totalStudents || 0,
      totalCourses: stats.totalCourses || 0,
      averageRating: stats.average_rating?.toFixed(1) || "0.0",
      totalLessons: stats.totalLessons || 0,
      completedLessons: Math.floor(
        (stats.totalLessons || 0) * (stats.completion_rate / 100 || 0.7)
      ),
      engagementRate: Math.min(
        100,
        (stats.totalStudents || 0) * 2 + (stats.totalCourses || 0) * 5
      ),
      ratingsHistogram: stats.ratingHistogram || [0, 0, 0, 0, 0],
      totalExams: stats.totalExams || 0,
      courses: stats.coursesList || [],
      students: stats.studentsList || [],
    };
  } catch (error) {
    console.error("Error fetching instructor stats:", error);
    return {
      totalStudents: 0,
      totalCourses: 0,
      averageRating: "0.0",
      totalLessons: 0,
      completedLessons: 0,
      engagementRate: 0,
      ratingsHistogram: [0, 0, 0, 0, 0],
      totalExams: 0,
      courses: [],
      students: []
    };
  }
};



useEffect(() => {
  const init = async () => {
    try {
      setLoading(true);
      const data = await fetchDashboardData(user);

      setStats((prev) => ({
        ...prev,
        totalStudents: data.totalStudents,
        totalCourses: data.totalCourses,
        averageRating: data.averageRating,
        totalLessons: data.totalLessons,
        completedLessons: data.completedLessons,
        engagementRate: data.engagementRate,
        totalExams: data.totalExams,
      }));

      setCourses(data.courses);

      setRatingsData([
        {
          name: "Ratings",
          data: data.ratingsHistogram,
        },
      ]);

      const students = data.students.slice(0, 5).map((student) => ({
        id: student.id,
        name: student.name,
        course: data.courses[0]?.title || "LSL Course",
        progress: Math.floor(Math.random() * 50) + 50,
      }));
      setRecentStudents(students);
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (user) init();
}, [user]);



  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 mt-15">
      <div className="pt-16 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="mb-6 md:mb-8"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                  Welcome back, {user?.name || "Instructor"}!
                </h1>
                <p className="text-blue-100 text-base md:text-lg">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500 rounded-full opacity-20"></div>
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500 rounded-full opacity-20"></div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 md:mb-8">
            {/* Total Students */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-medium text-gray-500">
                  Across {stats.totalCourses} courses
                </span>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <p className="text-xl font-bold text-gray-800 mb-1">{stats.totalStudents}</p>
                <p className="text-xs text-gray-500">Students enrolled</p>
              </div>
            </motion.div>

            {/* Your Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-medium text-gray-500">
                  {courses.reduce((sum, c) => sum + (c.lessons_count || 0), 0)} total lessons
                </span>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-medium">Your Courses</p>
                <p className="text-xl font-bold text-gray-800 mb-1">{stats.totalCourses}</p>
                <p className="text-xs text-gray-500">Courses you teach</p>
              </div>
            </motion.div>

            {/* Avg Rating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center">
                  <Star className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-medium text-gray-500">
                  Based on student feedback
                </span>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg Rating</p>
                <p className="text-xl font-bold text-gray-800 mb-1">{stats.averageRating}⭐</p>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.round(stats.averageRating) 
                          ? 'text-yellow-500 fill-yellow-500' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Upcoming Exams */}
      {/* Upcoming Exams - Fixed Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-500">
              Created by you
            </span>
          </div>
          <div>
            <p className="text-gray-600 text-sm font-medium">Total Exams</p>
            <p className="text-xl font-bold text-gray-800 mb-1">{stats.totalExams}</p>
            <p className="text-xs text-gray-500">Exams to administer</p>
          </div>
        </motion.div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* My Courses Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg md:text-xl font-bold text-gray-800">My Courses</h3>
                <Link 
                  to="/instructor/courses" 
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                >
                  View all <span className="ml-1">→</span>
                </Link>
              </div>
              <div className="space-y-4">
                {courses.length > 0 ? (
                 courses.slice(0, 5).map(course => (
                    <div 
                      key={course.id} 
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow flex items-center"
                    >
                      <div className="bg-blue-100 p-3 rounded-lg mr-4">
                        <BookOpen className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-800">{course.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {course.lessons_count || 0} lessons • {course.students_count || 0} students
                        </p>
                      </div>
                      <Link
                        to={`/instructor/courses/${course.id}`}
                        className="ml-4 text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="h-5 w-5" />
                      </Link>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No courses found
                  </div>
                )}
              </div>
              <Link
                to="/instructor/course-builder"
                className="mt-4 flex items-center text-blue-600 hover:text-blue-700 font-medium"
              >
                <Plus className="h-4 w-4 mr-1" />
                Create New Course
              </Link>
            </motion.div>

            {/* Recent Students */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg md:text-xl font-bold text-gray-800">Recent Students</h3>
                <Link 
                  to="/instructor/students" 
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                >
                  View all <span className="ml-1">→</span>
                </Link>
              </div>
              <div className="space-y-4">
                {recentStudents.length > 0 ? (
                  recentStudents.map((student, index) => (
                    <div key={index} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="relative h-10 w-10 rounded-full bg-gray-200 mr-4 overflow-hidden flex items-center justify-center">
                        <span className="text-gray-600 font-medium">
                          {student.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-medium text-gray-800">{student.name}</h4>
                        <p className="text-xs text-gray-500">{student.course}</p>
                      </div>
                      <div className="w-24">
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div 
                            className="h-2 rounded-full bg-green-500" 
                            style={{ width: `${student.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 text-right mt-1">{student.progress}%</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No students found
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Ratings Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg md:text-xl font-bold text-gray-800">Student Ratings</h3>
              <Link 
                to="/instructor/ratings" 
                className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
              >
                View details <span className="ml-1">→</span>
              </Link>
            </div>
            <div className="h-80">
              <Chart
                options={ratingsChartOptions}
                series={ratingsData}
                type="bar"
                height="100%"
              />
            </div>
            <div className="mt-4 flex items-center justify-center space-x-4">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 mr-1" />
                <span className="text-gray-700 font-medium">{stats.averageRating} average</span>
              </div>
              <div className="text-gray-500">
                {ratingsData[0]?.data.reduce((a, b) => a + b, 0) || 0} total ratings
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
          >
            <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* My Exams */}
              <Link to="/instructor/exams-instructor" className="group block">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-500 p-5 rounded-lg text-white cursor-pointer hover:shadow-md transition-all h-full">
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">My Exams</h4>
                      <p className="text-sm opacity-90 mt-1">View and manage exams</p>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Exam Grades */}
              <Link to="/instructor/exam-grades" className="group block">
                <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-5 rounded-lg text-white cursor-pointer hover:shadow-md transition-all h-full">
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Exam Grades</h4>
                      <p className="text-sm opacity-90 mt-1">Review student grades</p>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Student Progress */}
              <Link to="/instructor/students" className="group block">
                <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-5 rounded-lg text-white cursor-pointer hover:shadow-md transition-all h-full">
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Student Progress</h4>
                      <p className="text-sm opacity-90 mt-1">Track student performance</p>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Announcements */}
              <Link to="/instructor/announcements" className="group block">
                <div className="bg-gradient-to-r from-orange-600 to-red-500 p-5 rounded-lg text-white cursor-pointer hover:shadow-md transition-all h-full">
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <MessageSquare className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Announcements</h4>
                      <p className="text-sm opacity-90 mt-1">Create announcements</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DashboardInstructor