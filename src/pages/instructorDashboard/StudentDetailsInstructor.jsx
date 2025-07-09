"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowLeft,
  Mail,
  Calendar,
  Clock,
  BookOpen,
  Star,
  TrendingUp,
  Award,
  Target,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PlayCircle,
  FileText,
  Brain,
} from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"

const StudentDetailInstructor = () => {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true)
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockStudent = {
        id: studentId,
        name: "Ahmad Khalil",
        email: "ahmad.khalil@example.com",
        avatar: "/placeholder.svg?height=80&width=80",
        joinDate: "2024-01-10",
        lastActive: "2 hours ago",
        status: "active",
        totalProgress: 85,
        engagement: 92,
        timeSpent: 24.5,
        streak: 7,
        certificates: 1,

        // Course Progress
        enrolledCourses: [
          {
            id: 1,
            title: "Basic LSL Greetings",
            progress: 85,
            timeSpent: 18.5,
            lessonsCompleted: 17,
            totalLessons: 20,
            currentLesson: "Greeting Variations",
            quizScores: [95, 88, 92, 87],
            averageScore: 90.5,
            lastAccessed: "2 hours ago",
            strugglingAreas: ["Complex Greetings"],
            strengths: ["Basic Signs", "Finger Spelling"],
          },
          {
            id: 2,
            title: "Family Signs",
            progress: 60,
            timeSpent: 6.0,
            lessonsCompleted: 12,
            totalLessons: 20,
            currentLesson: "Extended Family",
            quizScores: [82, 78, 85],
            averageScore: 81.7,
            lastAccessed: "1 day ago",
            strugglingAreas: ["Extended Family Terms"],
            strengths: ["Basic Family Signs"],
          },
        ],

        // Weekly Progress Data
        weeklyProgress: [
          { day: "Mon", hours: 2.5, lessons: 3, quizScore: 88 },
          { day: "Tue", hours: 3.2, lessons: 4, quizScore: 92 },
          { day: "Wed", hours: 1.8, lessons: 2, quizScore: 85 },
          { day: "Thu", hours: 4.1, lessons: 5, quizScore: 95 },
          { day: "Fri", hours: 2.9, lessons: 3, quizScore: 87 },
          { day: "Sat", hours: 3.5, lessons: 4, quizScore: 90 },
          { day: "Sun", hours: 2.2, lessons: 2, quizScore: 89 },
        ],

        // Learning Analytics
        learningPatterns: {
          preferredStudyTime: "Evening (6-9 PM)",
          averageSessionLength: "45 minutes",
          mostActiveDay: "Thursday",
          learningStyle: "Visual + Practice",
          retentionRate: 87,
          consistencyScore: 92,
        },

        // Performance Metrics
        performanceMetrics: {
          comprehensionSpeed: 85,
          practiceAccuracy: 92,
          memoryRetention: 87,
          signFormation: 89,
          fingerSpelling: 94,
          conversationalSkills: 78,
        },

        // Recent Activity
        recentActivity: [
          {
            id: 1,
            type: "lesson_completed",
            title: "Completed: Basic Hello Signs",
            time: "2 hours ago",
            score: 95,
          },
          {
            id: 2,
            type: "quiz_taken",
            title: "Quiz: Greeting Variations",
            time: "3 hours ago",
            score: 87,
          },
          {
            id: 3,
            type: "practice_session",
            title: "Practice: Sign Formation",
            time: "1 day ago",
            duration: "25 minutes",
          },
          {
            id: 4,
            type: "milestone",
            title: "Achieved 7-day streak!",
            time: "2 days ago",
          },
        ],

        // Areas for Improvement
        improvementAreas: [
          {
            area: "Complex Greetings",
            currentScore: 65,
            targetScore: 85,
            recommendations: [
              "Practice complex greeting combinations daily",
              "Watch demonstration videos multiple times",
              "Use mirror practice for hand positioning",
            ],
          },
          {
            area: "Conversational Flow",
            currentScore: 72,
            targetScore: 85,
            recommendations: [
              "Practice greeting sequences",
              "Focus on smooth transitions between signs",
              "Record practice sessions for self-review",
            ],
          },
        ],

        // Achievements
        achievements: [
          {
            id: 1,
            title: "First Steps",
            description: "Completed first LSL lesson",
            earnedDate: "2024-01-10",
            icon: "🎯",
          },
          {
            id: 2,
            title: "Week Warrior",
            description: "Maintained 7-day learning streak",
            earnedDate: "2024-01-17",
            icon: "🔥",
          },
          {
            id: 3,
            title: "Quiz Master",
            description: "Scored 90+ on 5 consecutive quizzes",
            earnedDate: "2024-01-20",
            icon: "🏆",
          },
        ],
      }

      setStudent(mockStudent)
      setLoading(false)
    }

    fetchStudent()
  }, [studentId])

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "progress", label: "Course Progress", icon: BookOpen },
    { id: "analytics", label: "Learning Analytics", icon: Brain },
    { id: "performance", label: "Performance", icon: Target },
    { id: "activity", label: "Recent Activity", icon: Clock },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <NavbarInstructor />
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded-2xl mb-8"></div>
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-40 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <NavbarInstructor />
        <div className="pt-16 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Student not found</h2>
          <button
            onClick={() => navigate("/instructor/students")}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Back to Students
          </button>
        </div>
      </div>
    )
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-full">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{student.totalProgress}%</p>
              <p className="text-sm text-gray-600">Overall Progress</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{student.engagement}%</p>
              <p className="text-sm text-gray-600">Engagement</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-full">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{student.timeSpent}h</p>
              <p className="text-sm text-gray-600">Time Spent</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-100 rounded-full">
              <Award className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{student.streak}</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Weekly Learning Activity</h3>
        <div className="grid grid-cols-7 gap-4">
          {student.weeklyProgress.map((day, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-50 rounded-lg p-4 mb-2">
                <div className="text-sm font-medium text-gray-600 mb-2">{day.day}</div>
                <div className="space-y-2">
                  <div className="text-lg font-bold text-blue-600">{day.hours}h</div>
                  <div className="text-sm text-gray-600">{day.lessons} lessons</div>
                  <div className="text-sm font-medium text-green-600">{day.quizScore}%</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Areas for Improvement */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Areas for Improvement</h3>
        <div className="space-y-4">
          {student.improvementAreas.map((area, index) => (
            <div key={index} className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-800">{area.area}</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Current: {area.currentScore}%</span>
                  <span className="text-sm text-gray-400">→</span>
                  <span className="text-sm font-medium text-green-600">Target: {area.targetScore}%</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                <div
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full"
                  style={{ width: `${area.currentScore}%` }}
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-700">Recommendations:</p>
                {area.recommendations.map((rec, recIndex) => (
                  <p key={recIndex} className="text-sm text-gray-600">
                    • {rec}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderProgress = () => (
    <div className="space-y-6">
      {student.enrolledCourses.map((course) => (
        <div key={course.id} className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
              <p className="text-gray-600">
                {course.lessonsCompleted} of {course.totalLessons} lessons completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{course.progress}%</div>
              <div className="text-sm text-gray-600">Progress</div>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full"
              style={{ width: `${course.progress}%` }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Clock className="h-5 w-5 text-blue-600 mx-auto mb-1" />
              <div className="text-lg font-bold text-gray-800">{course.timeSpent}h</div>
              <div className="text-sm text-gray-600">Time Spent</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Star className="h-5 w-5 text-green-600 mx-auto mb-1" />
              <div className="text-lg font-bold text-gray-800">{course.averageScore.toFixed(1)}</div>
              <div className="text-sm text-gray-600">Avg Score</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <PlayCircle className="h-5 w-5 text-purple-600 mx-auto mb-1" />
              <div className="text-lg font-bold text-gray-800">{course.currentLesson}</div>
              <div className="text-sm text-gray-600">Current Lesson</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Strengths</h4>
              <div className="space-y-1">
                {course.strengths.map((strength, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700">{strength}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Areas to Focus</h4>
              <div className="space-y-1">
                {course.strugglingAreas.map((area, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      {/* Learning Patterns */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Learning Patterns</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Preferred Study Time</span>
              <span className="font-semibold text-blue-600">{student.learningPatterns.preferredStudyTime}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">Avg Session Length</span>
              <span className="font-semibold text-green-600">{student.learningPatterns.averageSessionLength}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <span className="text-gray-700">Most Active Day</span>
              <span className="font-semibold text-purple-600">{student.learningPatterns.mostActiveDay}</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <span className="text-gray-700">Learning Style</span>
              <span className="font-semibold text-orange-600">{student.learningPatterns.learningStyle}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
              <span className="text-gray-700">Retention Rate</span>
              <span className="font-semibold text-pink-600">{student.learningPatterns.retentionRate}%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
              <span className="text-gray-700">Consistency Score</span>
              <span className="font-semibold text-indigo-600">{student.learningPatterns.consistencyScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Skill Assessment</h3>
        <div className="space-y-4">
          {Object.entries(student.performanceMetrics).map(([skill, score]) => (
            <div key={skill} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 capitalize">{skill.replace(/([A-Z])/g, " $1").trim()}</span>
                <span className="font-semibold text-gray-800">{score}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    score >= 90
                      ? "bg-gradient-to-r from-green-500 to-emerald-500"
                      : score >= 80
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                        : score >= 70
                          ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                          : "bg-gradient-to-r from-red-500 to-pink-500"
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderActivity = () => (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {student.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full flex items-center justify-center">
                {activity.type === "lesson_completed" && <CheckCircle className="h-5 w-5 text-white" />}
                {activity.type === "quiz_taken" && <FileText className="h-5 w-5 text-white" />}
                {activity.type === "practice_session" && <PlayCircle className="h-5 w-5 text-white" />}
                {activity.type === "milestone" && <Award className="h-5 w-5 text-white" />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{activity.title}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{activity.time}</span>
                  {activity.score && <span className="text-green-600 font-medium">Score: {activity.score}%</span>}
                  {activity.duration && <span className="text-blue-600 font-medium">{activity.duration}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Achievements</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {student.achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
            >
              <div className="text-center">
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <h4 className="font-bold text-gray-800 mb-1">{achievement.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                <p className="text-xs text-gray-500">{achievement.earnedDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <NavbarInstructor />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <button
                onClick={() => navigate("/instructor/students")}
                className="p-2 hover:bg-white/50 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-800">Student Progress Detail</h1>
                <p className="text-gray-600">Comprehensive learning analytics and progress tracking</p>
              </div>
              <button
                onClick={() => navigate(`/instructor/chat?student=${studentId}`)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Message Student</span>
              </button>
            </div>

            {/* Student Info Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg">
              <div className="flex items-center space-x-6">
                <img
                  src={student.avatar || "/placeholder.svg"}
                  alt={student.name}
                  className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
                />
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-800">{student.name}</h2>
                  <div className="flex items-center space-x-4 text-gray-600 mt-2">
                    <div className="flex items-center space-x-1">
                      <Mail className="h-4 w-4" />
                      <span>{student.email}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {student.joinDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>Last active {student.lastActive}</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{student.totalProgress}%</div>
                  <div className="text-sm text-gray-600">Overall Progress</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50 mb-8">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-b-2 border-blue-600 text-blue-600"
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
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "overview" && renderOverview()}
            {activeTab === "progress" && renderProgress()}
            {activeTab === "analytics" && renderAnalytics()}
            {activeTab === "performance" && renderAnalytics()}
            {activeTab === "activity" && renderActivity()}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default StudentDetailInstructor
