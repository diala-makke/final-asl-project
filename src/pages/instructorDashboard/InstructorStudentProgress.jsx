import { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Layers,
  User,
  Clock,
  Loader2,
  BarChart2,
  CheckCircle,
  XCircle,
  X,
} from "lucide-react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { instructorAPI, courseAPI, lessonAPI, videoAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";

const InstructorStudentProgress = () => {
  const { user } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState(searchParams.get("view") || "courses");
  const [selectedCourse, setSelectedCourse] = useState(
    searchParams.get("course") ? Number(searchParams.get("course")) : null
  );
  const [selectedLesson, setSelectedLesson] = useState(
    searchParams.get("lesson") ? Number(searchParams.get("lesson")) : null
  );
  const [courses, setCourses] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentProgressDetails, setStudentProgressDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch instructor's courses and lessons
  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      try {
        // Get all courses for the instructor
        const coursesRes = await courseAPI.getAll();
        setCourses(coursesRes.data || []);

        // Set initial course if not already set
        const urlCourse = searchParams.get("course");
        const initialCourse = urlCourse 
          ? Number(urlCourse) 
          : coursesRes.data[0]?.id || null;
        setSelectedCourse(initialCourse);

        // If view mode is lessons, fetch lessons for the selected course
        if (initialCourse && viewMode === "lessons") {
          const lessonsRes = await lessonAPI.getByCourse(initialCourse);
          setLessons(lessonsRes.data || []);
          
          const urlLesson = searchParams.get("lesson");
          const initialLesson = urlLesson 
            ? Number(urlLesson) 
            : lessonsRes.data[0]?.id || null;
          setSelectedLesson(initialLesson);
        }
      } catch (err) {
        console.error("Error loading instructor data", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, []);


  
  // Handle view mode or selection changes
  useEffect(() => {
    const params = new URLSearchParams();
    params.set("view", viewMode);
    
    if (viewMode === "courses" && selectedCourse) {
      params.set("course", selectedCourse);
    } else if (viewMode === "lessons" && selectedCourse && selectedLesson) {
      params.set("course", selectedCourse);
      params.set("lesson", selectedLesson);
    }
    
    navigate(`?${params.toString()}`, { replace: true });
  }, [viewMode, selectedCourse, selectedLesson, navigate]);

  // Fetch lessons when course changes in lesson view mode
  useEffect(() => {
    if (viewMode === "lessons" && selectedCourse) {
      const fetchLessons = async () => {
        try {
          const lessonsRes = await lessonAPI.getByCourse(selectedCourse);
          setLessons(lessonsRes.data || []);
          
          // Reset selected lesson if it's not in the new course's lessons
          if (!lessonsRes.data.some(lesson => lesson.id === selectedLesson)) {
            setSelectedLesson(lessonsRes.data[0]?.id || null);
          }
        } catch (err) {
          console.error("Error loading lessons", err);
          setLessons([]);
        }
      };
      
      fetchLessons();
    }
  }, [viewMode, selectedCourse]);

  // Fetch student progress data based on view mode
useEffect(() => {
  const fetchProgressData = async () => {
    setIsLoading(true);

    try {
      let res;

      if (viewMode === "courses" && selectedCourse !== null) {
        res = await instructorAPI.getStudentsProgressInCourses(user.id, selectedCourse);
                  console.log("🧪 Raw course progress API response:", res);


        if (res && res.data) {
          console.log("📦 Fetched student course progress:", res.data);

          setProgressData(res.data);
          setFilteredData(res.data);
        } else {
          console.warn("⚠️ No data returned for course progress.");
          setProgressData([]);
          setFilteredData([]);
        }

      } else if (viewMode === "lessons" && selectedLesson !== null) {
        res = await instructorAPI.getLessonStudentProgress(user.id, selectedLesson);

        if (res && res.data) {
          console.log("📦 Fetched student lesson progress:", res.data);
          setProgressData(res.data);
          setFilteredData(res.data);
        } else {
          console.warn("⚠️ No data returned for lesson progress.");
          setProgressData([]);
          setFilteredData([]);
        }
      }

    } catch (err) {
      console.error("❌ Error loading progress:", err);
      if (err.response) {
        console.error("🚨 API Error:", err.response.status, err.response.data);
      }
      setProgressData([]);
      setFilteredData([]);
    } finally {
      setIsLoading(false);
    }
  };

  fetchProgressData();
}, [viewMode, selectedCourse, selectedLesson, user.id]);


  // Filter and search data
  useEffect(() => {
    let filtered = [...progressData];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name?.toLowerCase().includes(term) ||
          item.email?.toLowerCase().includes(term)
      );
    }

    // Sort data
    filtered.sort((a, b) => {
      const progressA = a.progress || {};
      const progressB = b.progress || {};
      
      switch (sortBy) {
        case "recent":
          return new Date(progressB.last_activity || 0) - new Date(progressA.last_activity || 0);
        case "oldest":
          return new Date(progressA.last_activity || 0) - new Date(progressB.last_activity || 0);
        case "name":
          return (a.name || "").localeCompare(b.name || "");
        case "progress-high":
          return (progressB.completion_percentage || 0) - (progressA.completion_percentage || 0);
        case "progress-low":
          return (progressA.completion_percentage || 0) - (progressB.completion_percentage || 0);
        default:
          return 0;
      }
    });

    setFilteredData(filtered);
    setCurrentPage(1);
  }, [progressData, searchTerm, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

 const handleViewDetails = async (student) => {
  if (!student || !student.student_id) return;

  setSelectedStudent(student);
  setIsDetailModalOpen(true);
  setDetailsLoading(true);

  try {
    let response;
    if (viewMode === "courses") {
      if (!selectedCourse) return;
      response = await adminAPI.getStudentCourseProgress(student.student_id, selectedCourse);
    } else if (viewMode === "lessons") {
      if (!selectedLesson) return;
      // If you implement this endpoint, otherwise use fallback
      response = await videoAPI.getLessonProgress(selectedLesson); // may need fixing later
    }

    setStudentProgressDetails(response.data);
  } catch (error) {
    console.error("Error fetching student details:", error);
    setStudentProgressDetails(null);
  } finally {
    setDetailsLoading(false);
  }
};


  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return "bg-green-100 text-green-800";
    if (percentage >= 50) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getProgressIcon = (percentage) => {
    if (percentage >= 80) return <CheckCircle className="h-4 w-4" />;
    if (percentage >= 50) return <BarChart2 className="h-4 w-4" />;
    return <XCircle className="h-4 w-4" />;
  };

  if (isLoading && progressData.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50">
        <div className="pt-16 p-8">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50">
      {/* Student Details Modal */}
      <AnimatePresence>
        {isDetailModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsDetailModalOpen(false)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {selectedStudent?.name || "Student Details"}
                    </h2>
                    <p className="text-gray-600">{selectedStudent?.email}</p>
                  </div>
                  <button
                    onClick={() => setIsDetailModalOpen(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {detailsLoading ? (
                  <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-lg mb-2">
                        {viewMode === "courses" 
                          ? "Course Progress" 
                          : "Lesson Progress"}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg shadow">
                          <h4 className="font-medium text-gray-700 mb-2">
                            Completion Status
                          </h4>
                          <div className="flex items-center">
                            <div
                              className={`h-12 w-12 rounded-full flex items-center justify-center ${getProgressColor(
                                studentProgressDetails?.progress?.completion_percentage || 0
                              )}`}
                            >
                              {getProgressIcon(
                                studentProgressDetails?.progress?.completion_percentage || 0
                              )}
                            </div>
                            <div className="ml-4">
                              <div
                                className={`text-lg font-bold ${getProgressColor(
                                  studentProgressDetails?.progress?.completion_percentage || 0
                                )}`}
                              >
                                {studentProgressDetails?.progress?.completion_percentage || 0}%
                              </div>
                              <div className="text-base text-gray-500">
                                {viewMode === "courses"
                                  ? `${studentProgressDetails?.progress?.completed_lessons || 0} of ${studentProgressDetails?.progress?.total_lessons || 0} lessons completed`
                                  : `${studentProgressDetails?.progress?.completed_videos || 0} of ${studentProgressDetails?.progress?.total_videos || 0} videos watched`}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow">
                          <h4 className="font-medium text-gray-700 mb-2">
                            Last Activity
                          </h4>
                          <div className="flex items-center">
                            <Clock className="h-5 w-5 text-gray-500 mr-2" />
                            <div>
                              <div className="text-gray-900">
                                {formatDate(studentProgressDetails?.progress?.last_activity)}
                              </div>
                              <div className="text-base text-gray-500">
                                {studentProgressDetails?.progress?.last_activity_video || "No recent activity"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {viewMode === "courses" && studentProgressDetails?.lessons && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-4">
                          Lesson Progress
                        </h3>
                        <div className="space-y-3">
                          {studentProgressDetails.lessons.map((lesson) => (
                            <div key={lesson.id} className="bg-white p-4 rounded-lg shadow">
                              <div className="flex justify-between items-center">
                                <h4 className="font-medium">{lesson.title}</h4>
                                <div className="text-base">
                                  <span className="font-medium">
                                    {lesson.completed_videos || 0}/{lesson.total_videos || 0}
                                  </span> videos watched
                                </div>
                              </div>
                              <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                  className="bg-blue-600 h-2.5 rounded-full"
                                  style={{
                                    width: `${lesson.total_videos ? Math.round((lesson.completed_videos / lesson.total_videos) * 100) : 0}%`
                                  }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {viewMode === "lessons" && studentProgressDetails?.videos && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-4">
                          Video Progress
                        </h3>
                        <div className="space-y-3">
                          {studentProgressDetails.videos.map((video) => (
                            <div key={video.id} className="bg-white p-4 rounded-lg shadow">
                              <div className="flex justify-between items-center">
                                <h4 className="font-medium">{video.title}</h4>
                                <div className="text-base">
                                  <span className="font-medium">
                                    {video.completed ? "Completed" : "Not Completed"}
                                  </span>
                                </div>
                              </div>
                              <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                  className={`h-2.5 rounded-full ${video.completed ? "bg-green-500" : "bg-red-500"}`}
                                  style={{
                                    width: video.completed ? "100%" : "0%"
                                  }}
                                ></div>
                              </div>
                              {video.last_watched && (
                                <div className="mt-2 text-base text-gray-500">
                                  Last watched: {formatDate(video.last_watched)}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="mb-6 mt-15">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                Student Progress Tracking
              </h1>
              <p className="text-xl text-gray-600">
                Monitor student progress through your {viewMode === "courses" ? "courses" : "lessons"}
              </p>
            </div>
          </motion.div>

          {/* Controls Section */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* View Mode Toggle */}
                <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
                  <button
                    onClick={() => {
                      setViewMode("courses");
                      setSelectedLesson(null);
                    }}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      viewMode === "courses"
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                        : "bg-transparent text-gray-700 hover:bg-gray-200"
                    }`}
                    disabled={isLoading}
                  >
                    Courses
                  </button>
                  <button
                    onClick={() => {
                      setViewMode("lessons");
                      if (selectedCourse && !selectedLesson) {
                        setSelectedLesson(lessons[0]?.id || null);
                      }
                    }}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      viewMode === "lessons"
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                        : "bg-transparent text-gray-700 hover:bg-gray-200"
                    }`}
                    disabled={isLoading || !selectedCourse}
                  >
                    Lessons
                  </button>
                </div>

                {/* Course/Lesson Selector */}
                {viewMode === "courses" ? (
                  <div className="relative min-w-[250px]">
                    <select
                      value={selectedCourse || ""}
                      onChange={(e) => setSelectedCourse(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                      disabled={isLoading}
                    >
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <>
                    <div className="relative min-w-[250px]">
                      <select
                        value={selectedCourse || ""}
                        onChange={(e) => {
                          const newCourse = Number(e.target.value);
                          setSelectedCourse(newCourse);
                          setSelectedLesson(null);
                        }}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                        disabled={isLoading}
                      >
                        {courses.map((course) => (
                          <option key={course.id} value={course.id}>
                            {course.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="relative min-w-[250px]">
                      <select
                        value={selectedLesson || ""}
                        onChange={(e) => setSelectedLesson(Number(e.target.value))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                        disabled={isLoading || !selectedCourse || lessons.length === 0}
                      >
                        {lessons.length > 0 ? (
                          lessons.map((lesson) => (
                            <option key={lesson.id} value={lesson.id}>
                              {lesson.title}
                            </option>
                          ))
                        ) : (
                          <option value="">No lessons available</option>
                        )}
                      </select>
                    </div>
                  </>
                )}

                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Sort By */}
              <div className="relative min-w-[200px]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                  disabled={isLoading}
                >
                  <option value="recent">Most Recent</option>
                  <option value="oldest">Oldest First</option>
                  <option value="name">Student Name (A-Z)</option>
                  <option value="progress-high">Highest Progress</option>
                  <option value="progress-low">Lowest Progress</option>
                </select>
              </div>
            </div>
          </div>

          {/* Progress Table */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 overflow-hidden">
        {isLoading ? (
            <div className="flex justify-center items-center p-8">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
        ) : (
            <div className="overflow-x-auto">
            {/* Scrollable container with fixed height */}
            <div className="max-h-[600px] overflow-y-auto">
                <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Student
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        {viewMode === "courses" ? "Course" : "Lesson"} Progress
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Completion
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Last Activity
                    </th>
                    {/* <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Details
                    </th> */}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {currentItems.length > 0 ? (
                    currentItems.map((item, index) => {
                        const progress = item.progress || {};
                        return (
                        <motion.tr
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="hover:bg-gray-50"
                        >
                            <td className="px-6 py-6 whitespace-nowrap">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                                <User className="h-5 w-5 text-blue-600" />
                                </div>
                                <div className="ml-4">
                                <div className="text-base font-medium text-gray-900">
                                    {item.name || "N/A"}
                                </div>
                                <div className="text-base text-gray-500">
                                    {item.email || "N/A"}
                                </div>
                                </div>
                            </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                                {viewMode === "courses" ? (
                                    <BookOpen className="h-5 w-5 text-blue-600" />
                                ) : (
                                    <Layers className="h-5 w-5 text-blue-600" />
                                )}
                                </div>
                                <div className="ml-4">
                                <div className="text-base font-medium text-gray-900">
                                    {viewMode === "courses"
                                    ? progress.course_title || "N/A"
                                    : progress.lesson_title || "N/A"}
                                </div>
                                <div className="text-base text-gray-500">
                                    {viewMode === "courses"
                                    ? `${progress.completed_lessons || 0} of ${progress.total_lessons || 0} lessons`
                                    : `${progress.completed_videos || 0} of ${progress.total_videos || 0} videos`}
                                </div>
                                </div>
                            </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                                <div
                                className={`flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center ${getProgressColor(
                                    progress.completion_percentage || 0
                                )}`}
                                >
                                {getProgressIcon(progress.completion_percentage || 0)}
                                </div>
                                <div className="ml-4">
                                <div
                                    className={`text-base font-bold ${getProgressColor(
                                    progress.completion_percentage || 0
                                    )}`}
                                >
                                    {progress.completion_percentage || 0}%
                                </div>
                                <div className="text-sm text-gray-500">
                                    {progress.completed_videos || 0} videos watched
                                </div>
                                </div>
                            </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                                <Clock className="h-5 w-5 text-gray-600" />
                                </div>
                                <div className="ml-4">
                                <div className="text-base text-gray-900">
                                    {formatDate(progress.last_activity)}
                                </div>
                                <div className="text-sm text-gray-500">
                                    {progress.last_activity_video || "No recent activity"}
                                </div>
                                </div>
                            </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                {/* <button
                                    onClick={() => handleViewDetails(item)}
                                    className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                    disabled={isLoading}
                                >
                                    View Details
                                </button> */}
                            </td>
                        </motion.tr>
                        );
                    })
                    ) : (
                    <tr>
                        <td
                        colSpan="5"
                        className="px-6 py-4 text-center text-base text-gray-500"
                        >
                        No student progress data found
                        </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
                 {/* Pagination */}
               {!isLoading && totalPages > 1 && (
  <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white mt-4 rounded-xl">
    <div className="text-base text-gray-600">
        Showing <span className="font-medium">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredData.length)}</span> of{' '}
        <span className="font-medium">{filteredData.length}</span> students
        </div>


    <div className="flex items-center gap-1">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`p-2 rounded-lg border ${
          currentPage === 1
            ? 'border-gray-200 text-gray-400 cursor-not-allowed'
            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`w-9 h-9 rounded-xl font-semibold text-base transition-all ${
            currentPage === page
              ? 'text-white bg-gradient-to-r from-blue-600 to-indigo-500 shadow-md'
              : 'bg-white border border-gray-300 text-gray-700 hover:border-indigo-300'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`p-2 rounded-lg border ${
          currentPage === totalPages
            ? 'border-gray-200 text-gray-400 cursor-not-allowed'
            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  </div>
)}
            </div>
        )}
        </div>

    

        </div>
      </div>
    </div>
  );
};

export default InstructorStudentProgress;