import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../context/AuthContext"
import { levelAPI, courseAPI, lessonAPI, videoAPI } from "../../api"

import StreakTracker from "../../components/common/StreakTracker"
import CourseUnits from "../../components/common/CourseUnits"
import CurrentChapters from "../../components/common/CurrentChapters"
import WeeklyGoal from "../../components/common/WeeklyGoal"
import UserStats from "../../components/common/UserStats"
import NavbarStudent from "../../components/studentComponent/NavbarStudent"

const DashboardStudent = () => {
  const { user } = useContext(AuthContext)
  const [levels, setLevels] = useState([])
  const [courses, setCourses] = useState([])
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState({
    level: 0,
    courses: [],
    lessons: []
  })

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch all levels
        const levelsRes = await levelAPI.getAll()
        setLevels(levelsRes.data)

        // Fetch current level progress
        if (user?.current_level_id) {
          const levelProgressRes = await videoAPI.getLevelProgress(user.current_level_id)
          setProgress(prev => ({ ...prev, level: levelProgressRes.data.progress }))
          
          // Fetch courses for current level
          const coursesRes = await courseAPI.getCoursesByLevel(user.current_level_id)
          setCourses(coursesRes.data)
          
          // Fetch course progress for each course
          const courseIds = coursesRes.data.map(c => c.id)
          const coursesProgressRes = await videoAPI.getBatchCourseProgress(courseIds)
          setProgress(prev => ({ ...prev, courses: coursesProgressRes.data }))
          
          // Fetch lessons for current course using lessonAPI
          if (user?.current_course_id) {
            const lessonsRes = await lessonAPI.getByCourse(user.current_course_id)
            setLessons(lessonsRes.data)
            
            // Fetch lesson progress using videoAPI
            if (user.current_lesson_id) {
              const lessonProgressRes = await videoAPI.getLessonProgress(user.current_lesson_id)
              setProgress(prev => ({ ...prev, lessons: lessonProgressRes.data }))
            }
          }
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchDashboardData()
    }
  }, [user])

  // User data with fallbacks
  const userName = user?.name || ""
  const userLevel = user?.level || "Beginner"
  const loadingUser = user === null
  const currentStreak = user?.current_streak || 0

  // Process levels data for display
  const getLevelsWithStatus = () => {
    if (!levels.length || !user?.current_level_id) return []
    
    const currentIndex = levels.findIndex(l => l.id === user.current_level_id)
    return levels.map((level, index) => ({
      ...level,
      isCurrent: level.id === user.current_level_id,
      isLocked: index > currentIndex,
      progress: index === currentIndex ? progress.level : 
               index < currentIndex ? 100 : 0
    }))
  }

  // Process current course and lessons
  const getCurrentCourse = () => {
    return courses.find(c => c.id === user?.current_course_id) || courses[0]
  }

  const getCurrentLesson = () => {
    return lessons.find(l => l.id === user?.current_lesson_id) || lessons[0]
  }

  const getUpcomingLessons = () => {
    const currentLesson = getCurrentLesson()
    if (!currentLesson || !lessons.length) return []
    
    const currentIndex = lessons.findIndex(l => l.id === currentLesson.id)
    return lessons
      .slice(currentIndex, currentIndex + 4)
      .map((lesson, idx) => ({
        ...lesson,
        isCurrent: idx === 0,
        isLocked: idx > 0
      }))
  }

  // Sample data fallbacks (remove when API is fully connected)
  const weekDays = [
    { day: "Su", date: 15, completed: false },
    { day: "Mo", date: 16, completed: true },
    { day: "Tu", date: 17, completed: true },
    { day: "We", date: 18, completed: true },
    { day: "Th", date: 19, completed: false },
    { day: "Fr", date: 20, completed: false },
    { day: "Sa", date: 21, completed: false },
  ]

  const userProgress = {
    totalXP: user?.total_xp || 1250,
    weeklyGoal: user?.weekly_goal || 5,
    completedThisWeek: user?.completed_this_week || 3,
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-purple-700 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pb-20">
      <NavbarStudent />

      <div className="pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <h1 className="text-2xl font-bold px-6 pt-6 text-purple-900">
                {loadingUser ? "Loading your data..." : `Welcome back, ${userName}!`}
              </h1>

              {/* Level Progress Section */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-purple-800 mb-4">Your Learning Path</h3>
                <div className="space-y-4">
                  {getLevelsWithStatus().map((level) => (
                    <div key={level.id} className={`flex items-center p-3 rounded-lg ${level.isCurrent ? 'bg-purple-50 border border-purple-200' : ''}`}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 
                        ${level.isCurrent ? 'bg-purple-600 text-white' : 
                          level.isLocked ? 'bg-gray-200 text-gray-500' : 'bg-green-100 text-green-600'}`}>
                        {level.isLocked ? (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                          </svg>
                        ) : (
                          <span>{level.order}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-medium ${level.isCurrent ? 'text-purple-900' : 'text-gray-700'}`}>
                          {level.name}
                          {level.isCurrent && <span className="ml-2 text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Current</span>}
                        </h4>
                        {!level.isLocked && (
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                            <div 
                              className="bg-purple-600 h-2 rounded-full" 
                              style={{ width: `${level.progress}%` }}
                            ></div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Lesson Section */}
              {getCurrentLesson() && (
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="font-bold text-lg text-purple-800 mb-4">Continue Learning</h3>
                  <div className="mb-6">
                    <div className="flex items-start">
                      <div className="bg-purple-100 p-3 rounded-lg mr-4">
                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-purple-600">{getCurrentCourse()?.title || "Current Course"}</p>
                        <h4 className="font-bold text-lg">{getCurrentLesson().title}</h4>
                        <button className="mt-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                          Continue
                        </button>
                      </div>
                    </div>
                  </div>

                  <h4 className="font-medium text-gray-700 mb-3">Upcoming Lessons</h4>
                  <div className="space-y-3">
                    {getUpcomingLessons().map((lesson, index) => (
                      <div key={lesson.id} className={`flex items-center p-3 rounded-lg ${lesson.isCurrent ? 'bg-purple-50' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 
                          ${lesson.isCurrent ? 'bg-purple-600 text-white' : 
                            lesson.isLocked ? 'bg-gray-200 text-gray-500' : 'bg-green-100 text-green-600'}`}>
                          {lesson.isLocked ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                            </svg>
                          ) : (
                            <span>{index + 1}</span>
                          )}
                        </div>
                        <div>
                          <p className={`text-sm ${lesson.isLocked ? 'text-gray-500' : 'text-gray-700'}`}>{lesson.title}</p>
                          <p className="text-xs text-gray-400">{lesson.description || "Continue your learning journey"}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Course Units */}
              <CourseUnits 
                userLevel={userLevel} 
                units={courses.map(c => ({
                  id: c.id,
                  title: c.title,
                  subtitle: c.description,
                  chapters: c.total_lessons || 0,
                  completed: progress.courses.find(p => p.course_id === c.id)?.completed_lessons || 0,
                  locked: false, // You might want to add logic for locked courses
                  color: `from-${c.color || 'purple'}-400 to-${c.color || 'pink'}-500`
                }))} 
                onUnitClick={(unit) => console.log("Unit clicked:", unit)} 
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Weekly Goal */}
              <WeeklyGoal 
                completed={userProgress.completedThisWeek} 
                goal={userProgress.weeklyGoal} 
              />

              {/* Streak Tracker */}
              <StreakTracker
                currentStreak={currentStreak}
                weekDays={weekDays}
                onContinueLearning={() => console.log("Continue learning clicked")}
              />

              {/* User Stats */}
              <UserStats
                userLevel={userLevel}
                unitsCompleted={progress.courses.filter(c => c.is_completed).length}
                totalUnits={courses.length}
                studyTime={user?.total_study_time || "2.5h"}
                totalXP={userProgress.totalXP}
              />

              {/* Additional Widget */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-purple-800 mb-3">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors">
                    <span className="font-medium">Practice Vocabulary</span>
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path>
                    </svg>
                  </button>
                  <button className="w-full flex items-center justify-between p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
                    <span className="font-medium">Take a Quiz</span>
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardStudent