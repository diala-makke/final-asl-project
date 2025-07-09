import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext" // adjust path

import StreakTracker from "../../components/common/StreakTracker"
import CourseUnits from "../../components/common/CourseUnits"
import CurrentChapters from "../../components/common/CurrentChapters"
import WeeklyGoal from "../../components/common/WeeklyGoal"
import UserStats from "../../components/common/UserStats"
import BottomNavigation from "../../components/common/BottomNavigation"
import NavbarStudent from "../../components/studentComponent/NavbarStudent"

const DashboardStudent = () => {
  const { user } = useContext(AuthContext)

  // Use user from context, or fallback defaults
  const userName = user?.name || ""
  const userLevel = user?.level || "Beginner"
  const loadingUser = user === null // user null means loading or not logged in

  const currentStreak = 3

  const userProgress = {
    totalXP: 1250,
    weeklyGoal: 5,
    completedThisWeek: 3,
    currentUnit: 1,
    currentChapter: 2,
  }

  const weekDays = [
    { day: "Su", date: 15, completed: false },
    { day: "Mo", date: 16, completed: true },
    { day: "Tu", date: 17, completed: true },
    { day: "We", date: 18, completed: true },
    { day: "Th", date: 19, completed: false },
    { day: "Fr", date: 20, completed: false },
    { day: "Sa", date: 21, completed: false },
  ]

  const courseUnits = [
    {
      id: 1,
      title: "Introduction to LSL",
      subtitle: "Basic foundations",
      chapters: 15,
      completed: 2,
      locked: false,
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 2,
      title: "Basic Greetings",
      subtitle: "Essential daily signs",
      chapters: 12,
      completed: 0,
      locked: false,
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 3,
      title: "Family & Relationships",
      subtitle: "Personal connections",
      chapters: 18,
      completed: 0,
      locked: true,
      color: "from-blue-400 to-cyan-500",
    },
    {
      id: 4,
      title: "Daily Activities",
      subtitle: "Common actions",
      chapters: 20,
      completed: 0,
      locked: true,
      color: "from-purple-400 to-pink-500",
    },
  ]

  const currentChapters = [
    {
      id: 1,
      title: "Hello and Welcome",
      subtitle: "Basic greeting signs",
      lessons: 5,
      completed: 3,
      current: false,
    },
    {
      id: 2,
      title: "Introducing Yourself",
      subtitle: "Personal information signs",
      lessons: 6,
      completed: 0,
      current: true,
    },
    {
      id: 3,
      title: "Basic Courtesy",
      subtitle: "Please, thank you, sorry",
      lessons: 4,
      completed: 0,
      current: false,
    },
  ]

  const handleContinueLearning = () => {
    console.log("Continue learning clicked")
  }

  const handleUnitClick = (unit) => {
    console.log("Unit clicked:", unit)
  }

  const handleChapterClick = (chapter) => {
    console.log("Chapter clicked:", chapter)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pb-20">
      <NavbarStudent />

      <div className="pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <h1 className="text-xl font-bold px-6 pt-6">
                {loadingUser
                  ? "Loading your data..."
                  : `Welcome back, ${userName}!`}
              </h1>

              {/* Course Units */}
              <CourseUnits userLevel={userLevel} units={courseUnits} onUnitClick={handleUnitClick} />

              {/* Current Chapters */}
              <CurrentChapters chapters={currentChapters} onChapterClick={handleChapterClick} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Weekly Goal */}
              <WeeklyGoal completed={userProgress.completedThisWeek} goal={userProgress.weeklyGoal} />

              {/* Streak Tracker */}
              <StreakTracker
                currentStreak={currentStreak}
                weekDays={weekDays}
                onContinueLearning={handleContinueLearning}
              />

              {/* User Stats */}
              <UserStats
                userLevel={userLevel}
                unitsCompleted={0}
                totalUnits={4}
                studyTime="2.5h"
                totalXP={userProgress.totalXP}
              />
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default DashboardStudent
