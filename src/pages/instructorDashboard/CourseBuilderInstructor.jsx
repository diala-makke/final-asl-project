
import { BookOpen, Users, Video, Award, Eye } from "lucide-react"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"
import CourseBuilder from "../../components/common/CourseBuilder"
import { useState, useEffect } from "react";
import { instructorAPI } from "../../api";



const CourseBuilderInstructor = () => {
  const instructorStats = [
    { icon: BookOpen, label: "Courses", value: "12", color: "blue" },
    { icon: Users, label: "Students", value: "245", color: "green" },
    { icon: Video, label: "Videos", value: "128", color: "red" },
    { icon: Award, label: "Completion Rate", value: "89%", color: "purple" },

  ]
  const [stats, setStats] = useState([]);

useEffect(() => {
  const fetchStats = async () => {
    try {
      const res = await instructorAPI.getStats();
      const data = res.data;

      setStats([
        { icon: BookOpen, label: "Courses", value: data.courses, color: "blue" },
        { icon: Users, label: "Students", value: data.students, color: "green" },
        { icon: Video, label: "Videos", value: data.videos, color: "red" },
        { icon: Award, label: "Completion Rate", value: `${data.completion_rate}%`, color: "purple" },
      ]);
    } catch (err) {
      console.error("Failed to load instructor stats", err);
    }
  };

  fetchStats();
}, []);


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-16">
        {/* Instructor Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Create New Course</h1>
                <p className="text-blue-100">Build engaging LSL courses for your students</p>
              </div>
              <button
                onClick={() => (window.location.href = "/courses")}
                className="bg-white/20 backdrop-blur-lg text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-all flex items-center"
              >
                <Eye className="h-4 w-4 mr-2" />
                View All Courses
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {stats.map(({ icon: Icon, label, value, color }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-lg rounded-lg p-4 text-center"
              >
                <div className={`w-12 h-12 bg-${color}-500/20 rounded-full flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-blue-100 text-sm">{label}</p>
              </motion.div>
            ))}

            </div>
          </div>
        </div>

        <CourseBuilder userRole="instructor" />
      </div>
    </div>
  )
}

export default CourseBuilderInstructor
