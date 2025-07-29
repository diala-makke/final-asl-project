"use client";

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext, AuthProvider } from "./context/AuthContext";

// Common Components
import Navbar from "./components/common/Navbar";
import NavbarStudent from "./components/studentComponent/NavbarStudent";
import NavbarInstructor from "./components/instructorComponent/NavbarInstructor";
import Footer from "./components/common/Footer";
import ProtectedRoutes from "./components/common/ProtectedRoutes";

// Public Pages
import Home from "./pages/homepages/Home";
import About from "./pages/homepages/About";
import Learn from "./pages/homepages/Learn";
import Community from "./pages/homepages/Community";
import Signup from "./pages/homepages/Signup";
import Login from "./pages/homepages/Login";
import EntranceExam from "./pages/Exams/EntranceExam";
import ForgotPassword from "./components/common/ForgetPassword";


// Student Pages
import DashboardStudent from "./pages/studentDashboard/DashboardStudent";
import LevelsStudent from "./pages/studentDashboard/LevelsStudent";
import LevelDetailStudent from "./pages/studentDashboard/LevelDetailStudent";
import CourseDetailStudent from "./pages/studentDashboard/CourseDetailStudent";
import LevelExam from "./pages/studentDashboard/LevelExam";
import Certificate from "./pages/studentDashboard/Certificate";
import ProfileStudent from "./components/studentComponent/ProfileStudent";
// import ChatStudent from "./pages/studentDashboard/ChatStudent";
import LessonsPage from "./pages/studentDashboard/LessonPage";

// Admin Pages
import NavbarAdmin from "./pages/adminDashboard/NavbarAdmin";
import UsersAdmin from "./pages/adminDashboard/UsersAdmin";
import CourseBuilderAdmin from "./pages/adminDashboard/CourseBuilderAdmin";
import AnnouncementsAdmin from "./pages/adminDashboard/AdminAnnoucement";
import CoursesAdmin from "./pages/adminDashboard/CourseAdmin";
import CourseDetailAdmin from "./pages/adminDashboard/CourseDetailAdmin";
import ExamBuilderAdmin from "./pages/adminDashboard/ExamBuilderAdmin";
import DashboardAdmin from "./pages/adminDashboard/DahsboardAdmin";
import ExamsAdmin from "./pages/adminDashboard/ExamsAdmin"


// Instructor Pages
import DashboardInstructor from "./pages/instructorDashboard/DashboardInstructor";
import AnnouncementInstructor from "./pages/instructorDashboard/AnnouncementInstructor";
import ChatInstructor from "./pages/instructorDashboard/ChatInstructor";
import ClassesInstructor from "./pages/instructorDashboard/ClassesInstructor";
import CoursesInstructor from "./pages/instructorDashboard/CoursesInstructor";
import CourseBuilderInstructor from "./pages/instructorDashboard/CourseBuilderInstructor";
import CourseDetailInstructor from "./pages/instructorDashboard/CourseDetailInstructor";
import LevelsInstructor from "./pages/instructorDashboard/Levels.Instructor";
import StudentsInstructor from "./pages/instructorDashboard/StudentsInstructor";
import StudentDetailsInstructor from "./pages/instructorDashboard/StudentDetailsInstructor";
import ProfileInstructor from "./pages/instructorDashboard/ProfileInstructor";
import ExamsInstructor from "./pages/instructorDashboard/ExamsInstructor"
import ExamBuilderInstructor from "./pages/instructorDashboard/ExamBuilderInstructor";
import CourseChaptersList from "./components/studentComponent/CourseLessonList";
import Payment from "./pages/Payment";
import ExamGradesInstructor from "./pages/instructorDashboard/ExamGradesInstructor";
import ExamSubmissionsAdmin from "./pages/adminDashboard/ExamSubmissionsAdmin";
import PaymentSuccess from "./components/common/PaymentSuccess";
import PaymentFailed from "./components/common/PaymenFailed";
import LessonDetailAdmin from "./pages/adminDashboard/LessonDetailAdmin";
import AdminRatingsPage from "./pages/adminDashboard/AdminRatingsPage";
import LessonDetailInstructor from "./pages/instructorDashboard/LessonDetailInstructor";
import InstructorRatingsPage from "./pages/instructorDashboard/InstructorRatingsPage";
import StudentProgressAdmin from "./pages/adminDashboard/StudentProgressAdmin";
import InstructorStudentProgress from "./pages/instructorDashboard/InstructorStudentProgress";
import AnnoucementsInstructorCreate from "./pages/instructorDashboard/AnnouncementsInstructorCreate";
import AnnouncementsStudent from "./pages/studentDashboard/AnnouncementsStudent";
import JobsAdmin from "./pages/adminDashboard/JobsAdmin";
import VerifyEmail from "./pages/VerifyEmail";






