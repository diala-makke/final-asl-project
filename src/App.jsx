"use client"

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom"
import { useContext } from "react"
import { AuthContext, AuthProvider } from "./context/AuthContext"

import Navbar from "./components/common/Navbar"
import NavbarStudent from "./components/studentComponent/NavbarStudent"
import Footer from "./components/common/Footer"

import Home from "./pages/homepages/Home"
import About from "./pages/homepages/About"
import Learn from "./pages/homepages/Learn"
import Community from "./pages/homepages/Community"
import Signup from "./pages/homepages/Signup"
import Login from "./pages/homepages/Login"
import EntranceExam from "./pages/Exams/EntranceExam"
import DashboardStudent from "./pages/studentDashboard/DashboardStudent"
import LevelsStudent from "./pages/studentDashboard/LevelsStudent"
import LevelDetailStudent from "./pages/studentDashboard/LevelDetailStudent"
import CourseDetailStudent from "./pages/studentDashboard/CourseDetailStudent"
import LevelExam from "./pages/studentDashboard/LevelExam"
import Certificate from "./pages/studentDashboard/Certificate"
import ProtectedRoutes from "./components/common/ProtectedRoutes"

const AppContent = () => {
  const { user } = useContext(AuthContext)
  const location = useLocation()

  // Check if user is student based on role or role_id
  const isStudent = user?.role === "student" || user?.role_id === 3

  const isStudentRoute = location.pathname.startsWith("/student")

  // Show student navbar only on student routes when logged in as student
  const showStudentNavbar = isStudent && isStudentRoute

  // Show regular navbar on all pages except student routes
  const showRegularNavbar = !isStudentRoute

  // Show footer on all pages except student routes
  const showFooter = !isStudentRoute

  return (
    <div className="min-h-screen flex flex-col">
      {showStudentNavbar && <NavbarStudent />}
      {showRegularNavbar && <Navbar />}

      <div className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/community" element={<Community />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/entrance-exam" element={<EntranceExam />} />

          {/* Student Routes */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoutes>{isStudent ? <DashboardStudent /> : <Navigate to="/login" replace />}</ProtectedRoutes>
            }
          />
          <Route
            path="/student/levels"
            element={
              <ProtectedRoutes>{isStudent ? <LevelsStudent /> : <Navigate to="/login" replace />}</ProtectedRoutes>
            }
          />
          <Route
            path="/student/levels/:levelId"
            element={
              <ProtectedRoutes>{isStudent ? <LevelDetailStudent /> : <Navigate to="/login" replace />}</ProtectedRoutes>
            }
          />
          <Route
            path="/student/courses/:courseId"
            element={
              <ProtectedRoutes>
                {isStudent ? <CourseDetailStudent /> : <Navigate to="/login" replace />}
              </ProtectedRoutes>
            }
          />
          <Route
            path="/student/exam/:levelId"
            element={<ProtectedRoutes>{isStudent ? <LevelExam /> : <Navigate to="/login" replace />}</ProtectedRoutes>}
          />
          <Route
            path="/student/certificate/:levelId"
            element={
              <ProtectedRoutes>{isStudent ? <Certificate /> : <Navigate to="/login" replace />}</ProtectedRoutes>
            }
          />
        </Routes>
      </div>

      {showFooter && <Footer />}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  )
}

export default App
