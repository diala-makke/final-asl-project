
import { useState, useEffect } from "react";
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import {
  Plus,
  Trash2,
  Save,
  Eye,
  Users,
  Clock,
  FileText,
  ImageIcon,
  Video,
  Upload,
  GripVertical,
  Calendar,
  CheckCircle,
  AlertCircle,
  BarChart3,
  X,
  Camera,
  Type,
  HelpCircle,
} from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { examAPI, examQuestionAPI , levelAPI, adminAPI} from "../../api";

const ExamBuilder = ({userRole = "admin", examId: initialExamId = null }) => {
  const { user } = useContext(AuthContext);
  const [examData, setExamData] = useState({
  name: "",
  description: "",
  exam_date: "",
  duration: 30,
  allow_image_upload: false,
  level_id: null, 
});

const [levelsList, setLevelsList] = useState([]);

  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [examId, setExamId] = useState(initialExamId);
  const [stats, setStats] = useState([]);



 // Load exam data or default questions
useEffect(() => {
  if (examId) {
    loadExistingExam(examId);
  } else {
    setQuestions([
      {
        id: Date.now(),
        question_text: "",
        question_type: "text",
        question_media_url: "",
        question_media_file: null,
        answer_type: "multiple_choice",
        options: [
          { id: 1, text: "", image_url: "", image_file: null },
          { id: 2, text: "", image_url: "", image_file: null },
          { id: 3, text: "", image_url: "", image_file: null },
          { id: 4, text: "", image_url: "", image_file: null },
        ],
        correct_answer: "",
        points: 1,
        order: 1,
      },
    ]);
  }
}, [examId]);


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
      console.error("Failed to load exam stats:", err);
    }
  };

  fetchStats();
}, []);