const AppContent = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const isStudent = user?.role === "student" || user?.role_id === 3;
  const isAdmin = user?.role === "admin" || user?.role_id === 1;
  const isInstructor = user?.role === "instructor" || user?.role_id === 2;

  const isStudentRoute = location.pathname.startsWith("/student");
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isInstructorRoute = location.pathname.startsWith("/instructor");

  const showStudentNavbar = isStudent && isStudentRoute;
  const showAdminNavbar = isAdmin && isAdminRoute;
  const showInstructorNavbar = isInstructor && isInstructorRoute;
  const showRegularNavbar = !isStudentRoute && !isAdminRoute && !isInstructorRoute;
  const showFooter = !isStudentRoute && !isAdminRoute && !isInstructorRoute;

  return (
    <div className="min-h-screen flex flex-col">
      {showStudentNavbar && <NavbarStudent />}
      {showAdminNavbar && <NavbarAdmin />}
      {showInstructorNavbar && <NavbarInstructor />}
      {showRegularNavbar && <Navbar />}

      <div className="flex-grow">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/community" element={<Community />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/entrance-exam" element={<EntranceExam />} />
          <Route path="/forgot-pass" element={<ForgotPassword />} />
          <Route path="/student/payment-success" element={<PaymentSuccess />} />
          <Route path="/student/payment-failed" element={<PaymentFailed />} />
          <Route path="/verify-email" element={<VerifyEmail />} />

          

          {/* Student */}
          <Route path="/student/dashboard" element={<ProtectedRoutes allowedRoles={["student"]}><DashboardStudent /></ProtectedRoutes>} />
          <Route path="/student/profile" element={<ProtectedRoutes allowedRoles={["student"]}><ProfileStudent /></ProtectedRoutes>} />
          <Route path="/student/announcements" element={<ProtectedRoutes allowedRoles={["student"]}><AnnouncementsStudent /></ProtectedRoutes>} />
          {/* <Route path="/student/chat" element={<ProtectedRoutes allowedRoles={["student"]}><ChatStudent /></ProtectedRoutes>} /> */}
          <Route path="/student/levels" element={<ProtectedRoutes allowedRoles={["student"]}><LevelsStudent /></ProtectedRoutes>} />
          <Route path="/student/levels/:levelId" element={<ProtectedRoutes allowedRoles={["student"]}><LevelDetailStudent /></ProtectedRoutes>} />
          <Route  path="/student/levels/:levelId/courses/:courseId" element={<ProtectedRoutes allowedRoles={["student"]}><CourseDetailStudent /></ProtectedRoutes>} />
          <Route  path="/student/courses/:courseId/lessons/:lessonId/video/:videoId" element={<ProtectedRoutes allowedRoles={["student"]}><LessonsPage /></ProtectedRoutes>} />
          <Route path="/student/levels/:levelId/exam" element={<LevelExam />} />
          <Route
            path="/student/certificate/:userId"
            element={
              <ProtectedRoutes allowedRoles={["student"]}>
                <Certificate />
              </ProtectedRoutes>
            }
          />
         <Route path="/student/chapterlist" element={<ProtectedRoutes allowedRoles={["student"]}><CourseChaptersList /></ProtectedRoutes>} />
         <Route path="/student/payment" element={<Payment />} /> 

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoutes allowedRoles={["admin"]}><DashboardAdmin /></ProtectedRoutes>} />
          <Route path="/admin/users" element={<ProtectedRoutes allowedRoles={["admin"]}><UsersAdmin /></ProtectedRoutes>} />
          <Route path="/admin/courses" element={<ProtectedRoutes allowedRoles={["admin"]}><CourseBuilderAdmin /></ProtectedRoutes>} />
          <Route path="/admin/announcements" element={<ProtectedRoutes allowedRoles={["admin"]}><AnnouncementsAdmin /></ProtectedRoutes>} />
          <Route path="/admin/courses/:courseId" element={<ProtectedRoutes allowedRoles={["admin"]}><CourseDetailAdmin /></ProtectedRoutes>} />       
             <Route path="/admin/course-admin" element={<ProtectedRoutes allowedRoles={["admin"]}><CoursesAdmin /></ProtectedRoutes>} />
          <Route path="/admin/exams-admin" element={<ProtectedRoutes allowedRoles={["admin"]}><ExamBuilderAdmin role="admin" /></ProtectedRoutes>} />
          <Route path="/admin/exams" element={<ProtectedRoutes allowedRoles={["admin"]}><ExamsAdmin /></ProtectedRoutes>} />
          <Route
            path="/admin/exam-submissions"
            element={
              <ProtectedRoutes allowedRoles={["admin"]}>
                <ExamSubmissionsAdmin />
              </ProtectedRoutes>
            }
          />
            <Route 
            path="/admin/courses/:courseId/lessons/:lessonId/video/:videoId" 
            element={
              <ProtectedRoutes allowedRoles={["admin"]}>
                <LessonDetailAdmin />
              </ProtectedRoutes>
            }
          />

          {/* WHEN THERE IS NO VIDEO / VIDEO IS MISSING  */}
          <Route 
            path="/admin/courses/:courseId/lessons/:lessonId" 
            element={
              <ProtectedRoutes allowedRoles={["admin"]}>
                <LessonDetailAdmin />
              </ProtectedRoutes>
            }
          />
      <Route 
        path="/admin/ratings" 
        element={
          <ProtectedRoutes allowedRoles={["admin"]}>
            <AdminRatingsPage />
          </ProtectedRoutes>
        }
      />
      <Route 
        path="/admin/job-applications" 
        element={
          <ProtectedRoutes allowedRoles={["admin"]}>
            <JobsAdmin />
          </ProtectedRoutes>
        }
      />

        <Route 
          path="/admin/student-progress" 
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <StudentProgressAdmin />
            </ProtectedRoutes>
          }
        /><Route path="/verify-email" element={<VerifyEmail />} />

          {/* Instructor */}
          <Route path="/instructor/dashboard" element={<ProtectedRoutes allowedRoles={["instructor"]}><DashboardInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/announcements" element={<ProtectedRoutes allowedRoles={["instructor"]}><AnnouncementInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/chat" element={<ProtectedRoutes allowedRoles={["instructor"]}><ChatInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/classes" element={<ProtectedRoutes allowedRoles={["instructor"]}><ClassesInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/courses" element={<ProtectedRoutes allowedRoles={["instructor"]}><CoursesInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/course-builder" element={<ProtectedRoutes allowedRoles={["instructor"]}><CourseBuilderInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/courses/:courseId" element={<CourseDetailInstructor />} />    
           <Route path="/instructor/levels" element={<ProtectedRoutes allowedRoles={["instructor"]}><LevelsInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/students" element={<ProtectedRoutes allowedRoles={["instructor"]}><StudentsInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/student-details" element={<ProtectedRoutes allowedRoles={["instructor"]}><StudentDetailsInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/profile" element={<ProtectedRoutes allowedRoles={["instructor"]}><ProfileInstructor /></ProtectedRoutes>} />
          <Route path="/instructor/exams-instructor" element={<ProtectedRoutes allowedRoles={["instructor"]}><ExamBuilderAdmin role="instructor" /></ProtectedRoutes>} />
          <Route path="/instructor/exams" element={<ProtectedRoutes allowedRoles={["instructor"]}><ExamsInstructor /></ProtectedRoutes>} />
          <Route
            path="/instructor/exam-grades"
            element={
              <ProtectedRoutes allowedRoles={["instructor"]}>
                <ExamGradesInstructor />
              </ProtectedRoutes>
            }
          />
          <Route 
            path="/instructor/courses/:courseId/lessons/:lessonId" 
            element={
              <ProtectedRoutes allowedRoles={["instructor"]}>
                <LessonDetailInstructor />
              </ProtectedRoutes>
            }
          />
          <Route 
            path="/instructor/courses/:courseId/lessons/:lessonId/video/:videoId" 
            element={
              <ProtectedRoutes allowedRoles={["instructor"]}>
                <LessonDetailInstructor />
              </ProtectedRoutes>
            }
          />
      <Route 
        path="/instructor/ratings" 
        element={
          <ProtectedRoutes allowedRoles={["instructor"]}>
            <InstructorRatingsPage />
          </ProtectedRoutes>
        }
      />
      <Route 
  path="/instructor/student-progress" 
  element={
    <ProtectedRoutes allowedRoles={["instructor"]}>
      <InstructorStudentProgress />
    </ProtectedRoutes>
  }
/>
<Route 
  path="/instructor/create-announcements" 
  element={
    <ProtectedRoutes allowedRoles={["instructor"]}>
      <AnnoucementsInstructorCreate />
    </ProtectedRoutes>
  }
/>

        </Routes>
      </div>

      {showFooter && <Footer />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
