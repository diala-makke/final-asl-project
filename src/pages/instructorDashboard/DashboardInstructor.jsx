"use client"

import { useState } from "react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Users, BookOpen, TrendingUp, Clock, Award, MessageSquare, Plus, Eye, Bell } from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"

const DashboardInstructor = () => {
  const [userName, setUserName] = useState("Dr. Sarah Ahmad") // This would come from user data

  // Mock instructor data
  const instructorStats = {
    totalStudents: 145,
    activeClasses: 8,
    completedLessons: 328,
    totalCourses: 12,
    averageRating: 4.8,
    pendingReviews: 5,
    monthlyEarnings: 2850,
    engagementRate: 87,
  }

  const upcomingClasses = [
    {
      id: 1,
      title: "Beginner LSL - Group A",
      time: "10:00 AM",
      date: "Today",
      students: 12,
      room: "Virtual Room 1",
      status: "upcoming",
    },
    {
      id: 2,
      title: "Intermediate LSL - Group B",
      time: "2:00 PM",
      date: "Today",
      students: 8,
      room: "Virtual Room 2",
      status: "upcoming",
    },
    {
      id: 3,
      title: "Advanced Conversation",
      time: "4:00 PM",
      date: "Tomorrow",
      students: 6,
      room: "Virtual Room 1",
      status: "scheduled",
    },
  ]

  const recentActivity = [
    {
      id: 1,
      type: "assignment",
      message: "New assignment submitted by Ahmad Khalil",
      time: "2 hours ago",
      icon: BookOpen,
    },
    {
      id: 2,
      type: "question",
      message: "Question posted in Beginner LSL forum",
      time: "4 hours ago",
      icon: MessageSquare,
    },
    {
      id: 3,
      type: "progress",
      message: "5 students completed Chapter 3",
      time: "6 hours ago",
      icon: TrendingUp,
    },
    {
      id: 4,
      type: "enrollment",
      message: "3 new students enrolled this week",
      time: "1 day ago",
      icon: Users,
    },
  ]

  const quickActions = [
    {
      title: "Create New Course",
      description: "Build a new LSL course",
      icon: Plus,
      link: "/instructor/course-builder",
      color: "from-green-600 to-emerald-500",
    },
    {
      title: "View All Courses",
      description: "Manage your courses",
      icon: BookOpen,
      link: "/instructor/courses",
      color: "from-blue-600 to-indigo-500",
    },
    {
      title: "Student Messages",
      description: "Check messages",
      icon: MessageSquare,
      link: "/instructor/chat",
      color: "from-purple-600 to-pink-500",
    },
    {
      title: "View Levels",
      description: "Browse all levels",
      icon: Eye,
      link: "/instructor/levels",
      color: "from-orange-600 to-red-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <NavbarInstructor />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Welcome back, {userName}!</h1>
                  <p className="text-blue-100 text-lg">Manage your LSL courses and inspire students to learn</p>
                </div>
                <div className="hidden md:block">
                  <div className="bg-white/20 backdrop-blur-lg rounded-xl p-4">
                    <Award className="h-12 w-12 text-yellow-300" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[
              {
                title: "Total Students",
                value: instructorStats.totalStudents,
                icon: Users,
                color: "from-blue-600 to-cyan-500",
                change: "+12 this month",
              },
              {
                title: "Active Courses",
                value: instructorStats.totalCourses,
                icon: BookOpen,
                color: "from-green-600 to-emerald-500",
                change: "+2 new courses",
              },
              {
                title: "Average Rating",
                value: `${instructorStats.averageRating}⭐`,
                icon: Award,
                color: "from-purple-600 to-pink-500",
                change: "Excellent feedback",
              },
              {
                title: "Engagement Rate",
                value: `${instructorStats.engagementRate}%`,
                icon: TrendingUp,
                color: "from-orange-600 to-yellow-500",
                change: "+5% this week",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                  >
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</p>
                  <p className="text-xs text-green-600">{stat.change}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <Link key={index} to={action.link} className="group">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`bg-gradient-to-r ${action.color} p-6 rounded-xl text-white cursor-pointer hover:shadow-lg transition-all`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="bg-white/20 p-3 rounded-lg">
                            <action.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg">{action.title}</h4>
                            <p className="text-sm opacity-90">{action.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Upcoming Classes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Today's Schedule</h3>
                  <Link to="/instructor/classes" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    View all →
                  </Link>
                </div>
                <div className="space-y-4">
                  {upcomingClasses.map((classItem) => (
                    <motion.div
                      key={classItem.id}
                      whileHover={{ scale: 1.01 }}
                      className="p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-bold text-gray-800">{classItem.title}</h4>
                          <p className="text-gray-600 text-sm">{classItem.room}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <span className="text-sm text-blue-600 font-medium flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {classItem.time}
                            </span>
                            <span className="text-sm text-gray-500 flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {classItem.students} students
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              classItem.status === "upcoming"
                                ? "bg-green-100 text-green-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {classItem.date}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-gray-800">Recent Activity</h4>
                  <Bell className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <activity.icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800">{activity.message}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Performance Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-4">This Month</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Lessons Taught</span>
                    <span className="font-bold text-gray-800">28</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">New Reviews</span>
                    <span className="font-bold text-gray-800">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Course Completions</span>
                    <span className="font-bold text-gray-800">43</span>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Monthly Earnings</span>
                      <span className="font-bold text-green-600">${instructorStats.monthlyEarnings}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardInstructor
