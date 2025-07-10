    "use client"

    import { useState, useEffect , useContext} from "react"
    // eslint-disable-next-line no-unused-vars
    import { AnimatePresence, motion } from "framer-motion"
    import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
    import { levelAPI, courseAPI, lessonAPI, videoAPI } from "../../api"; // adjust the path if needed
    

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
    } from "lucide-react"
import { AuthContext } from "../../context/AuthContext";

    const CourseBuilder = ({ userRole = "admin" }) => {


          // for the auth user 
    const { user , loading } = useContext(AuthContext);
    
    const [currentStep, setCurrentStep] = useState(1)
    const [selectedLevel, setSelectedLevel] = useState(null)
    const [selectedCourse, setSelectedCourse] = useState(null)
    const [selectedLesson, setSelectedLesson] = useState(null)

  
   
    // Data states
    const [levels, setLevels] = useState([])
    const [courses, setCourses] = useState([])
    const [lessons, setLessons] = useState([])
    const [videos, setVideos] = useState([])

    // Form states
    //  Update initial levelForm state
    const [levelForm, setLevelForm] = useState({ name: "", is_paid: false, price: 0 })

    // 👇 Remove is_paid and price from courseForm
    const [courseForm, setCourseForm] = useState({
            title: "",
            description: "",
            level_id: "",
            duration: 1, // default value
            // user_id: ""
            });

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
    ])

    const [lessonForm, setLessonForm] = useState({
  title: "",
  course_id: "",
  duration_minutes: 0,
  order: 1,
  image_url: "",
});

    const [uploadProgress, setUploadProgress] = useState({})
    const [showCoursePreview, setShowCoursePreview] = useState(false)

    // Mock data - replace with actual API calls
  useEffect(() => {
const fetchLevels = async () => {
  try {
    const res = await levelAPI.getAll();
    console.log("Levels from API:", res.data); // ["one", "two"]
    const wrapped = res.data.map((name, index) => ({
      id: index + 1,
      name,
      is_paid: false,
      price: 0
    }));
    setLevels(wrapped);
  } catch (err) {
    console.error("Failed to fetch levels:", err);
  }
};

  fetchLevels();
}, []);

  //  Block rendering while loading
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
    const res = await levelAPI.create(levelForm);
    const newLevel = res.data;
    
    setLevels([...levels, newLevel]);
    setLevelForm({ name: "", is_paid: false, price: 0 });
    setSelectedLevel(newLevel);
    setCourseForm((prev) => ({ ...prev, level_id: newLevel.id }));
    setCurrentStep(2);
  } catch (err) {
    console.error("Error creating level:", err);
  }
};




const handleCourseSubmit = async (e) => {
  e.preventDefault();

  if (!selectedLevel || !user) {
    console.error("Level or user is not selected.");
    return;
  }
console.log("User info:", user);

  if (![1, 2].includes(user.role_id)) {
    console.error("Unauthorized. Only admin or instructor can create courses.");
    alert("Only admin or instructor can create courses.");
    return;
  }

  try {
    const courseData = {
      title: courseForm.title,
      description: courseForm.description,
      level_id: selectedLevel.id,
      duration: courseForm.duration,
    //  user_id: courseForm.user_id, //  Send the authenticated user's ID
    };

    const res = await courseAPI.create(courseData);
    const newCourse = res.data;
console.log("User info:", user);

    setCourses([...courses, newCourse]);
    setCourseForm({ title: "", description: "", level_id: "", duration: 1 });
    setSelectedCourse(newCourse);
    setCurrentStep(3);
  } catch (err) {
    console.error("Error creating course:", err);
    alert("Something went wrong. Please check your role or try again.");
  }
};





  const handleLessonSubmit = async (e) => {
  e.preventDefault();
  try {
    const lessonData = {
      ...lessonForm,
      course_id: selectedCourse.id,
    };
    const res = await lessonAPI.create(lessonData);
    const newLesson = res.data;
    setLessons([...lessons, newLesson]);
    setSelectedLesson(newLesson);
    setLessonForm({
      title: "",
      course_id: "",
      duration_minutes: 0,
      order: lessons.length + 1,
      image_url: "",
    });
    setCurrentStep(4);
  } catch (err) {
    console.error("Error creating lesson:", err);
  }
};

   const handleVideoSubmit = async (e) => {
  e.preventDefault();
  try {
    for (const form of videoForms) {
      if (form.video_file) {
        await simulateFileUpload(form.id, form.video_file);
      }

      const videoData = {
        title: form.title,
        description: form.description,
        video_url: form.video_file
          ? `uploads/videos/${form.video_file.name}`
          : form.video_url,
        duration_minutes: form.duration_minutes,
        order: form.order,
        lesson_id: selectedLesson.id,
      };

      await videoAPI.create(videoData);
    }

    setShowCoursePreview(true);
  } catch (err) {
    console.error("Error uploading videos:", err);
  }
};

    const simulateFileUpload = (formId, file) => {
        return new Promise((resolve) => {
        let progress = 0
        const interval = setInterval(() => {
            progress += 10
            setUploadProgress((prev) => ({ ...prev, [formId]: progress }))

            if (progress >= 100) {
            clearInterval(interval)
            setTimeout(() => {
                setUploadProgress((prev) => {
                const newProgress = { ...prev }
                delete newProgress[formId]
                return newProgress
                })
                resolve()
            }, 500)
            }
        }, 200)
        })
    }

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
        ])
    }

    const removeVideoForm = (id) => {
        const updatedForms = videoForms.filter((form) => form.id !== id)
        const reorderedForms = updatedForms.map((form, index) => ({
        ...form,
        order: index + 1,
        }))
        setVideoForms(reorderedForms)
    }

    const updateVideoForm = (id, field, value) => {
        setVideoForms(videoForms.map((form) => (form.id === id ? { ...form, [field]: value } : form)))
    }

    const handleFileUpload = (id, file) => {
        if (file && file.type.startsWith("video/")) {
        updateVideoForm(id, "video_file", file)
        updateVideoForm(id, "video_url", "") // Clear URL when file is selected
        }
    }

    const handleDragEnd = (result) => {
        if (!result.destination) return

        const items = Array.from(videoForms)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        const reorderedVideos = items.map((video, index) => ({
        ...video,
        order: index + 1,
        }))

        setVideoForms(reorderedVideos)
    }

    const goToNextStep = () => {
        if (currentStep < 4) {
        setCurrentStep(currentStep + 1)
        }
    }

    const goToPrevStep = () => {
        if (currentStep > 1) {
        setCurrentStep(currentStep - 1)
        }
    }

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
                {currentStep > step ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
            </div>
            <span className={`ml-2 font-medium ${currentStep >= step ? "text-blue-600" : "text-gray-400"}`}>{label}</span>
            {index < 3 && <ChevronRight className="h-5 w-5 text-gray-400 mx-4" />}
            </div>
        ))}
        </div>
    )

    if (showCoursePreview) {
        return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
            <div className="max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-10 w-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Course Created Successfully!</h1>
                <p className="text-gray-600">Your LSL course has been created and is ready for students.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
            >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Course Summary</h2>

                <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Course Details</h3>
                    <div className="space-y-2 text-sm">
                    <p>
                        <span className="font-medium">Level:</span> {selectedLevel?.name}
                    </p>
                    <p>
                        <span className="font-medium">Course:</span> {selectedCourse?.title}
                    </p>
                        <p>
                        <span className="font-medium">Type:</span>{" "}
                        {selectedLevel?.is_paid ? `Paid ($${selectedLevel?.price})` : "Free"}
                        </p>

                    <p>
                        <span className="font-medium">Lessons:</span>{" "}
                        {lessons.filter((l) => l.course_id === selectedCourse?.id).length}
                    </p>
                    <p>
                        <span className="font-medium">Videos:</span>{" "}
                        {videos.filter((v) => v.lesson_id === selectedLesson?.id).length}
                    </p>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Recent Videos</h3>
                    <div className="space-y-2">
                    {videos.slice(-3).map((video, index) => (
                        <div key={`${video.id}-${index}`} className="flex items-center text-sm">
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
                    setShowCoursePreview(false)
                    setCurrentStep(1)
                    setSelectedLevel(null)
                    setSelectedCourse(null)
                    setSelectedLesson(null)
                    }}
                    className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all"
                >
                    Create Another Course
                </button>
                <button
                    onClick={() => (window.location.href = "/courses")}
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center"
                >
                    <Eye className="h-4 w-4 mr-2" />
                    View All Courses
                </button>
                </div>
            </motion.div>
            </div>
        </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Course Builder</h1>
            <p className="text-gray-600">Create comprehensive LSL courses step by step</p>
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
                    <h2 className="text-2xl font-bold text-gray-800">Create Level</h2>
                    <p className="text-gray-600">Start by defining the difficulty level</p>
                </div>

                <form onSubmit={handleLevelSubmit} className="max-w-md mx-auto">
                    {/* Input for level name */}
                    <input
                        type="text"
                        placeholder="Level name (e.g., Beginner, Intermediate, Advanced)"
                        value={levelForm.name}
                        onChange={(e) => setLevelForm({ ...levelForm, name: e.target.value })}
                        className="w-full p-4 border border-gray-200 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                        required
                    />

                    {/* 👇 Move payment controls here */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Level Type</label>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                            {levelForm.is_paid ? (
                            <Lock className="h-5 w-5 text-orange-600 mr-2" />
                            ) : (
                            <Unlock className="h-5 w-5 text-green-600 mr-2" />
                            )}
                            <span className="font-medium">{levelForm.is_paid ? "Paid Level" : "Free Level"}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setLevelForm((prev) => ({ ...prev, is_paid: !prev.is_paid }))}
                            className={`w-14 h-7 rounded-full transition-all ${
                            levelForm.is_paid ? "bg-orange-500" : "bg-gray-300"
                            }`}
                        >
                            <div
                            className={`w-6 h-6 bg-white rounded-full transition-transform ${
                                levelForm.is_paid ? "translate-x-7" : "translate-x-0.5"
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
                    <h3 className="font-medium text-gray-700 mb-3">Existing Levels</h3>
                    <div className="grid grid-cols-1 gap-2">
                        {levels.map((level, index) => (
                        <div
                            key={`${level.id || "temp"}-${index}`}
                            className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selectedLevel?.id === level.id
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-blue-300"
                            }`}
                            onClick={() => {
                            setSelectedLevel(level);
                            setCourseForm((prev) => ({ ...prev, level_id: level.id }));
                            }}
                        >
                            <h4 className="font-medium text-gray-800">{level.name}</h4>
                            <p className="text-xs text-gray-500">
                            {level.is_paid ? `Paid ($${level.price})` : "Free"} –{" "}
                            {courses.filter((c) => c.level_id === level.id).length} courses
                            </p>
                        </div>
                        ))}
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
                <div className="text-center mb-6">
                    <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800">Create Course</h2>
                    <p className="text-gray-600">
                    Adding course to: <span className="font-medium text-green-600">{selectedLevel?.name}</span>
                    </p>
                </div>

                <form onSubmit={handleCourseSubmit} className="max-w-md mx-auto space-y-4">
                    <input
                    type="text"
                    placeholder="Course title"
                    value={courseForm.title}
                    onChange={(e) => setCourseForm((prev) => ({ ...prev, title: e.target.value }))}
                    className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                    />

                    <textarea
                    placeholder="Course description"
                    value={courseForm.description}
                    onChange={(e) => setCourseForm((prev) => ({ ...prev, description: e.target.value }))}
                    className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent h-24 resize-none"
                    required
                    />

                    <input
                        type="number"
                        placeholder="Duration (in hours)"
                        value={courseForm.duration}
                        onChange={(e) =>
                            setCourseForm((prev) => ({
                            ...prev,
                            duration: Number.parseInt(e.target.value) || 1,
                            }))
                        }
                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        min="1"
                        required
                        />

                   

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
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                    >
                        Create Course
                        <ArrowRight className="h-4 w-4 inline ml-2" />
                    </button>
                    </div>
                </form>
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
                    <GraduationCap className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800">Create Lesson</h2>
                    <p className="text-gray-600">
                    Adding lesson to: <span className="font-medium text-purple-600">{selectedCourse?.title}</span>
                    </p>
                </div>

                <form onSubmit={handleLessonSubmit} className="max-w-md mx-auto space-y-4">
                    <input
                    type="text"
                    placeholder="Lesson title"
                    value={lessonForm.title}
                    onChange={(e) => setLessonForm((prev) => ({ ...prev, title: e.target.value }))}
                    className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                    />

                    <input
                    type="url"
                    placeholder="Lesson image URL (optional)"
                    value={lessonForm.image_url}
                    onChange={(e) => setLessonForm((prev) => ({ ...prev, image_url: e.target.value }))}
                    className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />

                    <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                        <input
                        type="number"
                        value={lessonForm.duration_minutes}
                        onChange={(e) =>
                            setLessonForm((prev) => ({
                            ...prev,
                            duration_minutes: Number.parseInt(e.target.value) || 0,
                            }))
                        }
                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        min="0"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Order</label>
                        <input
                        type="number"
                        value={lessonForm.order}
                        onChange={(e) =>
                            setLessonForm((prev) => ({ ...prev, order: Number.parseInt(e.target.value) || 1 }))
                        }
                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        min="1"
                        />
                    </div>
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
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all"
                    >
                        Create Lesson
                        <ArrowRight className="h-4 w-4 inline ml-2" />
                    </button>
                    </div>
                </form>
                </motion.div>
            )}

            {currentStep === 4 && (
                <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
                >
                <div className="text-center mb-6">
                    <Video className="h-12 w-12 text-red-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800">Add Videos</h2>
                    <p className="text-gray-600">
                    Adding videos to: <span className="font-medium text-red-600">{selectedLesson?.title}</span>
                    </p>
                </div>

                <form onSubmit={handleVideoSubmit} className="space-y-6">
                    <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="video-forms">
                        {(provided, snapshot) => (
                        <div
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                            className={`space-y-4 transition-colors ${
                            snapshot.isDraggingOver ? "bg-blue-50 rounded-lg p-4" : ""
                            }`}
                        >
                            <AnimatePresence>
                            {videoForms.map((form, index) => (
                                <Draggable key={form.id} draggableId={form.id.toString()} index={index}>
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
                                            <Move className="h-4 w-4 text-gray-400 ml-1" />
                                        </div>
                                        <span className="font-medium text-gray-700 text-lg">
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
                                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                        required
                                    />

                                    {/* File Upload or URL Input */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-center w-full">
                                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            {form.video_file ? (
                                            <>
                                                <video
                                                src={URL.createObjectURL(form.video_file)}
                                                controls
                                                className="w-full h-48 rounded-lg object-cover mb-2 shadow"
                                                />
                                                <p className="text-sm text-green-600 font-medium">{form.video_file.name}</p>
                                                <p className="text-xs text-gray-500">{(form.video_file.size / (1024 * 1024)).toFixed(2)} MB</p>
                                            </>
                                            ) : (
                                            <>
                                                <Upload className="w-8 h-8 mb-2 text-gray-400" />
                                                <p className="mb-2 text-sm text-gray-500">
                                                <span className="font-semibold">Click to upload video</span>
                                                </p>
                                                <p className="text-xs text-gray-500">MP4, AVI, MOV (MAX. 100MB)</p>
                                            </>
                                            )}

                                            </div>
                                            <input
                                            type="file"
                                            className="hidden"
                                            accept="video/*"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0]
                                                if (file) handleFileUpload(form.id, file)
                                            }}
                                            />
                                        </label>
                                        </div>

                                        {/* Upload Progress */}
                                        {uploadProgress[form.id] && (
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${uploadProgress[form.id]}%` }}
                                            />
                                        </div>
                                        )}

                                        <div className="text-center text-gray-500 text-sm">OR</div>

                                        <input
                                        type="url"
                                        placeholder="Video URL (YouTube, Vimeo, etc.)"
                                        value={form.video_url}
                                        onChange={(e) => {
                                            updateVideoForm(form.id, "video_url", e.target.value)
                                            if (e.target.value) updateVideoForm(form.id, "video_file", null)
                                        }}
                                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                        disabled={!!form.video_file}
                                        />
                                    </div>

                                    <textarea
                                        placeholder="Video description"
                                        value={form.description}
                                        onChange={(e) => updateVideoForm(form.id, "description", e.target.value)}
                                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent h-24 resize-none"
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Duration (minutes)
                                        </label>
                                        <input
                                            type="number"
                                            value={form.duration_minutes}
                                            onChange={(e) =>
                                            updateVideoForm(
                                                form.id,
                                                "duration_minutes",
                                                Number.parseInt(e.target.value) || 0,
                                            )
                                            }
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
                                )}
                                </Draggable>
                            ))}
                            </AnimatePresence>
                            {provided.placeholder}
                        </div>
                        )}
                    </Droppable>
                    </DragDropContext>

                    <div className="flex space-x-4">
                    <button
                        type="button"
                        onClick={addVideoForm}
                        className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all flex items-center justify-center"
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
    )
    }

    export default CourseBuilder