// Fetch all levels for optional level selection
useEffect(() => {
  const fetchLevels = async () => {
    try {
      const res = await levelAPI.getAll(); // API should return array of levels
      setLevelsList(res.data); // e.g., [{id: 1, name: "Level One"}, ...]
    } catch (err) {
      console.error("Failed to load levels", err);
    }
  };

  fetchLevels();
}, []);


  const loadExistingExam = async (id) => {
    try {
      setIsLoading(true);
      const [examResponse, questionsResponse] = await Promise.all([
        examAPI.getById(id),
        examQuestionAPI.getByExam(id),
      ]);

      setExamData({
        name: examResponse.data.name,
        description: examResponse.data.description,
        exam_date: examResponse.data.exam_date,
        duration: examResponse.data.duration,
        allow_image_upload: examResponse.data.allow_image_upload,
        level_id: examResponse.data.level_id || null,

      });

      setQuestions(
        questionsResponse.data.map((q, index) => ({
          ...q,
          id: q.id || Date.now() + index,
          options: q.options || [],
          question_media_file: null,
          options:
            q.options?.map((opt) => ({
              ...opt,
              image_file: null,
            })) || [],
        }))
      );
    } catch (error) {
      console.error("Error loading exam:", error);
      setErrors({ submit: "Failed to load exam data" });
    } finally {
      setIsLoading(false);
    }
  };

  const saveExamDetails = async () => {
    try {
      setIsLoading(true);
      let response;

      if (examId) {
        response = await examAPI.update(examId, examData);
      } else {
        response = await examAPI.create({
          ...examData,
          user_id: user.id,
        });
        setExamId(response.data.id);
      }

      return response.data;
    } catch (error) {
      console.error("Error saving exam details:", error);
      setErrors({ submit: "Failed to save exam details" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const validateExamDetails = () => {
    const newErrors = {};
    if (!examData.name.trim()) newErrors.name = "Exam name is required";
    if (!examData.description.trim())
      newErrors.description = "Description is required";
    if (examData.duration < 5)
      newErrors.duration = "Duration must be at least 5 minutes";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const validateQuestions = () => {
  const newErrors = {};

  questions.forEach((question, index) => {
    // Basic text required
    if (!question.question_text.trim()) {
      newErrors[`question_${question.id}_text`] = `Question ${index + 1} text is required`;
    }

    // Image or Video question must have media file or URL
    if ((question.question_type === "image" || question.question_type === "video") &&
        !question.question_media_url &&
        !question.question_media_file) {
      newErrors[`question_${question.id}_media`] = `Question ${index + 1} must have a ${question.question_type} uploaded`;
    }

    // Multiple Choice
    if (question.answer_type === "multiple_choice") {
      if (!question.correct_answer) {
        newErrors[`question_${question.id}_correct`] = `Question ${index + 1} must have a correct option selected`;
      }
      question.options.forEach((option, optIndex) => {
        if (!option.text.trim() && !option.image_url && !option.image_file) {
          newErrors[`question_${question.id}_option_${option.id}`] =
            `Question ${index + 1}, Option ${optIndex + 1} must have text or image`;
        }
      });
    }

    // Text answer (manual)
    if (question.answer_type === "text" && !question.correct_answer.trim()) {
      newErrors[`question_${question.id}_correct`] = `Question ${index + 1} must have a sample correct answer`;
    }

    // Image upload (manual)
    if (question.answer_type === "image_upload" && !question.correct_answer.trim()) {
      newErrors[`question_${question.id}_correct_text`] =
        `Question ${index + 1} must have a description of the correct image`;
    }
  });

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleFileUpload = async (file, uploadId, type) => {
    if (!file) return null;

    setUploadProgress((prev) => ({ ...prev, [uploadId]: 0 }));

    try {
      const formData = new FormData();
      formData.append("file", file);

      let backendType;
      if (type === "image" || type === "video") {
        backendType = `question_${type}`;
      } else {
        backendType = "option_image";
      }
      formData.append("type", backendType);

      const response = await examQuestionAPI.uploadMedia(examId, formData, {
        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress((prev) => ({ ...prev, [uploadId]: progress }));
        },
      });

      return response.data.url;
    } catch (error) {
      console.error(`Upload failed for ${uploadId}:`, error);
      throw error;
    } finally {
      setTimeout(() => {
        setUploadProgress((prev) => {
          const newProgress = { ...prev };
          delete newProgress[uploadId];
          return newProgress;
        });
      }, 500);
    }
  };

  const uploadMediaFiles = async (question) => {
    let questionMediaUrl = question.question_media_url;
    let processedOptions = [];

    if (question.question_media_file) {
      try {
        const mediaResponse = await handleFileUpload(
          question.question_media_file,
          `question_${question.id}_media`,
          question.question_type
        );
        questionMediaUrl = mediaResponse;
      } catch (error) {
        console.error("Failed to upload question media:", error);
        throw error;
      }
    }

    if (question.answer_type === "multiple_choice") {
      processedOptions = await Promise.all(
        question.options.map(async (option) => {
          let optionImageUrl = option.image_url;

          if (option.image_file) {
            try {
              const imageResponse = await handleFileUpload(
                option.image_file,
                `question_${question.id}_option_${option.id}`,
                "option_image"
              );
              optionImageUrl = imageResponse;
            } catch (error) {
              console.error("Failed to upload option image:", error);
              throw error;
            }
          }

          return {
            ...option,
            image_url: optionImageUrl || "",
            image_file: undefined,
          };
        })
      );
    }

    return {
      ...question,
      question_media_url: questionMediaUrl || "",
      options:
        processedOptions.length > 0 ? processedOptions : question.options,
      question_media_file: undefined,
    };
  };

 const saveQuestions = async (examIdToUse) => {
  try {
    setIsLoading(true);

    const processedQuestions = await Promise.all(
      questions.map(uploadMediaFiles)
    );

    const savedQuestions = await Promise.all(
      processedQuestions.map(async (question) => {
        const { id, ...questionData } = question;

        const cleanQuestionData = {
          ...questionData,
          correct_answer: questionData.correct_answer?.toString() || "",
          options:
            questionData.options?.map((opt) => ({
              id: opt.id,
              text: opt.text || "",
              image_url: opt.image_url || "",
            })) || [],
        };

        try {
          const response =
            id.toString().length > 10
              ? await examQuestionAPI.create(examIdToUse, cleanQuestionData)
              : await examQuestionAPI.update(examIdToUse, id, cleanQuestionData);

          return response.data;
        } catch (error) {
          console.error("Error saving question:", error);
          throw error;
        }
      })
    );

    await examQuestionAPI.reorder(
      examIdToUse,
      savedQuestions.map((q, index) => ({
        id: q.id,
        order: index + 1,
      }))
    );

    setSuccessMessage(
      examIdToUse ? "Exam updated successfully!" : "Exam created successfully!"
    );
    setShowPreview(true);
  } catch (error) {
    console.error("Error saving questions:", error);
    setErrors({ submit: "Failed to save questions. Please try again." });
  } finally {
    setIsLoading(false);
  }
};


  const handleStep1Next = async () => {
    if (!validateExamDetails()) return;
    setCurrentStep(2);
  };

  const handleSubmit = async () => {
  if (!validateQuestions()) return;

  try {
    const exam = await saveExamDetails();

    if (!examId && exam?.id) {
      setExamId(exam.id);
    }

    await saveQuestions(exam.id);
  } catch (error) {
    console.error("Exam submission failed:", error);
    setErrors({
      submit: "Failed to save exam. Please check your connection and try again.",
    });
  }
};


  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        question_text: "",
        question_type: "text",
        question_media_url: "",
        question_media_file: null,
        answer_type: "multiple_choice",
        options: [
          { id: 1, text: "", image_url: "", image_file: null },
          { id: 2, text: "", image_url: "", image_file: null },
          { id: 3, text: "", image_url: "", image_file: null },
          { id: 4, text: "", image_url: "", image_file: null },
        ],
        correct_answer: "",
        points: 1,
        order: questions.length + 1,
      },
    ]);
  };

  const removeQuestion = (questionId) => {
    setQuestions((prev) =>
      prev
        .filter((q) => q.id !== questionId)
        .map((q, index) => ({ ...q, order: index + 1 }))
    );
  };

  const updateQuestion = (questionId, field, value) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              [field]: value,
              ...(field === "answer_type" && value === "text"
                ? { options: [], correct_answer: "" }
                : field === "answer_type" && value === "image_upload"
                ? { options: [], correct_answer: "" }
                : {}),
            }
          : q
      )
    );
  };

  const updateQuestionOption = (questionId, optionId, field, value) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt) =>
                opt.id === optionId ? { ...opt, [field]: value } : opt
              ),
            }
          : q
      )
    );
  };

  const addOption = (questionId) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId && q.options.length < 6
          ? {
              ...q,
              options: [
                ...q.options,
                {
                  id: Date.now() + Math.random(),
                  text: "",
                  image_url: "",
                  image_file: null,
                },
              ],
            }
          : q
      )
    );
  };

  const removeOption = (questionId, optionId) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId && q.options.length > 2
          ? {
              ...q,
              options: q.options.filter((opt) => opt.id !== optionId),
            }
          : q
      )
    );
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(questions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setQuestions(items.map((q, index) => ({ ...q, order: index + 1 })));
  };

  const resetForm = () => {
    setExamData({
      name: "",
      description: "",
      exam_date: "",
      duration: 30,
      allow_image_upload: false,
    });
    setQuestions([
      {
        id: Date.now(),
        question_text: "",
        question_type: "text",
        question_media_url: "",
        question_media_file: null,
        answer_type: "multiple_choice",
        options: [
          { id: 1, text: "", image_url: "", image_file: null },
          { id: 2, text: "", image_url: "", image_file: null },
          { id: 3, text: "", image_url: "", image_file: null },
          { id: 4, text: "", image_url: "", image_file: null },
        ],
        correct_answer: "",
        points: 1,
        order: 1,
      },
    ]);
    setCurrentStep(1);
    setShowPreview(false);
    setErrors({});
    setSuccessMessage("");
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[
        { step: 1, label: "Exam Details", icon: FileText },
        { step: 2, label: "Questions", icon: HelpCircle },
        { step: 3, label: "Review", icon: Eye },
      ].map(({ step, label, icon: Icon }, index) => (
        <div key={step} className="flex items-center">
          <div
            className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all cursor-pointer ${
              currentStep >= step
                ? "bg-blue-600 border-blue-600 text-white"
                : "border-gray-300 text-gray-400 hover:border-blue-300"
            }`}
            onClick={() => setCurrentStep(step)}
          >
            <Icon className="h-5 w-5" />
          </div>
          <span
            className={`ml-2 font-medium ${
              currentStep >= step ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {label}
          </span>
          {index < 2 && <div className="w-16 h-0.5 bg-gray-300 mx-4" />}
        </div>
      ))}
    </div>
  );

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Exam Created Successfully!
            </h1>
            <p className="text-gray-600">
              Your LSL exam is ready for students.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Exam Summary
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Exam Details
                </h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Name:</span> {examData.name}
                  </p>
                  <p>
                    <span className="font-medium">Duration:</span>{" "}
                    {examData.duration} minutes
                  </p>
                  <p>
                    <span className="font-medium">Questions:</span>{" "}
                    {questions.length}
                  </p>
                  <p>
                    <span className="font-medium">Total Points:</span>{" "}
                    {questions.reduce((sum, q) => sum + q.points, 0)}
                  </p>
                  <p>
                    <span className="font-medium">Image Upload:</span>{" "}
                    {examData.allow_image_upload ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Question Types
                </h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Multiple Choice:</span>{" "}
                    {
                      questions.filter(
                        (q) => q.answer_type === "multiple_choice"
                      ).length
                    }
                  </p>
                  <p>
                    <span className="font-medium">Text Questions:</span>{" "}
                    {questions.filter((q) => q.answer_type === "text").length}
                  </p>
                  <p>
                    <span className="font-medium">Image Upload:</span>{" "}
                    {
                      questions.filter((q) => q.answer_type === "image_upload")
                        .length
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={resetForm}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all"
              >
                Create Another Exam
              </button>
              <button
                onClick={() =>
                  (window.location.href =
                    userRole === "admin" ? "/admin/exams" : "/instructor/exams")
                }
                className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center"
              >
                <Eye className="h-4 w-4 mr-2" />
                View All Exams
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {examId ? "Edit Exam" : "Create New Exam"}
          </h1>
          <p className="text-gray-600">
            Build comprehensive LSL assessments for your students
          </p>
        </div>

        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center"
          >
            <CheckCircle className="h-5 w-5 mr-2" />
            {successMessage}
          </motion.div>
        )}

        {errors.submit && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center"
          >
            <AlertCircle className="h-5 w-5 mr-2" />
            {errors.submit}
          </motion.div>
        )}

        

        <StepIndicator />

        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
            >
              <div className="text-center mb-6">
                <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Exam Details
                </h2>
                <p className="text-gray-600">
                  Set up the basic information for your exam
                </p>
              </div>

              <div className="max-w-2xl mx-auto space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam Name *
                  </label>
                  <input
                    type="text"
                    value={examData.name}
                    onChange={(e) =>
                      setExamData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.name ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="e.g., LSL Basic Signs Assessment"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={examData.description}
                    onChange={(e) =>
                      setExamData((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none ${
                      errors.description ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="Describe what this exam covers..."
                  />
                  {errors.description && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Optional: Associate with Level
                        </label>
                        <select
                          value={examData.level_id || ""}
                          onChange={(e) =>
                            setExamData((prev) => ({
                              ...prev,
                              level_id: e.target.value ? parseInt(e.target.value, 10) : null,
                            }))
                          }
                          className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">-- None --</option>
                          {levelsList.map((level) => (
                            <option key={level.id} value={level.id}>
                              {level.name}
                            </option>
                          ))}
                        </select>
                      </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Exam Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="datetime-local"
                        value={examData.exam_date}
                        onChange={(e) =>
                          setExamData((prev) => ({
                            ...prev,
                            exam_date: e.target.value,
                          }))
                        }
                        className={`w-full pl-10 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration (minutes) *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="number"
                        value={examData.duration}
                        onChange={(e) =>
                          setExamData((prev) => ({
                            ...prev,
                            duration: Number.parseInt(e.target.value) || 0,
                          }))
                        }
                        className={`w-full pl-10 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.duration ? "border-red-500" : "border-gray-200"
                        }`}
                        min="5"
                        max="180"
                      />
                    </div>
                    {errors.duration && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.duration}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Camera className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <span className="font-medium text-gray-700">
                        Allow Image Upload Answers
                      </span>
                      <p className="text-sm text-gray-500">
                        Students can upload images as answers for certain
                        questions
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExamData((prev) => ({
                        ...prev,
                        allow_image_upload: !prev.allow_image_upload,
                      }))
                    }
                    className={`w-14 h-7 rounded-full transition-all ${
                      examData.allow_image_upload
                        ? "bg-blue-500"
                        : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 bg-white rounded-full transition-transform ${
                        examData.allow_image_upload
                          ? "translate-x-7"
                          : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleStep1Next}
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-3 px-8 rounded-lg font-medium hover:shadow-lg transition-all flex items-center"
                  >
                    Next: Add Questions
                    <Plus className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
            >
              <div className="text-center mb-6">
                <HelpCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Exam Questions
                </h2>
                <p className="text-gray-600">
                  Create questions with multimedia support
                </p>
              </div>

              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="questions">
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`space-y-6 transition-colors ${
                        snapshot.isDraggingOver
                          ? "bg-blue-50 rounded-lg p-4"
                          : ""
                      }`}
                    >
                      <AnimatePresence>
                        {questions.map((question, index) => (
                          <Draggable
                            key={question.id}
                            draggableId={question.id.toString()}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <motion.div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className={`p-6 border-2 border-dashed rounded-lg space-y-4 transition-all ${
                                  snapshot.isDragging
                                    ? "border-blue-400 bg-blue-50 shadow-lg rotate-1"
                                    : "border-gray-200 bg-white"
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center">
                                    <div
                                      {...provided.dragHandleProps}
                                      className="flex items-center cursor-move hover:bg-gray-100 rounded p-2 mr-3 transition-colors"
                                    >
                                      <GripVertical className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <span className="font-medium text-gray-700 text-lg">
                                      Question {question.order}
                                      {snapshot.isDragging && (
                                        <span className="ml-2 text-blue-600 text-sm">
                                          (moving...)
                                        </span>
                                      )}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <select
                                      value={question.points}
                                      onChange={(e) =>
                                        updateQuestion(
                                          question.id,
                                          "points",
                                          Number.parseInt(e.target.value)
                                        )
                                      }
                                      className="px-3 py-1 border border-gray-200 rounded text-sm"
                                    >
                                      {[1, 2, 3, 4, 5].map((point) => (
                                        <option key={point} value={point}>
                                          {point} pt{point > 1 ? "s" : ""}
                                        </option>
                                      ))}
                                    </select>
                                    {questions.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          removeQuestion(question.id)
                                        }
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded p-2 transition-all"
                                      >
                                        <Trash2 className="h-5 w-5" />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                  {[
                                    { type: "text", icon: Type, label: "Text" },
                                    {
                                      type: "image",
                                      icon: ImageIcon,
                                      label: "Image",
                                    },
                                    {
                                      type: "video",
                                      icon: Video,
                                      label: "Video",
                                    },
                                  ].map(({ type, icon: Icon, label }) => (
                                    <button
                                      key={type}
                                      type="button"
                                      onClick={() =>
                                        updateQuestion(
                                          question.id,
                                          "question_type",
                                          type
                                        )
                                      }
                                      className={`flex items-center justify-center space-x-2 p-3 rounded-lg border-2 transition-all ${
                                        question.question_type === type
                                          ? "border-blue-500 bg-blue-50 text-blue-700"
                                          : "border-gray-200 hover:border-blue-300"
                                      }`}
                                    >
                                      <Icon className="h-4 w-4" />
                                      <span className="text-sm font-medium">
                                        {label}
                                      </span>
                                    </button>
                                  ))}
                                </div>

                                <div className="space-y-4">
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      Question Text *
                                    </label>
                                    <textarea
                                      value={question.question_text}
                                      onChange={(e) =>
                                        updateQuestion(
                                          question.id,
                                          "question_text",
                                          e.target.value
                                        )
                                      }
                                      className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-20 resize-none ${
                                        errors[`question_${question.id}_text`]
                                          ? "border-red-500"
                                          : "border-gray-200"
                                      }`}
                                      placeholder="Enter your question here..."
                                    />
                                    {errors[`question_${question.id}_text`] && (
                                      <p className="text-red-500 text-sm mt-1">
                                        {errors[`question_${question.id}_text`]}
                                      </p>
                                    )}
                                  </div>

                                  {question.question_type !== "text" && (
                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 mb-2">
                                        {question.question_type === "image"
                                          ? "Question Image"
                                          : "Question Video"}
                                      </label>
                                      <div className="flex items-center justify-center w-full">
                                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            {question.question_media_file ? (
                                              <>
                                                {question.question_type ===
                                                "image" ? (
                                                  <ImageIcon className="w-8 h-8 mb-2 text-green-500" />
                                                ) : (
                                                  <Video className="w-8 h-8 mb-2 text-green-500" />
                                                )}
                                                <p className="text-sm text-green-600 font-medium">
                                                  {
                                                    question.question_media_file
                                                      .name
                                                  }
                                                </p>
                                                {uploadProgress[
                                                  `question_${question.id}_media`
                                                ] && (
                                                  <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                                                    <div
                                                      className="bg-blue-600 h-2.5 rounded-full"
                                                      style={{
                                                        width: `${
                                                          uploadProgress[
                                                            `question_${question.id}_media`
                                                          ]
                                                        }%`,
                                                      }}
                                                    ></div>
                                                  </div>
                                                )}
                                              </>
                                            ) : question.question_media_url ? (
                                              <>
                                                {question.question_type ===
                                                "image" ? (
                                                  <ImageIcon className="w-8 h-8 mb-2 text-green-500" />
                                                ) : (
                                                  <Video className="w-8 h-8 mb-2 text-green-500" />
                                                )}
                                                <p className="text-sm text-green-600 font-medium">
                                                  Media uploaded
                                                </p>
                                              </>
                                            ) : (
                                              <>
                                                <Upload className="w-8 h-8 mb-2 text-gray-400" />
                                                <p className="mb-2 text-sm text-gray-500">
                                                  <span className="font-semibold">
                                                    Click to upload
                                                  </span>
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                  {question.question_type ===
                                                  "image"
                                                    ? "PNG, JPG, GIF (MAX. 5MB)"
                                                    : "MP4, AVI, MOV (MAX. 50MB)"}
                                                </p>
                                              </>
                                            )}
                                          </div>
                                          <input
                                            type="file"
                                            className="hidden"
                                            accept={
                                              question.question_type === "image"
                                                ? "image/*"
                                                : "video/*"
                                            }
                                            onChange={(e) => {
                                              const file = e.target.files?.[0];
                                              if (file) {
                                                updateQuestion(
                                                  question.id,
                                                  "question_media_file",
                                                  file
                                                );
                                              }
                                            }}
                                          />
                                        </label>
                                      </div>
                                        {errors[`question_${question.id}_media`] && (
                                  <p className="text-red-500 text-sm mt-1">
                                    {errors[`question_${question.id}_media`]}
                                  </p>
                                )}
                                    </div>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Answer Type
                                  </label>
                                  <div className="grid grid-cols-3 gap-2">
                                    {[
                                      {
                                        type: "multiple_choice",
                                        label: "Multiple Choice",
                                      },
                                      { type: "text", label: "Text Answer" },
                                      ...(examData.allow_image_upload
                                        ? [
                                            {
                                              type: "image_upload",
                                              label: "Image Upload",
                                            },
                                          ]
                                        : []),
                                    ].map(({ type, label }) => (
                                      <button
                                        key={type}
                                        type="button"
                                        onClick={() =>
                                          updateQuestion(
                                            question.id,
                                            "answer_type",
                                            type
                                          )
                                        }
                                        className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                                          question.answer_type === type
                                            ? "border-green-500 bg-green-50 text-green-700"
                                            : "border-gray-200 hover:border-green-300"
                                        }`}
                                      >
                                        {label}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                {question.answer_type === "multiple_choice" && (
                                  <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                      <label className="block text-sm font-medium text-gray-700">
                                        Answer Options
                                      </label>
                                      <button
                                        type="button"
                                        onClick={() => addOption(question.id)}
                                        disabled={question.options.length >= 6}
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                      >
                                        + Add Option
                                      </button>
                                    </div>

                                    <div className="space-y-3">
                                      {question.options.map(
                                        (option, optIndex) => (
                                          <div
                                            key={option.id}
                                            className="flex items-center space-x-3"
                                          >
                                            <input
                                              type="radio"
                                              name={`correct_${question.id}`}
                                              checked={
                                                question.correct_answer ===
                                                option.id.toString()
                                              }
                                              onChange={() =>
                                                updateQuestion(
                                                  question.id,
                                                  "correct_answer",
                                                  option.id.toString()
                                                )
                                              }
                                              className="w-4 h-4 text-blue-600"
                                            />
                                            <span className="text-sm font-medium text-gray-600 w-8">
                                              {String.fromCharCode(
                                                65 + optIndex
                                              )}
                                              
                                            </span>
                                            <input
                                              type="text"
                                              value={option.text}
                                              onChange={(e) =>
                                                updateQuestionOption(
                                                  question.id,
                                                  option.id,
                                                  "text",
                                                  e.target.value
                                                )
                                              }
                                              className={`flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                errors[
                                                  `question_${question.id}_option_${option.id}`
                                                ]
                                                  ? "border-red-500"
                                                  : "border-gray-200"
                                              }`}
                                              placeholder={`Option ${String.fromCharCode(
                                                65 + optIndex
                                              )}`}
                                            />
                                              {/* <div className="flex items-center space-x-2">
                                              <label className="flex items-center justify-center w-10 h-10 border-2 border-gray-300 border-dashed rounded cursor-pointer hover:border-blue-400 transition-colors">
                                                {option.image_file ? (
                                                  <ImageIcon className="w-5 h-5 text-green-500" />
                                                ) : option.image_url ? (
                                                  <ImageIcon className="w-5 h-5 text-blue-500" />
                                                ) : (
                                                  <Upload className="w-4 h-4 text-gray-400" />
                                                )}
                                                <input
                                                  type="file"
                                                  className="hidden"
                                                  accept="image/*"
                                                  onChange={(e) => {
                                                    const file =
                                                      e.target.files?.[0];
                                                    if (file) {
                                                      updateQuestionOption(
                                                        question.id,
                                                        option.id,
                                                        "image_file",
                                                        file
                                                      );
                                                    }
                                                  }}
                                                />
                                              </label>
                                              {question.options.length > 2 && (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    removeOption(
                                                      question.id,
                                                      option.id
                                                    )
                                                  }
                                                  className="text-red-500 hover:text-red-700 p-1"
                                                >
                                                  <X className="h-4 w-4" />
                                                </button>
                                              )}
                                            </div> */}
                                          </div>
                                        )
                                      )}
                                    </div>

                                    {errors[
                                      `question_${question.id}_correct`
                                    ] && (
                                      <p className="text-red-500 text-sm">
                                        {
                                          errors[
                                            `question_${question.id}_correct`
                                          ]
                                        }
                                      </p>
                                    )}
                                  </div>
                                )}

                               {question.answer_type === "text" && (
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      Expected Answer (for reference)
                                    </label>
                                    <textarea
                                      value={question.correct_answer}
                                      onChange={(e) =>
                                        updateQuestion(
                                          question.id,
                                          "correct_answer",
                                          e.target.value
                                        )
                                      }
                                      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-16 resize-none ${
                                        errors[`question_${question.id}_correct`] ? "border-red-500" : "border-gray-200"
                                      }`}
                                      placeholder="Sample correct answer for manual grading reference..."
                                    />
                                    {errors[`question_${question.id}_correct`] && (
                                      <p className="text-red-500 text-sm mt-1">
                                        {errors[`question_${question.id}_correct`]}
                                      </p>
                                    )}
                                  </div>
                                )}


                                {question.answer_type === "image_upload" && (
                                  <div className="space-y-4">
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                      <div className="flex items-center space-x-2 mb-2">
                                        <Camera className="h-5 w-5 text-blue-600" />
                                        <span className="font-medium text-blue-800">
                                          Image Upload Question
                                        </span>
                                      </div>
                                      <p className="text-sm text-blue-700">
                                        Students will be able to upload an image
                                        as their answer.
                                      </p>
                                    </div>

                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Expected Correct Answer (Text
                                        Description) *
                                      </label>
                                 <textarea
                                      value={question.correct_answer}
                                      onChange={(e) =>
                                        updateQuestion(
                                          question.id,
                                          "correct_answer",
                                          e.target.value
                                        )
                                      }
                                      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-16 resize-none ${
                                        errors[`question_${question.id}_correct_text`] ? "border-red-500" : "border-gray-200"
                                      }`}
                                      placeholder="Describe what the correct image should contain..."
                                    />
                                    {errors[`question_${question.id}_correct_text`] && (
                                      <p className="text-red-500 text-sm mt-1">
                                        {errors[`question_${question.id}_correct_text`]}
                                      </p>
                                    )}

                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </Draggable>
                        ))}
                      </AnimatePresence>
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>

              <div className="flex justify-center mt-6">
                <button
                  type="button"
                  onClick={addQuestion}
                  className="bg-green-100 text-green-700 py-3 px-6 rounded-lg font-medium hover:bg-green-200 transition-all flex items-center"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Question
                </button>
              </div>

              <div className="flex justify-between pt-6 border-t border-gray-200 mt-8">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all"
                >
                  Back to Details
                </button>
                <button
                  onClick={() => {
                    if (validateQuestions()) {
                      setCurrentStep(3);
                    }
                  }}
                  className="bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all flex items-center"
                >
                  Review Exam
                  <Eye className="h-4 w-4 ml-2" />
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
            >
              <div className="text-center mb-6">
                <Eye className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Review & Publish
                </h2>
                <p className="text-gray-600">
                  Review your exam before making it available to students
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-8">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Exam Summary
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p>
                        <span className="font-medium">Name:</span>{" "}
                        {examData.name}
                      </p>
                      <p>
                        <span className="font-medium">Duration:</span>{" "}
                        {examData.duration} minutes
                      </p>
                      <p>
                        <span className="font-medium">Questions:</span>{" "}
                        {questions.length}
                      </p>
                      <p>
                        <span className="font-medium">Total Points:</span>{" "}
                        {questions.reduce((sum, q) => sum + q.points, 0)}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p>
                        <span className="font-medium">Exam Date:</span>{" "}
                        {examData.exam_date
                          ? new Date(examData.exam_date).toLocaleString()
                          : "Not set"}
                      </p>
                      <p>
                        <span className="font-medium">Image Upload:</span>{" "}
                        {examData.allow_image_upload ? "Enabled" : "Disabled"}
                      </p>
                      <p>
                        <span className="font-medium">Question Types:</span>
                      </p>
                      <div className="text-sm text-gray-600 ml-4">
                        <p>
                          • Multiple Choice:{" "}
                          {
                            questions.filter(
                              (q) => q.answer_type === "multiple_choice"
                            ).length
                          }
                        </p>
                        <p>
                          • Text:{" "}
                          {
                            questions.filter((q) => q.answer_type === "text")
                              .length
                          }
                        </p>
                        <p>
                          • Image Upload:{" "}
                          {
                            questions.filter(
                              (q) => q.answer_type === "image_upload"
                            ).length
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Questions Preview
                  </h3>
                  <div className="space-y-4">
                    {questions.map((question, index) => (
                      <div
                        key={question.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-medium text-gray-800">
                            Question {index + 1} ({question.points} pt
                            {question.points > 1 ? "s" : ""})
                          </h4>
                          <div className="flex items-center space-x-2 text-xs">
                            {question.question_type !== "text" && (
                              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                {question.question_type}
                              </span>
                            )}
                            <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">
                              {question.answer_type.replace("_", " ")}
                            </span>
                          </div>
                        </div>
                        {/* Question text */}
                        <p className="text-gray-700 mb-3 whitespace-pre-wrap">
                          {question.question_text}
                        </p>
                        {/* Question media */}
                        {question.question_media_url && (
                          <div className="mb-3">
                            {question.question_type === "image" ? (
                              <img
                                src={question.question_media_url}
                                alt="Question media"
                                className="max-h-40 rounded-lg"
                              />
                            ) : question.question_type === "video" ? (
                              <video controls className="max-h-40 rounded-lg">
                                <source
                                  src={question.question_media_url}
                                  type="video/mp4"
                                />
                              </video>
                            ) : null}
                          </div>
                        )}
                        {/* Answer section */}
                        {question.answer_type === "multiple_choice" && (
                          <div className="space-y-2">
                            {question.options?.map((option, optIndex) => (
                              <div
                                key={option.id}
                                className={`flex items-center space-x-2 p-2 rounded ${
                                  question.correct_answer ===
                                  option.id.toString()
                                    ? "bg-green-50 border border-green-200"
                                    : "bg-gray-50"
                                }`}
                              >
                                <span className="text-sm font-medium w-6">
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                <span className="text-sm whitespace-pre-wrap">
                                  {option.text}
                                </span>
                                {option.image_url && (
                                  <div className="flex items-center">
                                    <ImageIcon className="h-4 w-4 text-blue-500 ml-2" />
                                    <span className="text-xs text-gray-500 ml-1">
                                      (image)
                                    </span>
                                  </div>
                                )}
                                {question.correct_answer ===
                                  option.id.toString() && (
                                  <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                        {question.answer_type === "text" &&
                          question.correct_answer && (
                            <div className="bg-gray-50 p-3 rounded">
                              <p className="text-sm font-medium text-gray-600">
                                Sample Answer:
                              </p>
                              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                {question.correct_answer}
                              </p>
                            </div>
                          )}
                        {question.answer_type === "image_upload" && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-gray-600">
                              Correct Answer Description:
                            </p>
                            <div className="bg-gray-50 p-3 rounded">
                              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                {question.correct_answer ||
                                  "No description provided"}
                              </p>
                            </div>
                            <p className="text-sm text-blue-700">
                              Students will upload an image as their answer
                            </p>
                          </div>
                        )}{" "}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all"
                  >
                    Back to Questions
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-8 rounded-lg font-medium hover:shadow-lg transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        {examId ? "Updating..." : "Creating..."}
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        {examId ? "Update Exam" : "Create Exam"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ExamBuilder;
