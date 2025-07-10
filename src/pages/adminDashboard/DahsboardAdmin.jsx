"use client"

import { useState, useEffect } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Link } from "react-router-dom"
import {
  Users,
  BookOpen,
  DollarSign,
  Eye,
  UserPlus,
  GraduationCap,
  Award,
  Clock,
  FileText,
  CheckCircle,
  BarChart3,
  Plus,
  Star,
  Activity,
} from "lucide-react"
import NavbarAdmin from "./NavbarAdmin"

const DashboardAdmin = () => {
  const [stats, setStats] = useState({})
  const [recentActivity, setRecentActivity] = useState([])
  const [examStats, setExamStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockStats = {
        totalUsers: 1247,
        totalCourses: 45,
        totalRevenue: 89750,
        monthlyGrowth: 12.5,
        activeStudents: 892,
        instructors: 23,
        completedCourses: 156,
        averageRating: 4.7,
        totalHours: 2340,
        certificatesIssued: 234,
      }

      const mockExamStats = {
        totalExams: 24,
        activeExams: 8,
        completedExams: 12,
        draftExams: 4,
        totalSubmissions: 456,
        averageScore: 78.5,
        multipleChoiceQuestions: 180,
        videoQuestions: 45,
        imageQuestions: 32,
        timedExams: 18,
      }

      const mockActivity = [
        {
          id: 1,
          type: "exam_submission",
          message: "Sarah Ahmed completed 'LSL Basic Greetings Assessment'",
          time: "2 minutes ago",
          icon: FileText,
          color: "text-blue-600",
        },
        {
          id: 2,
          type: "user_registration",
          message: "New student Ahmad Khalil registered",
          time: "15 minutes ago",
          icon: UserPlus,
          color: "text-green-600",
        },
        {
          id: 3,
          type: "course_completion",
          message: "Layla Mansour completed 'Family Signs in LSL'",
          time: "1 hour ago",
          icon: GraduationCap,
          color: "text-purple-600",
        },
        {
          id: 4,
          type: "exam_created",
          message: "Dr. Omar Hassan created new exam 'Daily Activities Quiz'",
          time: "2 hours ago",
          icon: Plus,
          color: "text-orange-600",
        },
        {
          id: 5,
          type: "course_enrollment",
          message: "15 students enrolled in 'Conversational LSL'",
          time: "3 hours ago",
          icon: BookOpen,
          color: "text-indigo-600",
        },
        {
          id: 6,
          type: "review_posted",
          message: "Fatima Ali left a 5-star review for 'LSL Grammar Fundamentals'",
          time: "4 hours ago",
          icon: Star,
          color: "text-yellow-600",
        },
      ]

      setStats(mockStats)
      setExamStats(mockExamStats)
      setRecentActivity(mockActivity)
      setLoading(false)
    }

    fetchDashboardData()
  }, [])

  const mainStats = [
    {
      title: "Total Users",
      value: stats.totalUsers?.toLocaleString(),
      icon: Users,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      change: "+8.2%",
      changeType: "increase",
    },
    {
      title: "Total Courses",
      value: stats.totalCourses,
      icon: BookOpen,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      change: "+3 new",
      changeType: "increase",
    },
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue?.toLocaleString()}`,
      icon: DollarSign,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      change: `+${stats.monthlyGrowth}%`,
      changeType: "increase",
    },
    {
      title: "Active Students",
      value: stats.activeStudents?.toLocaleString(),
      icon: GraduationCap,
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100",
      change: "+12.5%",
      changeType: "increase",
    },
  ]

  const examStatsCards = [
    {
      title: "Multiple Choice",
      value: examStats.multipleChoiceQuestions,
      icon: CheckCircle,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Video Questions",
      value: examStats.videoQuestions,
      icon: Eye,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Image Questions",
      value: examStats.imageQuestions,
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Timed Exams",
      value: examStats.timedExams,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  const quickActions = [
    {
      title: "Create New Exam",
      description: "Build a new LSL assessment",
      icon: Plus,
      color: "from-blue-500 to-blue-600",
      link: "/admin/exam-builder",
    },
    {
      title: "Manage Users",
      description: "View and manage all users",
      icon: Users,
      color: "from-green-500 to-green-600",
      link: "/admin/users",
    },
    {
      title: "Course Analytics",
      description: "View detailed course metrics",
      icon: BarChart3,
      color: "from-purple-500 to-purple-600",
      link: "/admin/analytics",
    },
    {
      title: "View All Exams",
      description: "Manage platform exams",
      icon: FileText,
      color: "from-orange-500 to-orange-600",
      link: "/admin/exams",
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <NavbarAdmin />
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-200 rounded-2xl"></div>
              <div className="h-96 bg-gray-200 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <NavbarAdmin />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
            <p className="text-xl text-gray-600">
              Welcome back! Here's what's happening with your Lebanese Sign Language platform.
            </p>
          </motion.div>

          {/* Main Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {mainStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-right">
                      <span
                        className={`text-sm font-medium ${
                          stat.changeType === "increase" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Exam Statistics Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Exam Overview</h2>
                <p className="text-gray-600">Platform-wide exam statistics and performance</p>
              </div>
              <Link
                to="/admin/exam-builder"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl font-medium hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Create Exam</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{examStats.totalExams}</p>
                <p className="text-sm text-gray-600">Total Exams</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{examStats.activeExams}</p>
                <p className="text-sm text-gray-600">Active Exams</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{examStats.totalSubmissions}</p>
                <p className="text-sm text-gray-600">Submissions</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{examStats.averageScore}%</p>
                <p className="text-sm text-gray-600">Avg Score</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {examStatsCards.map((card, index) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className={`${card.bgColor} rounded-xl p-4 text-center`}
                  >
                    <Icon className={`h-8 w-8 ${card.color} mx-auto mb-2`} />
                    <p className="text-lg font-bold text-gray-800">{card.value}</p>
                    <p className="text-xs text-gray-600">{card.title}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Link
                      key={action.title}
                      to={action.link}
                      className="group p-4 rounded-xl border border-gray-200 hover:border-transparent hover:shadow-lg transition-all"
                    >
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </Link>
                  )
                })}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Recent Activity</h2>
                <Activity className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon
                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <Icon className={`h-5 w-5 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800">{activity.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Link to="/admin/activity" className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                  View all activity →
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Additional Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{stats.totalHours?.toLocaleString()}</h3>
              <p className="text-gray-600">Total Learning Hours</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{stats.certificatesIssued}</h3>
              <p className="text-gray-600">Certificates Issued</p>
            </div>

            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{stats.averageRating}</h3>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DashboardAdmin
