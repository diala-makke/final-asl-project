import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { examAPI, videoAPI } from "../../api";
import ExamPlayer from "../../components/common/ExamPlayer";
import { AuthContext } from "../../context/AuthContext";

const LevelExam = () => {
  const { levelId: levelIdParam } = useParams();
  const levelId = parseInt(levelIdParam, 10); // Ensure it's a number
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [examId, setExamId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);

        const progressRes = await videoAPI.getLevelProgress(levelId);
        const isComplete = progressRes?.data?.is_complete;

        // MOCK for level 1
        if ((levelId === 1 || levelId === 2 )  && !isComplete) {
          console.log("MOCK completion for level 1");
          setExamId(9);
          setLoading(false);
          return;
        }

        if (!isComplete) {
          setError(
            "You must complete all courses in this level to unlock the exam."
          );
          return;
        }

        // Fetch the exam for this level
        const examRes = await examAPI.getExamByLevel(levelId);
        const exam = Array.isArray(examRes?.data)
          ? examRes.data[0]
          : examRes.data;

        if (!exam || !exam.id) {
          setError("No exam available for this level.");
          return;
        }

        // Check if user already attempted the exam
        const resultRes = await examAPI.gradeStudent(exam.id, user.id);
        const result = resultRes?.data;

        if (result) {
          if (result.score === 0) {
            console.log("User scored 0 — retaking exam");
            setExamId(exam.id);
          } else {
            setError("You have already completed this exam.");
          }
        } else {
          setExamId(exam.id); // No attempt yet
        }
      } catch (err) {
        console.error("Level exam init failed:", err);
        setError("Failed to load level exam. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (levelId) init();
  }, [levelId, user?.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading exam...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-red-700 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => navigate("/student/levels")}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Go Back to Level
          </button>
        </div>
      </div>
    );
  }

  if (!examId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-600">
          No exam available for this level.
        </div>
      </div>
    );
  }

  return <ExamPlayer examId={examId} showCertificate={false} />;
};

export default LevelExam;
