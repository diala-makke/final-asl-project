import { useState, useEffect, useContext , useMemo } from "react";

 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { levelAPI, courseAPI, lessonAPI, videoAPI, userAPI } from "../../api";

import {
  Plus,
  ChevronRight,
  ChevronLeft,
  Video,
  BookOpen,
  Layers,
  GraduationCap,
  GripVertical,
  Trash2,
  Save,
  Play,
  DollarSign,
  Lock,
  Unlock,
  Move,
  Upload,
  FileVideo,
  Check,
  Eye,
  ArrowRight,
} from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

const CourseBuilder = ({ userRole = "admin" }) => {
  const { user, loading } = useContext(AuthContext);

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [instructors, setInstructors] = useState([]);

  const [levels, setLevels] = useState([]);
  const [courses, setCourses] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [videos, setVideos] = useState([]);
  const [courseSearchQuery, setCourseSearchQuery] = useState("");


  const [levelForm, setLevelForm] = useState({
    name: "",
    is_paid: false,
    price: 0,
  });

const [courseForm, setCourseForm] = useState({
  title: "",
  description: "",
  level_id: "",
  user_id: "",
});

console.log("Submitting course with instructor ID:", courseForm.user_id);


  const [videoForms, setVideoForms] = useState([
    {
      id: Date.now(),
      title: "",
      description: "",
      video_url: "",
      video_file: null,
      duration_minutes: 0,
      order: 1,
      lesson_id: "",
    },
  ]);

  const [lessonForm, setLessonForm] = useState({
    title: "",
    course_id: "",
    order: 1,
  });

  const [uploadProgress, setUploadProgress] = useState({});
  const [showCoursePreview, setShowCoursePreview] = useState(false);

  useEffect(() => {
    const fetchInstructors = async () => {
      if (user?.role_id === 1) {
        try {
          const res = await userAPI.getInstructors();
          setInstructors(res.data);
        } catch (err) {
          console.error("Failed to fetch instructors", err);
        }
      }
    };

    fetchInstructors();
  }, [user]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await courseAPI.getAll();
        console.log("Courses from API:", res.data);
        setCourses(res.data);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      }
    };

    fetchCourses();
  }, []);

  useEffect(() => {
    const fetchLevels = async () => {
      try {
        const res = await levelAPI.getAll();
        console.log("Levels from API:", res.data);
        setLevels(res.data);
      } catch (err) {
        console.error("Failed to fetch levels:", err);
      }
    };

    fetchLevels();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-600">
        <p className="text-lg font-medium">Checking authentication...</p>
      </div>
    );
  }

  const handleLevelSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = {
        ...levelForm,
        price: levelForm?.price > 0 ? levelForm.price : 0,
      };

      console.log("formdata levels", formData)

      const res = await levelAPI.create(formData);
      const newLevel = res.data;

      setLevels([...levels, newLevel]);
      setLevelForm({ name: "", is_paid: false, price: 0 });
      setSelectedLevel(newLevel.level);
      setCourseForm((prev) => ({ ...prev, level_id: newLevel.id }));
      setCurrentStep(2);
    } catch (err) {
      console.error("Error creating level:", err);
    }
  };
  const getNextCourseOrder = (levelId) => {
    const levelCourses = courses.filter((c) => c.level_id === levelId);
    const orders = levelCourses.map((c) => c.order || 0);
    return orders.length > 0 ? Math.max(...orders) + 1 : 1;
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();

    if (!selectedLevel || !user) {
      console.error("Level or user is not selected.");
      return;
    }

    if (selectedCourse) {
      console.log("Using existing course:", selectedCourse);
      setCurrentStep(3);
      return;
    }

    try {
      const nextOrder = getNextCourseOrder(selectedLevel.id);

      const courseData = {
            title: courseForm.title,
            description: courseForm.description,
            level_id: selectedLevel.id,
            order: nextOrder,
            };

            if (user?.role_id === 1 && courseForm.user_id) {
            courseData.user_id = courseForm.user_id;
            }

      const res = await courseAPI.create(courseData);
      const newCourse = res.data;

      setCourses([...courses, newCourse]);
      setCourseForm({ title: "", description: "", level_id: "", user_id: "" }); 
      setSelectedCourse(newCourse);
      setCurrentStep(3);
    } catch (err) {
      console.error("Error creating course:", err);
      alert("Something went wrong. Please check your role or try again.");
    }
  };

  const getNextLessonOrder = (courseId) => {
    const courseLessons = lessons.filter((l) => l.course_id === courseId);
    const orders = courseLessons.map((l) => l.order || 0);
    return orders.length > 0 ? Math.max(...orders) + 1 : 1;
  };

  const handleLessonSubmit = async (e) => {
    e.preventDefault();

    try {
      const nextLessonOrder = getNextLessonOrder(selectedCourse.id);

      const lessonData = {
        ...lessonForm,
        course_id: selectedCourse.id,
        order: nextLessonOrder,
      };

      if (user?.role_id === 1 && lessonForm.user_id) {
        lessonData.user_id = lessonForm.user_id;
      }

      const res = await lessonAPI.create(lessonData);
      const newLesson = res.data;

      const updatedLessonsRes = await courseAPI.getLessonsByCourse(
        selectedCourse.id
      );
      const updatedLessons = Array.isArray(updatedLessonsRes.data)
        ? updatedLessonsRes.data
        : updatedLessonsRes.data?.lessons || [];

      setLessons(updatedLessons);
      setSelectedLesson(newLesson);

      setLessonForm({
        title: "",
        course_id: "",
        user_id: "",
        duration_minutes: 0,
        order: 1,
      });

      setCurrentStep(4);
    } catch (err) {
      console.error("Error creating lesson:", err);
    }
  };

  const handleCourseReorder = async (result) => {
    if (!result.destination) return;

    const levelCourses = courses
      .filter((course) =>
        selectedLevel ? course.level_id === selectedLevel.id : true
      )
      .sort((a, b) => a.order - b.order);

    const reorderedCourses = Array.from(levelCourses);
    const [movedItem] = reorderedCourses.splice(result.source.index, 1);
    reorderedCourses.splice(result.destination.index, 0, movedItem);

    const updatedCourses = reorderedCourses.map((course, index) => ({
      ...course,
      order: index + 1,
    }));

    const otherCourses = courses.filter((course) =>
      selectedLevel ? course.level_id !== selectedLevel.id : false
    );

    const newCourses = [...otherCourses, ...updatedCourses];
    setCourses(newCourses);

    try {
      console.log("Sending reorder payload:", {
        level_id: selectedLevel.id,
        courses: updatedCourses,
      });

      await courseAPI.reorder({
        level_id: selectedLevel.id,
        courses: updatedCourses,
      });
      console.log("Course order updated successfully.");
    } catch (err) {
      console.error("Failed to reorder courses:", err);

      setCourses(courses);
    }
  };

  const handleLessonReorder = async (result) => {
    if (!result.destination) return;

    const courseLessons = lessons
      .filter((lesson) =>
        selectedCourse ? lesson.course_id === selectedCourse.id : true
      )
      .sort((a, b) => a.order - b.order);

    const reorderedLessons = Array.from(courseLessons);
    const [movedItem] = reorderedLessons.splice(result.source.index, 1);
    reorderedLessons.splice(result.destination.index, 0, movedItem);

    const updatedLessons = reorderedLessons.map((lesson, index) => ({
      ...lesson,
      order: index + 1,
    }));

    const otherLessons = lessons.filter((lesson) =>
      selectedCourse ? lesson.course_id !== selectedCourse.id : false
    );

    const newLessons = [...otherLessons, ...updatedLessons];
    setLessons(newLessons);

    try {
      await lessonAPI.reorder({
        course_id: selectedCourse.id,
        lessons: updatedLessons,
      });
      console.log("Lesson order updated successfully.");
    } catch (err) {
      console.error("Failed to reorder lessons:", err);

      setLessons(lessons);
    }
  };

 const handleVideoSubmit = async (e) => {
  e.preventDefault();

  try {
    let totalLessonDuration = 0;

    // Upload each video
    for (const form of videoForms) {
      const hasFile = !!form.video_file;
      const formData = new FormData();

      formData.append("lesson_id", selectedLesson.id);
      formData.append("title", form.title);
      formData.append("description", form.description || "");
      formData.append("duration_minutes", form.duration_minutes || 0);
      formData.append("order", form.order || 1);

      if (hasFile) {
        formData.append("video_file", form.video_file);
      } else if (form.video_url) {
        formData.append("video_url", form.video_url);
      }

      const res = await videoAPI.create(formData);
      console.log("Uploaded video:", res.data);

      totalLessonDuration += form.duration_minutes || 0;
    }

    // Update lesson with total video duration
    await lessonAPI.update(selectedLesson.id, {
      duration_minutes: totalLessonDuration,
    });

    console.log("Lesson updated with duration:", totalLessonDuration);

    // Update course duration based on all lessons
    const allLessonsRes = await courseAPI.getLessonsByCourse(selectedCourse.id);
    const lessonsArray = Array.isArray(allLessonsRes.data)
      ? allLessonsRes.data
      : allLessonsRes.data?.lessons || [];

    const totalCourseMinutes = lessonsArray.reduce(
      (sum, lesson) => sum + (lesson.duration_minutes || 0),
      0
    );

    const courseDurationHours = Number((totalCourseMinutes / 60).toFixed(2));

    console.log("Course updated with duration:", courseDurationHours);

    await courseAPI.update(selectedCourse.id, {
      duration: courseDurationHours,
    });

    // ✅ Fetch videos for the current lesson to show in course summary
    const updatedVideosRes = await videoAPI.getByLesson(selectedLesson.id);
    setVideos(updatedVideosRes.data || []); // <--- This is the fix

    setShowCoursePreview(true);
  } catch (err) {
    console.error(
      "Error uploading videos or updating durations:",
      err.response?.data || err
    );
    alert("Video upload failed or duration update failed. Please try again.");
  }
};


  const simulateFileUpload = (formId, file) => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress((prev) => ({ ...prev, [formId]: progress }));

        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploadProgress((prev) => {
              const newProgress = { ...prev };
              delete newProgress[formId];
              return newProgress;
            });
            resolve();
          }, 500);
        }
      }, 200);
    });
  };

  const addVideoForm = () => {
    setVideoForms([
      ...videoForms,
      {
        id: Date.now(),
        title: "",
        description: "",
        video_url: "",
        video_file: null,
        duration_minutes: 0,
        order: videoForms.length + 1,
        lesson_id: selectedLesson?.id || "",
      },
    ]);
  };

  const removeVideoForm = (id) => {
    const updatedForms = videoForms.filter((form) => form.id !== id);
    const reorderedForms = updatedForms.map((form, index) => ({
      ...form,
      order: index + 1,
    }));
    setVideoForms(reorderedForms);
  };

  const updateVideoForm = (id, field, value) => {
    setVideoForms((prev) =>
      prev.map((form) => (form.id === id ? { ...form, [field]: value } : form))
    );
  };

  const handleFileUpload = (formId, file) => {
    if (!file) return;

    const video = document.createElement("video");
    video.preload = "metadata";

    video.onloadedmetadata = function () {
      window.URL.revokeObjectURL(video.src);
      const durationSeconds = video.duration;
      const durationMinutes = Math.ceil(durationSeconds / 60);

      updateVideoForm(formId, "video_file", file);
      updateVideoForm(formId, "duration_minutes", durationMinutes);
    };

    video.onerror = function () {
      console.error("Failed to read video metadata.");
    };

    video.src = URL.createObjectURL(file);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(videoForms);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const reorderedVideos = items.map((video, index) => ({
      ...video,
      order: index + 1,
    }));

    setVideoForms(reorderedVideos);
  };

  const goToNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[
        { step: 1, label: "Level", icon: Layers },
        { step: 2, label: "Course", icon: BookOpen },
        { step: 3, label: "Lesson", icon: GraduationCap },
        { step: 4, label: "Videos", icon: Video },
      ].map(({ step, label, icon: Icon }, index) => (
        <div key={step} className="flex items-center">
          <div
            className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
              currentStep >= step
                ? "bg-blue-600 border-blue-600 text-white"
                : currentStep === step - 1
                ? "bg-blue-100 border-blue-300 text-blue-600"
                : "border-gray-300 text-gray-400"
            }`}
          >
            {currentStep > step ? (
              <Check className="h-5 w-5" />
            ) : (
              <Icon className="h-5 w-5" />
            )}
          </div>
          <span
            className={`ml-2 font-medium ${
              currentStep >= step ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {label}
          </span>
          {index < 3 && <ChevronRight className="h-5 w-5 text-gray-400 mx-4" />}
        </div>
      ))}
    </div>
  );

  if (showCoursePreview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Course Created Successfully!
            </h1>
            <p className="text-gray-600">
              Your LSL course has been created and is ready for students.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Course Summary
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Course Details
                </h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Level:</span>{" "}
                    {selectedLevel?.name}
                  </p>
                  <p>
                    <span className="font-medium">Course:</span>{" "}
                    {selectedCourse?.title}
                  </p>
                  <p>
                    <span className="font-medium">Type:</span>{" "}
                    {selectedLevel?.is_paid
                      ? `Paid ($${selectedLevel?.price})`
                      : "Free"}
                  </p>

                  <p>
                    <span className="font-medium">Lessons:</span>{" "}
                    {
                      lessons.filter((l) => l.course_id === selectedCourse?.id)
                        .length
                    }
                  </p>
                  <p>
                    <span className="font-medium">Videos:</span>{" "}
                    {
                      videos.filter((v) => v.lesson_id === selectedLesson?.id)
                        .length
                    }
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Recent Videos
                </h3>
                <div className="space-y-2">
                  {videos.slice(-3).map((video, index) => (
                    <div
                      key={`${video.id}-${index}`}
                      className="flex items-center text-sm"
                    >
                      <Play className="h-4 w-4 text-red-600 mr-2" />
                      <span className="truncate">{video.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={() => {
                  setShowCoursePreview(false);
                  setCurrentStep(1);
                  setSelectedLevel(null);
                  setSelectedCourse(null);
                  setSelectedLesson(null);
                }}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all"
              >
                Create Another Course
              </button>
              <button
                onClick={() => {
                  if (user?.role_id === 1) {
                    window.location.href = "/admin/course-admin";
                  } else if (user?.role_id === 2) {
                    window.location.href = "/instructor/courses";
                  } else {
                    window.location.href = "/courses";
                  }
                }}
                className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center"
              >
                <Eye className="h-4 w-4 mr-2" />
                View All Courses
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Course Builder
          </h1>
          <p className="text-gray-600">
            Create comprehensive LSL courses step by step
          </p>
        </div>

        <StepIndicator />

        {/* Step Content */}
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
                <Layers className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Create Level
                </h2>
                <p className="text-gray-600">
                  Start by defining the difficulty level
                </p>
              </div>

              <form onSubmit={handleLevelSubmit} className="max-w-md mx-auto">
                {/* Input for level name */}
                <input
                  type="text"
                  placeholder="Level name (e.g., Beginner, Intermediate, Advanced)"
                  value={levelForm.name}
                  onChange={(e) =>
                    setLevelForm({ ...levelForm, name: e.target.value })
                  }
                  className="w-full p-4 border border-gray-200 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                  required
                />

                {/* 👇 Move payment controls here */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Level Type
                  </label>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      {levelForm.is_paid ? (
                        <Lock className="h-5 w-5 text-orange-600 mr-2" />
                      ) : (
                        <Unlock className="h-5 w-5 text-green-600 mr-2" />
                      )}
                      <span className="font-medium">
                        {levelForm.is_paid ? "Paid Level" : "Free Level"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLevelForm((prev) => ({
                          ...prev,
                          is_paid: !prev.is_paid,
                        }))
                      }
                      className={`w-14 h-7 rounded-full transition-all ${
                        levelForm.is_paid ? "bg-orange-500" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`w-6 h-6 bg-white rounded-full transition-transform ${
                          levelForm.is_paid
                            ? "translate-x-7"
                            : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {levelForm.is_paid && (
                  <div className="mb-4 flex items-center">
                    <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                    <input
                      type="number"
                      placeholder="Level price"
                      value={levelForm.price}
                      onChange={(e) =>
                        setLevelForm((prev) => ({
                          ...prev,
                          price: Number.parseFloat(e.target.value) || 0,
                        }))
                      }
                      className="flex-1 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="0"
                      step="0.01"
                    />
                  </div>
                )}

                {/* 👇 Existing Levels List */}
                <div className="mb-6">
                  <h3 className="font-medium text-gray-700 mb-3">
                    Existing Levels
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="grid grid-cols-1 gap-2">
                      {levels.map((level) => (
                        <div
                          key={level.id}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            selectedLevel?.id === level.id
                              ? "border-blue-500 bg-blue-100"
                              : "border-gray-200 hover:border-blue-300"
                          }`}
                          onClick={() => {
                            setSelectedLevel(level);
                            setCourseForm((prev) => ({
                              ...prev,
                              level_id: level.id,
                            }));
                          }}
                        >
                          <h4 className="text-lg font-semibold text-gray-800">
                            {level.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {(level.price > 0)
                              ? `Paid ($${level.price})`
                              : "Free"}{" "}
                            –{" "}
                            {
                              courses.filter((c) => c.level_id === level.id)
                                .length
                            }{" "}
                            courses
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                  >
                    <Plus className="h-4 w-4 inline mr-2" />
                    Create New Level
                  </button>
                  {selectedLevel && (
                    <button
                      type="button"
                      onClick={goToNextStep}
                      className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                    >
                      Use Selected Level
                      <ArrowRight className="h-4 w-4 inline ml-2" />
                    </button>
                  )}
                </div>
              </form>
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
              <DragDropContext onDragEnd={handleCourseReorder}>
                <div className="text-center mb-6">
                  <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-800">
                    Create Course
                  </h2>
                  <p className="text-gray-600">
                    Adding course to:{" "}
                    <span className="font-medium text-green-600">
                      {selectedLevel?.name}
                    </span>
                  </p>
                </div>

                <form
                  onSubmit={handleCourseSubmit}
                  className="max-w-md mx-auto space-y-4"
                >
                  <div className="mb-4">
                   
                  
                  </div>

                  {user?.role_id === 1 && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                            Assign Instructor to This Course
                            </label>
                            <select
                            value={courseForm.user_id || ""}
                            onChange={(e) =>
                                setCourseForm((prev) => ({
                                ...prev,
                                user_id: Number(e.target.value), 

                                }))
                            }
                            className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                            <option value="">-- Select Instructor --</option>
                            {instructors.map((instructor) => (
                                <option key={instructor.id} value={instructor.id}>
                                {instructor.name} ({instructor.email})
                                </option>
                            ))}
                            </select>
                        </div>
                        )}

                
                  {/* <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Existing Course
                    </label> */}
                    {/* <select
                      value={selectedCourse?.id?.toString() || ""}
                      onChange={(e) => {
                        const courseId = Number(e.target.value);
                        if (courseId) {
                          const selected = courses.find(
                            (course) => course.id === courseId
                          );
                          if (selected) {
                            setSelectedCourse(selected);
                            setCourseForm({
                              title: selected.title || "",
                              description: selected.description || "",
                              level_id:
                                selected.level_id || selectedLevel?.id || "",
                              user_id: selected.user_id || "", 
                            });
                          }
                        } else {
                          setSelectedCourse(null);
                          setCourseForm({
                            title: "",
                            description: "",
                            level_id: selectedLevel?.id || "",
                              user_id: "",
                          });
                        }
                      }}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    > */}
                      {/* <option value="">-- Choose a course --</option>
                      {courses
                        .filter((course) =>
                          selectedLevel
                            ? course.level_id === selectedLevel.id
                            : true
                        )
                        .map((course) => (
                          <option key={course.id} value={course.id}>
                            {course.title} (
                            {levels.find((l) => l.id === course.level_id)
                              ?.name || "No Level"}
                            )
                          </option>
                        ))} */}
                    {/* </select> */}
                  {/* </div> */}
                  

                  {selectedCourse && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCourse(null);
                        setCourseForm({
                          title: "",
                          description: "",
                          level_id: selectedLevel?.id || "",
                          user_id: "",

                        });
                      }}
                      className="text-sm text-red-500 hover:underline mt-1"
                    >
                      Clear selection
                    </button>
                  )}

                  <input
                    type="text"
                    placeholder="Course title"
                    value={courseForm.title}
                    onChange={(e) =>
                      setCourseForm((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    disabled={!!selectedCourse}
                    className={`w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                      selectedCourse
                        ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                        : ""
                    }`}
                    required
                  />

                  <textarea
                    placeholder="Course description"
                    value={courseForm.description}
                    onChange={(e) =>
                      setCourseForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    disabled={!!selectedCourse}
                    className={`w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent h-24 resize-none ${
                      selectedCourse
                        ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                        : ""
                    }`}
                    required
                  />

                  {selectedCourse && (
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Course Order
                      </label>
                      <div className="p-4 border border-gray-200 rounded-lg bg-gray-100 text-gray-700">
                        {selectedCourse.order}
                      </div>
                    </div>
                  )}

                   <label className="block text-sm font-medium text-gray-700 mb-1">
                      Existing Courses
                    </label>
                      <input
                        type="text"
                        placeholder="Search courses..."
                        value={courseSearchQuery}
                        onChange={(e) => setCourseSearchQuery(e.target.value)}
                        className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                        />
                    <Droppable droppableId="courses">
                      {(provided) => (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className="grid grid-cols-1 gap-2 mb-4"
                        >
                            {courses
                            .filter((course) =>
                                selectedLevel ? course.level_id === selectedLevel.id : true
                            )
                            .filter((course) =>
                                course.title.toLowerCase().includes(courseSearchQuery.toLowerCase())
                            )
                            .sort((a, b) => a.order - b.order)
                            .map((course, index) => (
                              <Draggable
                                key={course.id}
                                draggableId={course.id.toString()}
                                index={index}
                              >
                                {(provided, snapshot) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                      selectedCourse?.id === course.id
                                        ? "border-blue-500 bg-blue-100"
                                        : snapshot.isDragging
                                        ? "border-blue-300 bg-blue-50 shadow-lg"
                                        : "border-gray-200 hover:border-blue-300"
                                    }`}
                                    onClick={() => {
                                      setSelectedCourse(course);
                                      setCourseForm({
                                        title: course.title || "",
                                        description: course.description || "",
                                        level_id:
                                          course.level_id ||
                                          selectedLevel?.id ||
                                          "",
                                          user_id: course.user_id || "",

                                      });
                                    }}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <h4 className="text-lg font-semibold text-gray-800">
                                          {course.title}
                                        </h4>
                                        <p className="text-sm text-gray-600">
                                          Order: {course.order} •{" "}
                                          {course.duration} hours
                                        </p>
                                      </div>
                                      <div {...provided.dragHandleProps}>
                                        <GripVertical className="h-5 w-5 text-gray-400" />
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </Draggable>
                            ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={goToPrevStep}
                      className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all"
                    >
                      <ChevronLeft className="h-4 w-4 inline mr-2" />
                      Back
                    </button>
                    {selectedCourse ? (
                      <button
                        type="button"
                        onClick={goToNextStep}
                        className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                      >
                        Use Selected Course
                        <ArrowRight className="h-4 w-4 inline ml-2" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                      >
                        Create Course
                        <ArrowRight className="h-4 w-4 inline ml-2" />
                      </button>
                    )}
                  </div>
                </form>
              </DragDropContext>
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
              <DragDropContext onDragEnd={handleLessonReorder}>
                <div className="text-center mb-6">
                  <GraduationCap className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-800">
                    Create Lesson
                  </h2>
                  <p className="text-gray-600">
                    Adding lesson to:{" "}
                    <span className="font-medium text-purple-600">
                      {selectedCourse?.title}
                    </span>
                  </p>
                </div>

                <form
                  onSubmit={handleLessonSubmit}
                  className="max-w-md mx-auto space-y-4"
                >
                  {user?.role_id === 1 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Assign Instructor to This Lesson
                      </label>
                      <select
                        value={lessonForm.user_id || ""}
                        onChange={(e) =>
                          setLessonForm((prev) => ({
                            ...prev,
                            user_id: e.target.value,
                          }))
                        }
                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required
                      >
                        <option value="">-- Select Instructor --</option>
                        {instructors.map((instructor) => (
                          <option key={instructor.id} value={instructor.id}>
                            {instructor.name} ({instructor.email})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Existing Lessons
                    </label>
                    <Droppable droppableId="lessons">
                      {(provided) => (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className="grid grid-cols-1 gap-2 mb-4"
                        >
                          {lessons
                            .filter((lesson) =>
                              selectedCourse
                                ? lesson.course_id === selectedCourse.id
                                : true
                            )
                            .sort((a, b) => a.order - b.order)
                            .map((lesson, index) => (
                              <Draggable
                                key={lesson.id}
                                draggableId={lesson.id.toString()}
                                index={index}
                              >
                                {(provided, snapshot) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                      selectedLesson?.id === lesson.id
                                        ? "border-purple-500 bg-purple-100"
                                        : snapshot.isDragging
                                        ? "border-purple-300 bg-purple-50 shadow-lg"
                                        : "border-gray-200 hover:border-purple-300"
                                    }`}
                                    onClick={() => setSelectedLesson(lesson)}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <h4 className="text-lg font-semibold text-gray-800">
                                          {lesson.title}
                                        </h4>
                                        <p className="text-sm text-gray-600">
                                          Order: {lesson.order} •{" "}
                                          {lesson.duration_minutes} mins
                                        </p>
                                      </div>
                                      <div {...provided.dragHandleProps}>
                                        <GripVertical className="h-5 w-5 text-gray-400" />
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </Draggable>
                            ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>

                  <input
                    type="text"
                    placeholder="Lesson title"
                    value={lessonForm.title}
                    onChange={(e) =>
                      setLessonForm((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />

                  {selectedLesson && (
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Lesson Order
                      </label>
                      <div className="p-4 border border-gray-200 rounded-lg bg-gray-100 text-gray-700">
                        {selectedLesson.order}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={goToPrevStep}
                      className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all"
                    >
                      <ChevronLeft className="h-4 w-4 inline mr-2" />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                    >
                      Create Lesson
                      <ArrowRight className="h-4 w-4 inline ml-2" />
                    </button>
                  </div>
                </form>
              </DragDropContext>
            </motion.div>
          )}


{/* ADD VIDEO FOR COURSES  */}
    {currentStep === 4 && (
        <motion.div
            key="step4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
        >
            <div className="text-center mb-8">
            <Video className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800">Add Videos</h2>
            <p className="text-gray-600 text-lg">
                Adding videos to: <span className="font-semibold text-red-600">{selectedLesson?.title}</span>
            </p>
            </div>

            <form onSubmit={handleVideoSubmit} className="space-y-10">
            <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="video-forms">
                {(provided, snapshot) => (
                    <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`space-y-6 transition-colors ${snapshot.isDraggingOver ? "bg-blue-50 rounded-lg p-4" : ""}`}
                    >
                    <AnimatePresence>
                        {videoForms.map((form, index) => (
                        <Draggable key={form.id} draggableId={form.id.toString()} index={index}>
                            {(provided, snapshot) => {
                            const previewUrl = useMemo(() => {
                                if (form.video_file) {
                                return URL.createObjectURL(form.video_file);
                                }
                                return form.video_url || null;
                            }, [form.video_file, form.video_url]);

                            useEffect(() => {
                                return () => {
                                if (form.video_file && previewUrl) {
                                    URL.revokeObjectURL(previewUrl);
                                }
                                };
                            }, [form.video_file, previewUrl]);

                            return (
                                <motion.div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className={`p-6 border-2 border-dashed rounded-2xl space-y-6 transition-all ${snapshot.isDragging ? "border-blue-400 bg-blue-50 shadow-lg rotate-1" : "border-gray-200 bg-white"}`}
                                >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                    <div
                                        {...provided.dragHandleProps}
                                        className="flex items-center cursor-move hover:bg-gray-100 rounded p-2 mr-3 transition-colors"
                                    >
                                        <GripVertical className="h-5 w-5 text-gray-400" />
                                        <Move className="h-4 w-4 text-gray-400 ml-1" />
                                    </div>
                                    <span className="font-semibold text-xl text-gray-800">
                                        Video {form.order}
                                        {snapshot.isDragging && (
                                        <span className="ml-2 text-blue-600 text-sm">(moving...)</span>
                                        )}
                                    </span>
                                    </div>
                                    {videoForms.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeVideoForm(form.id)}
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded p-2 transition-all"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                    )}
                                </div>

                                <input
                                    type="text"
                                    placeholder="Video title"
                                    value={form.title}
                                    onChange={(e) => updateVideoForm(form.id, "title", e.target.value)}
                                    className="w-full p-4 border border-gray-200 rounded-lg text-lg font-medium focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    required
                                />

                                <div className="space-y-3">
                                    <div className="flex items-center justify-center w-full">
                                    <label className="flex flex-col items-center justify-center w-full min-h-[350px] border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                        <div className="flex flex-col items-center justify-center pt-6 pb-6 w-full">
                                        {previewUrl ? (
                                            <>
                                            <video
                                                src={previewUrl}
                                                controls
                                                className="w-full h-[30rem] rounded-xl object-contain shadow bg-black"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => document.getElementById(`video-upload-${form.id}`)?.click()}
                                                className="mt-4 text-sm text-blue-600 hover:underline"
                                            >
                                                Choose another video
                                            </button>
                                            </>
                                        ) : (
                                            <>
                                            <Upload className="w-10 h-10 mb-3 text-gray-400" />
                                            <p className="mb-2 text-base text-gray-600">
                                                <span className="font-semibold">Click to upload video</span>
                                            </p>
                                            <p className="text-xs text-gray-500">MP4, AVI, MOV (MAX. 100MB)</p>
                                            </>
                                        )}
                                        </div>
                                        <input
                                        id={`video-upload-${form.id}`}
                                        type="file"
                                        className="hidden"
                                        accept="video/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) handleFileUpload(form.id, file);
                                        }}
                                        />
                                    </label>
                                    </div>

                                    {uploadProgress[form.id] && (
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${uploadProgress[form.id]}%` }}
                                        />
                                    </div>
                                    )}
                                </div>

                                <textarea
                                    placeholder="Video description"
                                    value={form.description}
                                    onChange={(e) => updateVideoForm(form.id, "description", e.target.value)}
                                    className="w-full p-4 border border-gray-200 rounded-lg text-base focus:ring-2 focus:ring-red-500 focus:border-transparent min-h-[120px] resize-y"
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                                    <input
                                        type="number"
                                        value={form.duration_minutes}
                                        onChange={(e) => updateVideoForm(form.id, "duration_minutes", Number.parseInt(e.target.value) || 0)}
                                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                        min="0"
                                    />
                                    </div>
                                    <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                                    <input
                                        type="number"
                                        value={form.order}
                                        readOnly
                                        className="w-full p-4 border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                                    />
                                    </div>
                                </div>
                                </motion.div>
                            );
                            }}
                        </Draggable>
                        ))}
                    </AnimatePresence>
                    {provided.placeholder}
                    </div>
                )}
                </Droppable>
            </DragDropContext>

            <div className="flex justify-center">
                <button
                type="button"
                onClick={addVideoForm}
                className="bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all flex items-center justify-center"
                >
                <Plus className="h-4 w-4 mr-2" />
                Add Another Video
                </button>
            </div>

            <div className="flex space-x-4 pt-4">
                <button
                type="button"
                onClick={goToPrevStep}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all"
                >
                <ChevronLeft className="h-4 w-4 inline mr-2" />
                Back
                </button>
                <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-red-600 to-pink-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center"
                >
                <Save className="h-4 w-4 mr-2" />
                Complete Course
                </button>
            </div>
            </form>
        </motion.div>
    )}


        </AnimatePresence>
      </div>
    </div>
  );
};

export default CourseBuilder;
