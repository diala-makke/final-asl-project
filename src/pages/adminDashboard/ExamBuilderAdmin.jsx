"use client";
import { useState, useEffect } from "react";
import ExamBuilder from "../../components/common/ExamBuilder";
import NavbarAdmin from "./NavbarAdmin";
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor";
import { FileText, Eye, Users, BarChart3 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { adminAPI } from "../../api";

const ExamBuilderAdmin = ({ role }) => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminAPI.getExamStats();
        const data = res.data;

        setStats([
          { icon: FileText, label: "Total Exams", value: data.total_exams, color: "blue" },
          { icon: Users, label: "Students Tested", value: data.students_tested, color: "green" },
          { icon: BarChart3, label: "Avg Score", value: `${data.average_score}%`, color: "purple" },
          { icon: Eye, label: "Active Exams", value: data.active_exams, color: "orange" },
        ]);
      } catch (err) {
        console.error("Failed to load admin exam stats", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {role === "admin" ? <NavbarAdmin /> : <NavbarInstructor />}

      <div className="pt-16">
        {/* Admin Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Exam Management</h1>
                <p className="text-purple-100">
                  Create and manage LSL assessments
                </p>
              </div>
              <button
                onClick={() => (window.location.href = "/admin/exams")}
                className="bg-white/20 backdrop-blur-lg text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-all flex items-center"
              >
                <Eye className="h-4 w-4 mr-2" />
                View All Exams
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
                  <div
                    className={`w-12 h-12 bg-${color}-500/20 rounded-full flex items-center justify-center mx-auto mb-2`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-purple-100 text-sm">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <ExamBuilder userRole={role} />
      </div>
    </div>
  );
};

export default ExamBuilderAdmin;
