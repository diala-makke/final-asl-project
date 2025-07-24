import { useState, useEffect, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Award,
  Target,
  Users,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { examAPI, certificateAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

const ExamPlayer = ({ examId, showCertificate }) => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(1800);
  const [examStarted, setExamStarted] = useState(false);
  const [userLevel, setUserLevel] = useState(null);
  const [score, setScore] = useState(0);
  const [examQuestions, setExamQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [examInfo, setExamInfo] = useState(null);
  const [levelId, setLevelId] = useState(null);
  const [hasPreviousSubmission, setHasPreviousSubmission] = useState(false);
  const [hasCertificate, setHasCertificate] = useState(false);

  const checkExistingSubmission = async () => {
    try {
      const result = await examAPI.gradeStudent(examId, user.id);
      console.log(result);

      if (result.data) {
        setHasPreviousSubmission(true);
        setScore(Number(result.data.score));
        setLevelId(result.data.level_id);
        return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  };

  const checkExistingCertificate = async () => {
    try {
      if (!levelId) return false;
      const result = await certificateAPI.getAllForUser(user.id);
      const hasCert = result.data.some((cert) => cert.level_id === levelId);
      setHasCertificate(hasCert);
      return hasCert;
    } catch (err) {
      return false;
    }
  };

  const deletePreviousSubmission = async () => {
    try {
      // Delete certificate first if it exists
      if (hasCertificate && levelId) {
        await certificateAPI.deleteCertificate(user.id, levelId);
        setHasCertificate(false);
      }

      // Then delete the submission
      await examAPI.deleteSubmission(examId);
      setHasPreviousSubmission(false);
      return true;
    } catch (err) {
      console.error("Error deleting submission:", err);
      return false;
    }
  };

  const fetchExamData = async () => {
    try {
      setIsLoading(true);
      const hasSubmission = await checkExistingSubmission();

      if (hasSubmission) {
        await checkExistingCertificate();
        setHasPreviousSubmission(true);
        return;
      }

      const response = await examAPI.getById(examId);
      setExamInfo(response.data.exam);

      const formattedQuestions = response.data.questions.map((question) => ({
        id: question.id,
        question: question.question_text,
        type: question.question_type,
        media: question.question_media_url || "/placeholder.svg",
        options:
          question.answer_type === "multiple_choice"
            ? question.options.map((opt) => ({
                id: opt.id,
                text: opt.text,
                image: opt.image_url,
              }))
            : [],
        correctAnswer: question.correct_answer,
        answer_type: question.answer_type,
        points: question.points,
      }));
      setExamQuestions(formattedQuestions);
    } catch (err) {
      setError("Failed to load exam questions. Please try again later.");
      console.error("Error fetching exam questions:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetakeExam = async () => {
    const success = await deletePreviousSubmission();
    if (success) {
      // Reset exam state and fetch questions again
      setCurrentScreen("welcome");
      setCurrentQuestion(0);
      setAnswers({});
      setTimeRemaining(1800);
      setExamStarted(false);
      setScore(0);
      setHasPreviousSubmission(false);
      await fetchExamData(); // Fetch questions again after reset
    }
  };

  useEffect(() => {
    fetchExamData();
  }, [examId]);

  const handleImageUpload = (questionId, event) => {
    const file = event.target.files[0];
    if (!file) return;

    const imagePreview = URL.createObjectURL(file);

    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        file,
        imagePreview,
      },
    }));
  };

  useEffect(() => {
    let interval = null;
    if (
      examStarted &&
      timeRemaining > 0 &&
      currentScreen === "exam" &&
      examQuestions.length > 0
    ) {
      interval = setInterval(() => {
        setTimeRemaining((time) => time - 1);
      }, 1000);
    } else if (timeRemaining === 0) {
      handleSubmitExam();
    }
    return () => clearInterval(interval);
  }, [examStarted, timeRemaining, currentScreen, examQuestions]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleAnswerSelect = (questionId, answerId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < examQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmitExam = async () => {
    setIsUploading(true);
    try {
      const imageUploads = await Promise.all(
        examQuestions.map(async (question) => {
          if (
            question.answer_type !== "image_upload" ||
            !answers[question.id]?.file
          ) {
            return null;
          }

          const formData = new FormData();
          formData.append("image", answers[question.id].file);

          const response = await examAPI.uploadAnswerImage(
            examId,
            question.id,
            formData
          );
          return {
            questionId: question.id,
            photoPath: response.data.path,
          };
        })
      );

      const submissions = examQuestions.map((question) => {
        if (question.answer_type === "image_upload") {
          const upload = imageUploads.find(
            (u) => u?.questionId === question.id
          );
          return {
            exam_question_id: question.id,
            answer: "",
            photo: upload?.photoPath || null,
          };
        }

        if (question.answer_type === "multiple_choice") {
          const option = question.options.find(
            (opt) => opt.id === answers[question.id]
          );
          return {
            exam_question_id: question.id,
            answer: option ? option.id.toString() : answers[question.id] || "",
            photo: null,
          };
        }

        return {
          exam_question_id: question.id,
          answer: answers[question.id] || "",
          photo: null,
        };
      });

      // Submit exam answers
      const res = await examAPI.submit(examId, {
        submissions: submissions,
      });

      // Grade student
      const gradingResponse = await examAPI.gradeStudent(examId, user.id);
      console.log(gradingResponse);
      
      setScore(Number(gradingResponse.data.score));
      setUserLevel(gradingResponse.data.level);
      const levelIdFromGrade = gradingResponse.data.level_id;
      setLevelId(levelIdFromGrade);

      // Only generate certificate if passed (score >= 50)
      // if (gradingResponse.data.score >= 50 && levelIdFromGrade) {
      //   try {
      //     const certRes = await certificateAPI.generate(
      //       user.id,
      //       levelIdFromGrade
      //     );
      //     const certUrl = certRes.data.certificate_url;

      //     const link = document.createElement("a");
      //     link.href = certUrl;
      //     link.download = "certificate.pdf";
      //     document.body.appendChild(link);
      //     link.click();
      //     document.body.removeChild(link);

      //     setHasCertificate(true);
      //   } catch (err) {
      //     console.error("Certificate generation failed:", err);
      //   }
      // }

      setCurrentScreen("results");
    } catch (err) {
      console.error("Error submitting exam:", err);
    } finally {
      setIsUploading(false);
    }
  };

  const startExam = () => {
    setExamStarted(true);
    setCurrentScreen("exam");
  };

  const renderMedia = (question) => {
    switch (question.type) {
      case "image":
        return (
          <div className="mb-6 flex justify-center">
            <img
              src={
                "http://localhost:8000" + question.media || "/placeholder.svg"
              }
              alt="Sign language demonstration"
              className="rounded-xl shadow-lg max-w-sm w-full h-48 object-cover border-2 border-gray-200"
            />
          </div>
        );
      case "video":
        return (
          <div className="mb-6 flex justify-center">
            <iframe
              width="300"
              height="200"
              src={"http://localhost:8000" + question.media}
              frameBorder="0"
              allowFullScreen
              className="rounded-xl shadow-lg border-2 border-gray-200"
            ></iframe>
          </div>
        );
      default:
        return null;
    }
  };

  const renderOptions = (question) => {
    if (question.answer_type === "multiple_choice") {
      return (
        <div className="space-y-3">
          {question.options.map((option) => (
            <motion.button
              key={option.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleAnswerSelect(question.id, option.id)}
              className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                answers[question.id] === option.id
                  ? "border-purple-500 bg-purple-50 text-purple-700"
                  : "border-gray-200 hover:border-purple-300 hover:bg-gray-50"
              }`}
            >
              <span className="font-medium mr-3 text-purple-600">
                {option.id}
              </span>
              {option.text}
            </motion.button>
          ))}
        </div>
      );
    }

    if (question.answer_type === "image_upload") {
      return (
        <div className="space-y-3">
          <div
            className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-500 cursor-pointer"
            onClick={() =>
              document.getElementById(`image-upload-${question.id}`).click()
            }
          >
            <input
              id={`image-upload-${question.id}`}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(question.id, e)}
            />
            {answers[question.id]?.imagePreview ? (
              <div className="flex flex-col items-center">
                <img
                  src={answers[question.id].imagePreview}
                  alt="Preview"
                  className="max-h-48 mb-2 rounded-lg"
                />
                <p className="text-sm text-gray-500">Click to change image</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Click to upload an image</p>
                <p className="text-sm text-gray-400">
                  Supported formats: JPEG, PNG
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <textarea
          value={answers[question.id] || ""}
          onChange={(e) => handleAnswerSelect(question.id, e.target.value)}
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
          placeholder="Type your answer here..."
          rows={4}
        />
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading exam questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md p-6 bg-red-50 rounded-xl">
          <h2 className="text-xl font-bold text-red-600 mb-2">
            Error Loading Exam
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const passed = score >= 50;

  if (currentScreen === "welcome") {
    return (
      <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-yellow-200/30 to-orange-200/30 rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl mb-6">
                <BookOpen className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                {examInfo?.name || "LSL Entrance Exam"}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                {examInfo?.description ||
                  "Welcome to the Lebanese Sign Language proficiency assessment."}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8 text-center">
              <div className="p-6 bg-purple-50 rounded-2xl">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-1">Duration</h3>
                <p className="text-gray-600">
                  {examInfo?.duration
                    ? `${examInfo.duration} minutes`
                    : "30 minutes"}
                </p>
              </div>
              <div className="p-6 bg-pink-50 rounded-2xl">
                <Target className="h-8 w-8 text-pink-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-1">Questions</h3>
                <p className="text-gray-600">
                  {examQuestions.length}{" "}
                  {examQuestions.length === 1 ? "question" : "questions"}
                </p>
              </div>
              <div className="p-6 bg-yellow-50 rounded-2xl">
                <Award className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-1">Level</h3>
                <p className="text-gray-600">
                  {examInfo?.level_id || "Beginner to Advanced"}
                </p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Exam Instructions
              </h3>
              <ul className="text-blue-700 space-y-2 list-disc pl-5">
                <li>
                  Read each question carefully before selecting your answer
                </li>
                <li>
                  You can navigate between questions using the Previous/Next
                  buttons
                </li>
                <li>
                  Some questions include images or videos - make sure to view
                  them completely
                </li>
                <li>You can change your answers before submitting the exam</li>
                <li>The exam will auto-submit when time expires</li>
              </ul>
            </div>

            <div className="text-center">
              {!passed && hasPreviousSubmission ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRetakeExam}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
                >
                  Retake Exam
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startExam}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
                >
                  Start Examination
                  <ArrowRight className="ml-2 h-6 w-6" />
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (currentScreen === "exam" && examQuestions.length > 0) {
    const currentQ = examQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / examQuestions.length) * 100;

    return (
      <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="bg-white/80 backdrop-blur-lg border-b border-white/50 sticky top-16 z-40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {examQuestions.length}
                </span>
                <div className="w-48 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-purple-600">
                <Clock className="h-5 w-5" />
                <span className="font-mono font-semibold">
                  {formatTime(timeRemaining)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8"
            >
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Question {currentQuestion + 1}
                  </span>
                  <span className="text-sm text-gray-500">
                    {Object.keys(answers).length} of {examQuestions.length}{" "}
                    answered
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {currentQ.question}
                </h2>
              </div>

              {renderMedia(currentQ)}
              {renderOptions(currentQ)}

              <div className="flex justify-between mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestion === 0}
                  className="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Previous
                </motion.button>

                {currentQuestion === examQuestions.length - 1 ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitExam}
                    disabled={isUploading}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                  >
                    {isUploading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        Submit Exam
                        <CheckCircle className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNextQuestion}
                    className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    Next
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  if (currentScreen === "results") {
    const getLevelColor = (level) => {
      switch (level) {
        case "Advanced":
          return "from-green-600 to-emerald-500";
        case "Intermediate":
          return "from-blue-600 to-cyan-500";
        case "Beginner":
          return "from-yellow-600 to-orange-500";
        case "Foundation":
          return "from-purple-600 to-pink-500";
        default:
          return "from-gray-600 to-gray-500";
      }
    };

    const getLevelDescription = (level) => {
      switch (level) {
        case "Advanced":
          return "Outstanding performance! (85%+) You have mastered Lebanese Sign Language fundamentals and are ready for advanced concepts and complex conversations.";
        case "Intermediate":
          return "Great work! (70-84%) You have a solid understanding of LSL basics and are ready to expand your vocabulary and grammar skills.";
        case "Beginner":
          return "Good start! (50-69%) You have some knowledge of LSL and will benefit from our structured beginner program to build stronger foundations.";
        case "Foundation":
          return "Welcome to LSL! (Below 50%) You're just starting your journey. Our foundation program will introduce you to the basics of Lebanese Sign Language step by step.";
        default:
          return "";
      }
    };

    return (
      <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-yellow-200/30 to-orange-200/30 rounded-full translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8 md:p-12 text-center"
          >
            <div className="mb-8">
              <div
                className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${
                  passed
                    ? "from-green-600 to-emerald-500"
                    : "from-red-600 to-pink-500"
                } rounded-3xl mb-6`}
              >
                {passed ? (
                  <CheckCircle className="h-10 w-10 text-white" />
                ) : (
                  <AlertCircle className="h-10 w-10 text-white" />
                )}
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                {passed ? "Exam Passed!" : "Exam Failed"}
              </h1>
              <p className="text-xl text-gray-600">
                {passed
                  ? "Congratulations on completing the LSL entrance examination."
                  : "Don't worry! You can retake the exam to improve your score."}
              </p>
              {passed && hasCertificate && (
                <p className="text-green-600 mt-2">
                  Your certificate has been downloaded!
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div
                className={`rounded-2xl p-6 ${
                  passed ? "bg-purple-50" : "bg-red-50"
                }`}
              >
                <h3
                  className={`text-2xl font-bold ${
                    passed ? "text-purple-600" : "text-red-600"
                  } mb-2`}
                >
                  {score.toFixed(1)}%
                </h3>
                <p className="text-gray-600">Overall Score</p>
                {!passed && (
                  <p className="text-sm text-red-500 mt-2">
                    Minimum passing score: 50%
                  </p>
                )}
              </div>
              <div
                className={`rounded-2xl p-6 ${
                  passed ? "bg-pink-50" : "bg-orange-50"
                }`}
              >
                <h3
                  className={`text-2xl font-bold bg-gradient-to-r ${getLevelColor(
                    userLevel
                  )} bg-clip-text text-transparent mb-2`}
                >
                  {userLevel}
                </h3>
                <p className="text-gray-600">Your Level</p>
              </div>
            </div>

            <div
              className={`rounded-2xl p-6 mb-8 ${
                passed
                  ? "bg-blue-50 border-blue-200"
                  : "bg-orange-50 border-orange-200"
              } border`}
            >
              <p
                className={`text-lg leading-relaxed ${
                  passed ? "text-blue-800" : "text-orange-800"
                }`}
              >
                {getLevelDescription(userLevel)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              {!passed && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRetakeExam}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center mx-auto"
                >
                  Retake Exam
                </motion.button>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/student/dashboard")}
                className={`bg-gradient-to-r ${getLevelColor(
                  userLevel
                )} text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex-1 max-w-xs mx-auto`}
              >
                {passed ? "Start Learning Journey" : "Back to Dashboard"}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return null;
};

export default ExamPlayer;
