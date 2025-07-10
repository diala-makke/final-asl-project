    "use client"

    import { useState, useEffect } from "react"
    // eslint-disable-next-line no-unused-vars
    import { AnimatePresence, motion } from "framer-motion"
        import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
    import {
    Plus,
    Trash2,
    Save,
    Eye,
    Clock,
    FileText,
    ImageIcon,
    Video,
    Upload,
    GripVertical,
    Calendar,
    CheckCircle,
    AlertCircle,
    X,
    Camera,
    Type,
    HelpCircle,
    } from "lucide-react"
    import { useContext } from "react"
    import { AuthContext } from "../../context/AuthContext";



    const ExamBuilder = ({ userRole = "admin", examId = null }) => {

        const { user } = useContext(AuthContext)

    // Main exam state
    const [examData, setExamData] = useState({
        name: "",
        description: "",
        exam_date: "",
        duration: 30, // in minutes
        allow_image_upload: false,
        instructions: "",
    })

    // Questions state
    const [questions, setQuestions] = useState([
        {
        id: Date.now(),
        question_text: "",
        question_type: "text", // text, image, video
        question_media_url: "",
        question_media_file: null,
        answer_type: "multiple_choice", // multiple_choice, text, image_upload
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
    ])

    // UI states
    const [currentStep, setCurrentStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [showPreview, setShowPreview] = useState(false)
    const [uploadProgress, setUploadProgress] = useState({})
    const [errors, setErrors] = useState({})
    const [successMessage, setSuccessMessage] = useState("")

    // Load existing exam if editing
    useEffect(() => {
        if (examId) {
        loadExistingExam(examId)
        }
    }, [examId])

    const loadExistingExam = async (id) => {
        try {
        setIsLoading(true)
        // API call to load exam data
        // const response = await examAPI.getExam(token, id)
        // setExamData(response.exam)
        // setQuestions(response.questions)
        } catch (error) {
        console.error("Error loading exam:", error)
        } finally {
        setIsLoading(false)
        }
    }

    const addQuestion = () => {
        const newQuestion = {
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
        }
        setQuestions([...questions, newQuestion])
    }

    const removeQuestion = (questionId) => {
        const updatedQuestions = questions
        .filter((q) => q.id !== questionId)
        .map((q, index) => ({ ...q, order: index + 1 }))
        setQuestions(updatedQuestions)
    }

    const updateQuestion = (questionId, field, value) => {
        setQuestions(
        questions.map((q) =>
            q.id === questionId
            ? {
                ...q,
                [field]: value,
                // Reset options when answer type changes
                ...(field === "answer_type" && value === "text"
                    ? { options: [], correct_answer: "" }
                    : field === "answer_type" && value === "image_upload"
                    ? { options: [], correct_answer: "" }
                    : {}),
                }
            : q,
        ),
        )
    }

    const updateQuestionOption = (questionId, optionId, field, value) => {
        setQuestions(
        questions.map((q) =>
            q.id === questionId
            ? {
                ...q,
                options: q.options.map((opt) => (opt.id === optionId ? { ...opt, [field]: value } : opt)),
                }
            : q,
        ),
        )
    }

    const addOption = (questionId) => {
        const question = questions.find((q) => q.id === questionId)
        if (question && question.options.length < 6) {
        const newOption = {
            id: Date.now(),
            text: "",
            image_url: "",
            image_file: null,
        }
        updateQuestion(questionId, "options", [...question.options, newOption])
        }
    }

    const removeOption = (questionId, optionId) => {
        const question = questions.find((q) => q.id === questionId)
        if (question && question.options.length > 2) {
        const updatedOptions = question.options.filter((opt) => opt.id !== optionId)
        updateQuestion(questionId, "options", updatedOptions)
        }
    }

    const handleFileUpload = async (file, type, questionId = null, optionId = null) => {
        if (!file) return

        const uploadId = `${questionId || "exam"}_${optionId || type}_${Date.now()}`
        setUploadProgress((prev) => ({ ...prev, [uploadId]: 0 }))

        // Simulate file upload
        return new Promise((resolve) => {
        let progress = 0
        const interval = setInterval(() => {
            progress += 10
            setUploadProgress((prev) => ({ ...prev, [uploadId]: progress }))

            if (progress >= 100) {
            clearInterval(interval)
            setTimeout(() => {
                setUploadProgress((prev) => {
                const newProgress = { ...prev }
                delete newProgress[uploadId]
                return newProgress
                })
                resolve(`uploads/${type}/${file.name}`)
            }, 500)
            }
        }, 200)
        })
    }

    const handleDragEnd = (result) => {
        if (!result.destination) return

        const items = Array.from(questions)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        const reorderedQuestions = items.map((question, index) => ({
        ...question,
        order: index + 1,
        }))

        setQuestions(reorderedQuestions)
    }

    const validateExam = () => {
        const newErrors = {}

        // Validate exam data
        if (!examData.name.trim()) newErrors.name = "Exam name is required"
        if (!examData.description.trim()) newErrors.description = "Description is required"
        if (!examData.exam_date) newErrors.exam_date = "Exam date is required"
        if (examData.duration < 5) newErrors.duration = "Duration must be at least 5 minutes"

        // Validate questions
        questions.forEach((question, index) => {
        if (!question.question_text.trim()) {
            newErrors[`question_${question.id}_text`] = `Question ${index + 1} text is required`
        }

        if (question.answer_type === "multiple_choice") {
            if (!question.correct_answer) {
            newErrors[`question_${question.id}_correct`] = `Question ${index + 1} must have a correct answer`
            }
            question.options.forEach((option, optIndex) => {
            if (!option.text.trim() && !option.image_url && !option.image_file) {
                newErrors[`question_${question.id}_option_${option.id}`] =
                `Question ${index + 1}, Option ${optIndex + 1} is empty`
            }
            })
        }
        })

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
        if (!validateExam()) {
        setCurrentStep(1) // Go back to first step to show errors
        return
        }

        setIsLoading(true)
        try {
        // Upload all media files first
        const processedQuestions = await Promise.all(
            questions.map(async (question) => {
            const processedQuestion = { ...question }

            // Upload question media
            if (question.question_media_file) {
                const mediaUrl = await handleFileUpload(question.question_media_file, "questions", question.id)
                processedQuestion.question_media_url = mediaUrl
            }

            // Upload option images
            if (question.answer_type === "multiple_choice") {
                processedQuestion.options = await Promise.all(
                question.options.map(async (option) => {
                    if (option.image_file) {
                    const imageUrl = await handleFileUpload(option.image_file, "options", question.id, option.id)
                    return { ...option, image_url: imageUrl }
                    }
                    return option
                }),
                )
            }

            return processedQuestion
            }),
        )

        // Prepare data for API
    const examPayload = {
    ...examData,
    user_id: user?.id, //Inject creator's ID
    questions: processedQuestions.map(({ id, question_media_file, options, ...question }) => ({
        ...question,
        options: options?.map(({ image_file, ...option }) => option) || [],
    })),
    }

        // API call to save exam
        // const response = await examAPI.createExam(token, examPayload)
        console.log("Exam created:", examPayload)

        setSuccessMessage(examId ? "Exam updated successfully!" : "Exam created successfully!")
        setTimeout(() => {
            setShowPreview(true)
        }, 1500)
        } catch (error) {
        console.error("Error saving exam:", error)
        setErrors({ submit: "Failed to save exam. Please try again." })
        } finally {
        setIsLoading(false)
        }
    }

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
            <span className={`ml-2 font-medium ${currentStep >= step ? "text-blue-600" : "text-gray-400"}`}>{label}</span>
            {index < 2 && <div className="w-16 h-0.5 bg-gray-300 mx-4" />}
            </div>
        ))}
        </div>
    )

    if (showPreview) {
        return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
            <div className="max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Exam Created Successfully!</h1>
                <p className="text-gray-600">Your LSL exam is ready for students.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-8"
            >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Exam Summary</h2>

                <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Exam Details</h3>
                    <div className="space-y-2 text-sm">
                    <p>
                        <span className="font-medium">Name:</span> {examData.name}
                    </p>
                    <p>
                        <span className="font-medium">Duration:</span> {examData.duration} minutes
                    </p>
                    <p>
                        <span className="font-medium">Questions:</span> {questions.length}
                    </p>
                    <p>
                        <span className="font-medium">Total Points:</span> {questions.reduce((sum, q) => sum + q.points, 0)}
                    </p>
                    <p>
                        <span className="font-medium">Image Upload:</span>{" "}
                        {examData.allow_image_upload ? "Enabled" : "Disabled"}
                    </p>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Question Types</h3>
                    <div className="space-y-2 text-sm">
                    <p>
                        <span className="font-medium">Multiple Choice:</span>{" "}
                        {questions.filter((q) => q.answer_type === "multiple_choice").length}
                    </p>
                    <p>
                        <span className="font-medium">Text Questions:</span>{" "}
                        {questions.filter((q) => q.answer_type === "text").length}
                    </p>
                    <p>
                        <span className="font-medium">Image Upload:</span>{" "}
                        {questions.filter((q) => q.answer_type === "image_upload").length}
                    </p>
                    </div>
                </div>
                </div>

                <div className="flex justify-center space-x-4 mt-8">
                <button
                    onClick={() => {
                    setShowPreview(false)
                    setCurrentStep(1)
                    setExamData({
                        name: "",
                        description: "",
                        exam_date: "",
                        duration: 30,
                        allow_image_upload: false,
                        instructions: "",
                    })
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
                    ])
                    }}
                    className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all"
                >
                    Create Another Exam
                </button>
                <button
                    onClick={() => (window.location.href = "/exams")}
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center"
                >
                    <Eye className="h-4 w-4 mr-2" />
                    View All Exams
                </button>
                </div>
            </motion.div>
            </div>
        </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{examId ? "Edit Exam" : "Create New Exam"}</h1>
            <p className="text-gray-600">Build comprehensive LSL assessments for your students</p>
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
                    <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800">Exam Details</h2>
                    <p className="text-gray-600">Set up the basic information for your exam</p>
                </div>

                <div className="max-w-2xl mx-auto space-y-6">
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Exam Name *</label>
                    <input
                        type="text"
                        value={examData.name}
                        onChange={(e) => setExamData((prev) => ({ ...prev, name: e.target.value }))}
                        className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.name ? "border-red-500" : "border-gray-200"
                        }`}
                        placeholder="e.g., LSL Basic Signs Assessment"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                    <textarea
                        value={examData.description}
                        onChange={(e) => setExamData((prev) => ({ ...prev, description: e.target.value }))}
                        className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none ${
                        errors.description ? "border-red-500" : "border-gray-200"
                        }`}
                        placeholder="Describe what this exam covers..."
                    />
                    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Exam Date *</label>
                        <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="datetime-local"
                            value={examData.exam_date}
                            onChange={(e) => setExamData((prev) => ({ ...prev, exam_date: e.target.value }))}
                            className={`w-full pl-10 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors.exam_date ? "border-red-500" : "border-gray-200"
                            }`}
                        />
                        </div>
                        {errors.exam_date && <p className="text-red-500 text-sm mt-1">{errors.exam_date}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes) *</label>
                        <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="number"
                            value={examData.duration}
                            onChange={(e) =>
                            setExamData((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) || 0 }))
                            }
                            className={`w-full pl-10 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors.duration ? "border-red-500" : "border-gray-200"
                            }`}
                            min="5"
                            max="180"
                        />
                        </div>
                        {errors.duration && <p className="text-red-500 text-sm mt-1">{errors.duration}</p>}
                    </div>
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Instructions (Optional)</label>
                    <textarea
                        value={examData.instructions}
                        onChange={(e) => setExamData((prev) => ({ ...prev, instructions: e.target.value }))}
                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-20 resize-none"
                        placeholder="Special instructions for students taking this exam..."
                    />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                        <Camera className="h-5 w-5 text-blue-600 mr-2" />
                        <div>
                        <span className="font-medium text-gray-700">Allow Image Upload Answers</span>
                        <p className="text-sm text-gray-500">
                            Students can upload images as answers for certain questions
                        </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setExamData((prev) => ({ ...prev, allow_image_upload: !prev.allow_image_upload }))}
                        className={`w-14 h-7 rounded-full transition-all ${
                        examData.allow_image_upload ? "bg-blue-500" : "bg-gray-300"
                        }`}
                    >
                        <div
                        className={`w-6 h-6 bg-white rounded-full transition-transform ${
                            examData.allow_image_upload ? "translate-x-7" : "translate-x-0.5"
                        }`}
                        />
                    </button>
                    </div>

                    <div className="flex justify-end pt-4">
                    <button
                        onClick={() => setCurrentStep(2)}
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
                    <h2 className="text-2xl font-bold text-gray-800">Exam Questions</h2>
                    <p className="text-gray-600">Create questions with multimedia support</p>
                </div>

                <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="questions">
                    {(provided, snapshot) => (
                        <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`space-y-6 transition-colors ${
                            snapshot.isDraggingOver ? "bg-blue-50 rounded-lg p-4" : ""
                        }`}
                        >
                        <AnimatePresence>
                            {questions.map((question, index) => (
                            <Draggable key={question.id} draggableId={question.id.toString()} index={index}>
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
                                            <span className="ml-2 text-blue-600 text-sm">(moving...)</span>
                                        )}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <select
                                        value={question.points}
                                        onChange={(e) =>
                                            updateQuestion(question.id, "points", Number.parseInt(e.target.value))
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
                                            onClick={() => removeQuestion(question.id)}
                                            className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded p-2 transition-all"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                        )}
                                    </div>
                                    </div>

                                    {/* Question Type Selection */}
                                    <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { type: "text", icon: Type, label: "Text" },
                                        { type: "image", icon: ImageIcon, label: "Image" },
                                        { type: "video", icon: Video, label: "Video" },
                                    ].map(({ type, icon: Icon, label }) => (
                                        <button
                                        key={type}
                                        type="button"
                                        onClick={() => updateQuestion(question.id, "question_type", type)}
                                        className={`flex items-center justify-center space-x-2 p-3 rounded-lg border-2 transition-all ${
                                            question.question_type === type
                                            ? "border-blue-500 bg-blue-50 text-blue-700"
                                            : "border-gray-200 hover:border-blue-300"
                                        }`}
                                        >
                                        <Icon className="h-4 w-4" />
                                        <span className="text-sm font-medium">{label}</span>
                                        </button>
                                    ))}
                                    </div>

                                    {/* Question Content */}
                                    <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Question Text *
                                        </label>
                                        <textarea
                                        value={question.question_text}
                                        onChange={(e) => updateQuestion(question.id, "question_text", e.target.value)}
                                        className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-20 resize-none ${
                                            errors[`question_${question.id}_text`] ? "border-red-500" : "border-gray-200"
                                        }`}
                                        placeholder="Enter your question here..."
                                        />
                                        {errors[`question_${question.id}_text`] && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors[`question_${question.id}_text`]}
                                        </p>
                                        )}
                                    </div>

                                    {/* Media Upload for Question */}
                                    {question.question_type !== "text" && (
                                        <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            {question.question_type === "image" ? "Question Image" : "Question Video"}
                                        </label>
                                        <div className="flex items-center justify-center w-full">
                                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                {question.question_media_file ? (
                                                <>
                                                    {question.question_type === "image" ? (
                                                    <ImageIcon className="w-8 h-8 mb-2 text-green-500" />
                                                    ) : (
                                                    <Video className="w-8 h-8 mb-2 text-green-500" />
                                                    )}
                                                    <p className="text-sm text-green-600 font-medium">
                                                    {question.question_media_file.name}
                                                    </p>
                                                </>
                                                ) : (
                                                <>
                                                    <Upload className="w-8 h-8 mb-2 text-gray-400" />
                                                    <p className="mb-2 text-sm text-gray-500">
                                                    <span className="font-semibold">Click to upload</span>
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                    {question.question_type === "image"
                                                        ? "PNG, JPG, GIF (MAX. 5MB)"
                                                        : "MP4, AVI, MOV (MAX. 50MB)"}
                                                    </p>
                                                </>
                                                )}
                                            </div>
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept={question.question_type === "image" ? "image/*" : "video/*"}
                                                onChange={(e) => {
                                                const file = e.target.files?.[0]
                                                if (file) {
                                                    updateQuestion(question.id, "question_media_file", file)
                                                }
                                                }}
                                            />
                                            </label>
                                        </div>
                                        </div>
                                    )}
                                    </div>

                                    {/* Answer Type Selection */}
                                    <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Answer Type</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {[
                                        { type: "multiple_choice", label: "Multiple Choice" },
                                        { type: "text", label: "Text Answer" },
                                        ...(examData.allow_image_upload
                                            ? [{ type: "image_upload", label: "Image Upload" }]
                                            : []),
                                        ].map(({ type, label }) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => updateQuestion(question.id, "answer_type", type)}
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

                                    {/* Multiple Choice Options */}
                                    {question.answer_type === "multiple_choice" && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                        <label className="block text-sm font-medium text-gray-700">Answer Options</label>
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
                                        {question.options.map((option, optIndex) => (
                                            <div key={option.id} className="flex items-center space-x-3">
                                            <input
                                                type="radio"
                                                name={`correct_${question.id}`}
                                                checked={question.correct_answer === option.id.toString()}
                                                onChange={() =>
                                                updateQuestion(question.id, "correct_answer", option.id.toString())
                                                }
                                                className="w-4 h-4 text-blue-600"
                                            />
                                            <span className="text-sm font-medium text-gray-600 w-8">
                                                {String.fromCharCode(65 + optIndex)})
                                            </span>
                                            <input
                                                type="text"
                                                value={option.text}
                                                onChange={(e) =>
                                                updateQuestionOption(question.id, option.id, "text", e.target.value)
                                                }
                                                className={`flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                                errors[`question_${question.id}_option_${option.id}`]
                                                    ? "border-red-500"
                                                    : "border-gray-200"
                                                }`}
                                                placeholder={`Option ${String.fromCharCode(65 + optIndex)}`}
                                            />
                                            <div className="flex items-center space-x-2">
                                                <label className="flex items-center justify-center w-10 h-10 border-2 border-gray-300 border-dashed rounded cursor-pointer hover:border-blue-400 transition-colors">
                                                {option.image_file ? (
                                                    <ImageIcon className="w-5 h-5 text-green-500" />
                                                ) : (
                                                    <Upload className="w-4 h-4 text-gray-400" />
                                                )}
                                                <input
                                                    type="file"
                                                    className="hidden"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (file) {
                                                        updateQuestionOption(question.id, option.id, "image_file", file)
                                                    }
                                                    }}
                                                />
                                                </label>
                                                {question.options.length > 2 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeOption(question.id, option.id)}
                                                    className="text-red-500 hover:text-red-700 p-1"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                                )}
                                            </div>
                                            </div>
                                        ))}
                                        </div>

                                        {errors[`question_${question.id}_correct`] && (
                                        <p className="text-red-500 text-sm">
                                            {errors[`question_${question.id}_correct`]}
                                        </p>
                                        )}
                                    </div>
                                    )}

                                    {/* Text Answer */}
                                    {question.answer_type === "text" && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Expected Answer (for reference)
                                        </label>
                                        <textarea
                                        value={question.correct_answer}
                                        onChange={(e) => updateQuestion(question.id, "correct_answer", e.target.value)}
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-16 resize-none"
                                        placeholder="Sample correct answer for manual grading reference..."
                                        />
                                    </div>
                                    )}

                                    {/* Image Upload Answer */}
                                    {question.answer_type === "image_upload" && (
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <div className="flex items-center space-x-2 mb-2">
                                        <Camera className="h-5 w-5 text-blue-600" />
                                        <span className="font-medium text-blue-800">Image Upload Question</span>
                                        </div>
                                        <p className="text-sm text-blue-700">
                                        Students will be able to upload an image as their answer. This will require manual
                                        grading.
                                        </p>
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
                    onClick={() => setCurrentStep(3)}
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
                    <h2 className="text-2xl font-bold text-gray-800">Review & Publish</h2>
                    <p className="text-gray-600">Review your exam before making it available to students</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Exam Summary */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Exam Summary</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                        <p>
                            <span className="font-medium">Name:</span> {examData.name}
                        </p>
                        <p>
                            <span className="font-medium">Duration:</span> {examData.duration} minutes
                        </p>
                        <p>
                            <span className="font-medium">Questions:</span> {questions.length}
                        </p>
                        <p>
                            <span className="font-medium">Total Points:</span>{" "}
                            {questions.reduce((sum, q) => sum + q.points, 0)}
                        </p>
                        </div>
                        <div className="space-y-2">
                        <p>
                            <span className="font-medium">Exam Date:</span>{" "}
                            {examData.exam_date ? new Date(examData.exam_date).toLocaleString() : "Not set"}
                        </p>
                        <p>
                            <span className="font-medium">Image Upload:</span>{" "}
                            {examData.allow_image_upload ? "Enabled" : "Disabled"}
                        </p>
                        <p>
                            <span className="font-medium">Question Types:</span>
                        </p>
                        <div className="text-sm text-gray-600 ml-4">
                            <p>• Multiple Choice: {questions.filter((q) => q.answer_type === "multiple_choice").length}</p>
                            <p>• Text: {questions.filter((q) => q.answer_type === "text").length}</p>
                            <p>• Image Upload: {questions.filter((q) => q.answer_type === "image_upload").length}</p>
                        </div>
                        </div>
                    </div>
                    </div>

                    {/* Questions Preview */}
                    <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Questions Preview</h3>
                    <div className="space-y-4">
                        {questions.map((question, index) => (
                        <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                            <h4 className="font-medium text-gray-800">
                                Question {index + 1} ({question.points} pt{question.points > 1 ? "s" : ""})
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
                            <p className="text-gray-700 mb-3">{question.question_text}</p>

                            {question.answer_type === "multiple_choice" && (
                            <div className="space-y-2">
                                {question.options.map((option, optIndex) => (
                                <div
                                    key={option.id}
                                    className={`flex items-center space-x-2 p-2 rounded ${
                                    question.correct_answer === option.id.toString()
                                        ? "bg-green-50 border border-green-200"
                                        : "bg-gray-50"
                                    }`}
                                >
                                    <span className="text-sm font-medium w-6">{String.fromCharCode(65 + optIndex)})</span>
                                    <span className="text-sm">{option.text}</span>
                                    {option.image_file && <ImageIcon className="h-4 w-4 text-blue-500" />}
                                    {question.correct_answer === option.id.toString() && (
                                    <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                                    )}
                                </div>
                                ))}
                            </div>
                            )}

                            {question.answer_type === "text" && (
                            <div className="bg-gray-50 p-3 rounded">
                                <p className="text-sm text-gray-600">Expected answer: {question.correct_answer}</p>
                            </div>
                            )}

                            {question.answer_type === "image_upload" && (
                            <div className="bg-blue-50 p-3 rounded">
                                <p className="text-sm text-blue-700">Students will upload an image as their answer</p>
                            </div>
                            )}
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
    )
    }

    export default ExamBuilder
