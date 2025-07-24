"use client";

import { useState, useEffect, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  FileText,
  User,
  Award,
  Clock,
  Loader2,
} from "lucide-react";
import { examSubmissionAPI, examAPI } from "../../api";
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor";
import { AuthContext } from "../../context/AuthContext";

const ExamGradesAdmin = () => {
  const { user } = useContext(AuthContext);
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [submissionsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [gradeLoading, setGradeLoading] = useState({});

  useEffect(() => {
    const fetchMergedSubmissions = async () => {
      setLoading(true);
      try {
        // Get all exam submissions
        const response = await examSubmissionAPI.getAll();
        const allSubmissions = response.data;
        const instructorExams = allSubmissions.filter(
          (exam) => exam.instructor_id === user.id
        );

        // Group submissions by student and exam
        const submissionsByStudent = {};

        instructorExams.forEach((submission) => {
          const studentId = submission.student_id;
          const examId = submission.exam_id;

          if (!submissionsByStudent[studentId]) {
            submissionsByStudent[studentId] = {};
          }

          if (!submissionsByStudent[studentId][examId]) {
            submissionsByStudent[studentId][examId] = {
              studentId: studentId,
              studentName: submission.student_name,
              examId: examId,
              examName: submission.exam_name,
              submissions: [],
            };
          }

          submissionsByStudent[studentId][examId].submissions.push({
            score: submission.score,
            submittedAt: submission.submitted_at,
          });
        });

        // Process the grouped data to merge multiple submissions
        const mergedSubmissions = [];

        for (const studentId in submissionsByStudent) {
          const studentExams = submissionsByStudent[studentId];

          for (const examId in studentExams) {
            const examData = studentExams[examId];

            // If there are multiple submissions, find the one with the highest score
            if (examData.submissions.length > 1) {
              examData.submissions.sort((a, b) => {
                // Sort by score descending, then by submission date descending
                if (b.score !== a.score) {
                  return b.score - a.score;
                }
                return new Date(b.submittedAt) - new Date(a.submittedAt);
              });
            }

            // Take the first (best) submission
            const bestSubmission = examData.submissions[0];

            mergedSubmissions.push({
              studentId: examData.studentId,
              studentName: examData.studentName,
              examId: examData.examId,
              examName: examData.examName,
              score: bestSubmission.score,
              submittedAt: bestSubmission.submittedAt,
              // Initialize with the existing score, will be updated after grade fetch
              calculatedScore: bestSubmission.score,
            });
          }
        }

        setSubmissions(mergedSubmissions);
        setFilteredSubmissions(mergedSubmissions);

        // Now fetch grades for each student-exam combination
        fetchGradesForSubmissions(mergedSubmissions);
      } catch (error) {
        console.error("Error fetching exam submissions:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchGradesForSubmissions = async (submissionsList) => {
      try {
        const updatedSubmissions = [...submissionsList];

        for (let i = 0; i < updatedSubmissions.length; i++) {
          const submission = updatedSubmissions[i];
          setGradeLoading((prev) => ({
            ...prev,
            [`${submission.studentId}-${submission.examId}`]: true,
          }));

          try {
            // Call the gradeStudent API endpoint
            const gradeResponse = await examAPI.gradeStudent(
              submission.examId,
              submission.studentId
            );

            // Update the calculated score with the graded score
            updatedSubmissions[i].calculatedScore = gradeResponse.data.score;
          } catch (error) {
            console.error(
              `Error fetching grade for student ${submission.studentId} exam ${submission.examId}:`,
              error
            );
            // Keep the original score if grade fetch fails
            updatedSubmissions[i].calculatedScore = submission.score;
          } finally {
            setGradeLoading((prev) => ({
              ...prev,
              [`${submission.studentId}-${submission.examId}`]: false,
            }));
          }
        }

        setSubmissions(updatedSubmissions);
        setFilteredSubmissions(updatedSubmissions);
      } catch (error) {
        console.error("Error fetching grades:", error);
      }
    };

    fetchMergedSubmissions();
  }, [user.id]);

  const handleUpdateGrade = async (studentId, examId, newGrade) => {
    try {
      const response = await examAPI.updateStudentGrade(examId, studentId, {
        grade: newGrade,
      });

      // Update the local state with the new grade
      setSubmissions((prevSubmissions) =>
        prevSubmissions.map((sub) =>
          sub.studentId === studentId && sub.examId === examId
            ? { ...sub, calculatedScore: newGrade }
            : sub
        )
      );

      return response.data;
    } catch (error) {
      console.error("Error updating grade:", error);
      throw error;
    }
  };

  // Filter and search submissions
  useEffect(() => {
    let filtered = [...submissions];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (sub) =>
          sub.studentName.toLowerCase().includes(term) ||
          sub.examName.toLowerCase().includes(term)
      );
    }

    // Sort submissions
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.submittedAt) - new Date(a.submittedAt);
        case "oldest":
          return new Date(a.submittedAt) - new Date(b.submittedAt);
        case "name":
          return a.studentName.localeCompare(b.studentName);
        case "exam":
          return a.examName.localeCompare(b.examName);
        case "score-high":
          return b.calculatedScore - a.calculatedScore;
        case "score-low":
          return a.calculatedScore - b.calculatedScore;
        default:
          return 0;
      }
    });

    setFilteredSubmissions(filtered);
    setCurrentPage(1);
  }, [submissions, searchTerm, sortBy]);

  // Pagination
  const indexOfLastSubmission = currentPage * submissionsPerPage;
  const indexOfFirstSubmission = indexOfLastSubmission - submissionsPerPage;
  const currentSubmissions = filteredSubmissions.slice(
    indexOfFirstSubmission,
    indexOfLastSubmission
  );
  const totalPages = Math.ceil(filteredSubmissions.length / submissionsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <NavbarInstructor />
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-32 bg-gray-200 rounded-2xl"></div>
            <div className="grid gap-4 mt-6">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <NavbarInstructor />

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                Exam Submissions
              </h1>
              <p className="text-xl text-gray-600">
                View all student exam submissions with their calculated grades.
              </p>
            </div>
          </motion.div>

          {/* Controls Section */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search students or exams..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  />
                </div>

                {/* Sort By */}
                <div className="relative min-w-[200px]">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="oldest">Oldest First</option>
                    <option value="name">Student Name (A-Z)</option>
                    <option value="exam">Exam Name (A-Z)</option>
                    <option value="score-high">Highest Score</option>
                    <option value="score-low">Lowest Score</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Submissions Table */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Student
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Exam
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Score
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Submitted At
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentSubmissions.length > 0 ? (
                    currentSubmissions.map((submission, index) => {
                      const isLoading =
                        gradeLoading[
                          `${submission.studentId}-${submission.examId}`
                        ];
                      return (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                                <User className="h-5 w-5 text-purple-600" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {submission.studentName}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <FileText className="h-5 w-5 text-blue-600" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {submission.examName}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {isLoading ? (
                                <div className="flex items-center justify-center h-10 w-10">
                                  <Loader2 className="h-5 w-5 animate-spin text-gray-500" />
                                </div>
                              ) : (
                                <>
                                  <div
                                    className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${
                                      submission.calculatedScore >= 70
                                        ? "bg-green-100"
                                        : submission.calculatedScore >= 50
                                        ? "bg-yellow-100"
                                        : "bg-red-100"
                                    }`}
                                  >
                                    <Award
                                      className={`h-5 w-5 ${
                                        submission.calculatedScore >= 70
                                          ? "text-green-600"
                                          : submission.calculatedScore >= 50
                                          ? "text-yellow-600"
                                          : "text-red-600"
                                      }`}
                                    />
                                  </div>
                                  <div className="ml-4">
                                    <input
                                      type="number"
                                      min="0"
                                      max="100"
                                      value={submission.calculatedScore}
                                      onChange={(e) => {
                                        const newGrade = parseInt(
                                          e.target.value
                                        );
                                        if (!isNaN(newGrade)) {
                                          handleUpdateGrade(
                                            submission.studentId,
                                            submission.examId,
                                            newGrade
                                          );
                                        }
                                      }}
                                      className={`w-16 p-1 border rounded ${
                                        submission.calculatedScore >= 70
                                          ? "border-green-300"
                                          : submission.calculatedScore >= 50
                                          ? "border-yellow-300"
                                          : "border-red-300"
                                      }`}
                                    />
                                    <span className="ml-1">%</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                <Clock className="h-5 w-5 text-gray-600" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm text-gray-900">
                                  {formatDate(submission.submittedAt)}
                                </div>
                              </div>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-6 py-4 text-center text-sm text-gray-500"
                      >
                        No submissions found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-white/80 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <motion.button
                    key={page}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePageChange(page)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      currentPage === page
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                        : "bg-white/80 border border-gray-200 text-gray-700 hover:bg-white"
                    }`}
                  >
                    {page}
                  </motion.button>
                )
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-white/80 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExamGradesAdmin;
