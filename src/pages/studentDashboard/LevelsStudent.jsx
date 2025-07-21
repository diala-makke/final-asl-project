"use client";

import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, CheckCircle, ArrowRight } from "lucide-react";
import { levelAPI, videoAPI, examAPI, userAPI, paymentAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";

const LevelsStudent = () => {
  const { user } = useContext(AuthContext);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [levelProgress, setLevelProgress] = useState({});
  const [levelExams, setLevelExams] = useState({});
  const [levelExamResults, setLevelExamResults] = useState({});
  const [purchasedLevels, setPurchasedLevels] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch all levels
        const levelsRes = await levelAPI.getAll();
        setLevels(levelsRes.data);

        // Fetch purchased levels if user is logged in
        if (user?.id) {
          try {
            const purchasedRes = await userAPI.getPurchasedLevels(user.id);
            console.log("Purchased levels response:", purchasedRes);

            if (purchasedRes.data?.success) {
              const purchasedLevelIds = purchasedRes.data.data.map(
                (p) => p.level_id
              );
              setPurchasedLevels(purchasedLevelIds);
              console.log("Purchased level IDs:", purchasedLevelIds);
            }
          } catch (err) {
            console.error("Failed to fetch purchased levels:", err);
          }
        }

        // Fetch progress and exam data for each level
        const progressData = {};
        const examsData = {};
        const resultsData = {};

        await Promise.all(
          levelsRes.data.map(async (level) => {
            // Get level progress
            const progressRes = await videoAPI.getLevelProgress(level.id);
            progressData[level.id] = progressRes.data;

            // Get exam for level
            let exam = null;
            if (level.id === 1 || level.id === 2) {
              exam = { id: 3 }; // mock exam for demo levels
            } else {
              try {
                const examRes = await examAPI.getExamByLevel(level.id);
                exam = Array.isArray(examRes?.data)
                  ? examRes.data[0]
                  : examRes.data;
              } catch (err) {
                console.warn(`No exam found for level ${level.id}:`, err);
              }
            }

            if (exam?.id) {
              examsData[level.id] = exam;
              try {
                const resultRes = await examAPI.gradeStudent(exam.id, user?.id);
                resultsData[level.id] = resultRes?.data || null;
              } catch (err) {
                resultsData[level.id] = null;
              }
            }
          })
        );

        setLevelProgress(progressData);
        setLevelExams(examsData);
        setLevelExamResults(resultsData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.id]);

  const isLevelUnlockedSequentially = (level) => {
    if (level.id === 1) return true;
    if (user?.id === 49) return true; // Demo user bypass

    const prevLevelId = level.id - 1;
    const prevLevelProgress = levelProgress[prevLevelId];
    const prevLevelExam = levelExams[prevLevelId];
    const prevLevelExamResult = levelExamResults[prevLevelId];

    if (!prevLevelProgress?.is_complete) return false;
    if (!prevLevelExam) return true;
    return prevLevelExamResult?.score > 50;
  };

  const handlePay = async (levelId) => {
    if (!user) {
      alert("Please log in to purchase this level.");
      return;
    }
    try {
      const res = await paymentAPI.pay(levelId);
      console.log({ res });

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        throw new Error("No redirect URL received");
      }
    } catch (error) {
      console.error("Payment initiation failed:", error);
      alert("Failed to initiate payment. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex justify-center items-center text-gray-600">
        Loading levels...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Your Learning Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Progress through structured levels to master Lebanese Sign Language.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {levels.map((level) => {
            const isEligible = isLevelUnlockedSequentially(level);
            const hasPrice = level.price > 0;
            const hasPurchased = purchasedLevels.includes(level.id);
            const progress = levelProgress[level.id] || {
              total_courses: 0,
              completed_courses: 0,
              is_complete: false,
            };
            const hasExam = Boolean(levelExams[level.id]);
            const examResult = levelExamResults[level.id];
            const progressPercentage =
              progress.total_courses > 0
                ? Math.round(
                    (progress.completed_courses / progress.total_courses) * 100
                  )
                : 0;
            const showCompletedBadge =
              progress.is_complete && (!hasExam || examResult?.score > 50);
            const showPayButton = isEligible && hasPrice && !hasPurchased;
            const isAccessible = isEligible && (!hasPrice || hasPurchased);

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-md"
              >
                <div
                  className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 h-full ${
                    !isEligible
                      ? "border-gray-200 opacity-60"
                      : "border-purple-100 hover:border-purple-300 hover:shadow-xl"
                  }`}
                >
                  {!isEligible && (
                    <div className="absolute inset-0 bg-gray-50 bg-opacity-90 rounded-2xl flex items-center justify-center z-10">
                      <div className="text-center">
                        <Lock className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500 font-medium">
                          Complete the previous level to unlock
                        </p>
                      </div>
                    </div>
                  )}

                  {showCompletedBadge && isAccessible && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white p-2 rounded-full shadow-lg z-50">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{level.emoji || "📘"}</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {level.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {hasPrice ? `Paid • $${level.price}` : "Free"}
                      {hasPurchased && hasPrice && " (Purchased)"}
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        Progress
                      </span>
                      <span className="text-sm font-bold text-purple-600">
                        {progress.total_courses > 0
                          ? `${progress.completed_courses}/${progress.total_courses} courses`
                          : "No courses yet"}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-500 h-2 rounded-full"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>

                  {!isEligible ? (
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-500 py-3 px-4 rounded-xl font-medium cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      <Lock className="h-4 w-4" />
                      <span>Locked</span>
                    </button>
                  ) : showPayButton ? (
                    <button
                      onClick={() => handlePay(level.id)}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>Pay to Unlock - ${level.price}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : progress.is_complete && hasExam ? (
                    examResult?.score > 0 ? (
                      <div className="w-full bg-gray-100 text-gray-500 py-3 px-4 rounded-xl font-medium flex items-center justify-center space-x-2 border border-gray-300">
                        <CheckCircle className="h-4 w-4 text-gray-400" />
                        <span>Exam completed</span>
                      </div>
                    ) : (
                      <Link
                        to={`/student/levels/${level.id}/exam`}
                        className="w-full bg-green-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-green-700 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>
                          {examResult?.score === 0
                            ? "Retake Exam"
                            : "Take Exam"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )
                  ) : (
                    <Link
                      to={`/student/levels/${level.id}`}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-4 rounded-xl font-medium hover:from-purple-700 hover:to-pink-600 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>
                        {progress.total_courses === 0
                          ? "Explore Level"
                          : progress.is_complete
                          ? "Review Level"
                          : "Continue Learning"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LevelsStudent;
