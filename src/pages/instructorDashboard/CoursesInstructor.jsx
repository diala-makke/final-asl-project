import { useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  Filter,
  Plus,
  BookOpen,
  Users,
  Star,
  Clock,
  Edit,
  Eye,
  Trash2,
  MoreVertical,
  TrendingUp,
  PlayCircle,
} from "lucide-react"
import NavbarInstructor from "../../components/instructorComponent/NavbarInstructor"
import { courseAPI, lessonAPI, videoAPI, instructorAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"

const CoursesInstructor = () => {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [activeTab, setActiveTab] = useState('courses') // 'courses' or 'lessons'
  
  // Courses state
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  const [courseSearchTerm, setCourseSearchTerm] = useState("")
  const [courseSortBy, setCourseSortBy] = useState("recent")
  
  // Lessons state
  const [lessons, setLessons] = useState([])
  const [filteredLessons, setFilteredLessons] = useState([])
  const [lessonSearchTerm, setLessonSearchTerm] = useState("")
  const [lessonSortBy, setLessonSortBy] = useState("recent")
  
  // Common state
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})

  // Pagination State
const [coursePage, setCoursePage] = useState(1);
const [lessonPage, setLessonPage] = useState(1);
const ITEMS_PER_PAGE = 6;


// Paginate filtered courses
const paginatedCourses = filteredCourses.slice(
  (coursePage - 1) * ITEMS_PER_PAGE,
  coursePage * ITEMS_PER_PAGE
);

// Paginate filtered lessons
const paginatedLessons = filteredLessons.slice(
  (lessonPage - 1) * ITEMS_PER_PAGE,
  lessonPage * ITEMS_PER_PAGE
);

useEffect(() => {
  setCoursePage(1); 
}, [filteredCourses]);

useEffect(() => {
  setLessonPage(1);
}, [filteredLessons]);



  const fetchInstructorStats = async () => {
  try {
    const response = await instructorAPI.getStats();
    const data = response.data;

    
   setStats({
      totalCourses: data.courses || 0,
      totalStudents: data.students || 0,
      totalVideos: data.videos || 0,
      averageCompletion: data.completion_rate || 0,
      totalLessons: data.lessons || 0,
      averageRating: data.average_rating || 0, 

    });

  } catch (error) {
    console.error("Error fetching instructor stats:", error);
    setStats({
      totalCourses: 0,
      totalStudents: 0,
      totalVideos: 0,
      averageCompletion: 0,
    });
  }
};


  // Fetch instructor courses
const fetchInstructorCourses = async () => {
  try {
    const response = await courseAPI.getAll();
    const allCourses = Array.isArray(response.data) ? response.data : [];

    console.log("Fetched courses:", allCourses);
    console.log("Instructor ID:", user?.id);
    

    // Filter courses where user_id matches the instructor's ID
    const instructorCourses = allCourses.filter(course => 
      course.user_id === user?.id
    );

    const freeCourses = allCourses.filter(course =>
      course.is_paid === false && course.user_id !== user?.id
    );

    const combinedCourses = [...instructorCourses, ...freeCourses];

    const stats = {
      totalCourses: instructorCourses.length,
      totalStudents: instructorCourses.reduce((acc, c) => acc + (c.students || 0), 0),
      totalRevenue: instructorCourses.reduce((acc, c) => acc + (c.revenue || 0), 0),
      averageRating: instructorCourses
        .filter(c => c.rating > 0)
        .reduce((acc, c, _, arr) => acc + c.rating / arr.length, 0)
        .toFixed(1),
      averageCompletion: Math.round(
        instructorCourses
          .filter(c => c.completionRate > 0)
          .reduce((acc, c, _, arr) => acc + c.completionRate / arr.length, 0),
      ),
    };

    setCourses(combinedCourses);
    setFilteredCourses(combinedCourses);
    setStats(prev => ({ ...prev, ...stats }));

  } catch (error) {
    console.error("Error fetching instructor courses:", error);
    setCourses([]);
    setFilteredCourses([]);
    setStats({
      totalCourses: 0,
      totalStudents: 0,
      totalRevenue: 0,
      averageRating: "0.0",
      averageCompletion: 0,
    });
  }
};


const formatDuration = (minutes) => {
  if (!minutes || isNaN(minutes)) return "N/A";
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
};

  // Fetch instructor lessons
const fetchInstructorLessons = async () => {
  try {
    const response = await lessonAPI.getByUser(user?.id);

    console.log("✅ Lessons response from API:", response.data); // 🧠 Log this!

    const lessonsWithFormattedDuration = response.data.map(lesson => ({
      ...lesson,
      duration: formatDuration(lesson.duration_minutes)
    }));

    console.log("✅ Lessons with formatted duration:", lessonsWithFormattedDuration); // 🔍 Check this too

    setLessons(lessonsWithFormattedDuration);
    setFilteredLessons(lessonsWithFormattedDuration);
  } catch (error) {
    console.error("❌ Error fetching instructor lessons:", error);
    setLessons([]);
    setFilteredLessons([]);
  }
};


useEffect(() => {
  if (user?.id) {
    setLoading(true);
    Promise.all([
      fetchInstructorCourses(),
      fetchInstructorLessons(),
      fetchInstructorStats(), // now fetching from Laravel backend
    ])
      .then(() => fetchCourseLessonStats())
      .finally(() => setLoading(false));
  }
}, [user?.id]);



  // Filter and search courses
  useEffect(() => {
    if (activeTab === 'courses') {
      const filtered = courses.filter((course) => {
        const matchesSearch =
          course.title.toLowerCase().includes(courseSearchTerm.toLowerCase()) ||
          course.description.toLowerCase().includes(courseSearchTerm.toLowerCase())

        return matchesSearch
      })

      filtered.sort((a, b) => {
        switch (courseSortBy) {
          case "recent":
            return new Date(b.lastUpdated || b.created_at) - new Date(a.lastUpdated || a.created_at)
          case "students":
            return (b.students || 0) - (a.students || 0)
          case "rating":
            return (b.rating || 0) - (a.rating || 0)
          case "revenue":
            return (b.revenue || 0) - (a.revenue || 0)
          case "title":
            return a.title.localeCompare(b.title)
          default:
            return 0
        }
      })

      setFilteredCourses(filtered)
    }
  }, [courses, courseSearchTerm, courseSortBy, activeTab])

  // Filter and search lessons
  useEffect(() => {
    if (activeTab === 'lessons') {
      const filtered = lessons.filter((lesson) => {
        return lesson.title.toLowerCase().includes(lessonSearchTerm.toLowerCase()) ||
          lesson.description.toLowerCase().includes(lessonSearchTerm.toLowerCase())
      })



      filtered.sort((a, b) => {
        switch (lessonSortBy) {
          case "recent":
            return new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at)
          case "title":
            return a.title.localeCompare(b.title)
          case "course":
            return (a.course?.title || '').localeCompare(b.course?.title || '')
          default:
            return 0
        }
      })

      setFilteredLessons(filtered)
    }
  }, [lessons, lessonSearchTerm, lessonSortBy, activeTab])


 const fetchCourseLessonStats = async () => {
  try {
    const response = await courseAPI.getWithLessonCount();
    const lessonData = response.data;

    let totalLessons = 0;

   const updatedCourses = courses.map(course => {
  const match = lessonData.find(c => c.id === course.id);
  if (match) {
    totalLessons += match.lessons_count || 0;
    return {
      ...course,
      lessons_count: match.lessons_count,
      duration_minutes: match.lessons_sum_duration_minutes,
      is_paid_level: match.level?.is_paid ?? false 
    };
  }
  return course;
});


    setCourses(updatedCourses);
    setFilteredCourses(updatedCourses);

    // update totalLessons in stats
    setStats(prev => ({
      ...prev,
      totalLessons,
    }));
  } catch (error) {
    console.error("Error fetching course lesson stats:", error);
  }
};


  const handleCreateCourse = () => {
    navigate("/instructor/course-builder")
  }

  const handleCreateLesson = () => {
    navigate("/instructor/course-builder")
  }

const handleViewCourse = (courseId) => {
  navigate(`/instructor/courses/${courseId}`)
}

  // const handleEditCourse = (courseId) => {
  //   navigate(`/instructor/course/${courseId}/edit`)
  // }

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await courseAPI.delete(courseId)
        setCourses(courses.filter((course) => course.id !== courseId))
      } catch (err) {
        alert("Error deleting course: " + err.message)
      }
    }
  }

const handleViewLesson = async (lessonId) => {
  try {
    // Get the courseId from the lesson object
    const lesson = lessons.find(l => l.id === lessonId);
    const courseId = lesson?.course?.id;
    
    // Fetch the videos for this lesson
    const videosResponse = await videoAPI.getByLesson(lessonId);
    const videos = videosResponse.data || [];
    
    // Determine the videoId to navigate to (first video if available)
    const videoId = videos.length > 0 ? videos[0].id : null;
    
    if (courseId) {
      if (videoId) {
        navigate(`/instructor/courses/${courseId}/lessons/${lessonId}/video/${videoId}`);
      } else {
        navigate(`/instructor/courses/${courseId}/lessons/${lessonId}`);
      }
    } else {
      // Fallback in case courseId isn't available
      if (videoId) {
        navigate(`/instructor/lessons/${lessonId}/video/${videoId}`);
      } else {
        navigate(`/instructor/lessons/${lessonId}`);
      }
    }
  } catch (error) {
    console.error("Error fetching videos for lesson:", error);
    // Fallback navigation if video fetch fails
    const lesson = lessons.find(l => l.id === lessonId);
    const courseId = lesson?.course?.id;
    if (courseId) {
      navigate(`/instructor/courses/${courseId}/lessons/${lessonId}`);
    } else {
      navigate(`/instructor/lessons/${lessonId}`);
    }
  }
}

  // const handleEditLesson = (lessonId) => {
  //   navigate(`/instructor/lesson/${lessonId}/edit`)
  // }

  // const handleDeleteLesson = async (lessonId) => {
  //   if (window.confirm("Are you sure you want to delete this lesson?")) {
  //     try {
  //       await lessonAPI.delete(lessonId)
  //       setLessons(lessons.filter((lesson) => lesson.id !== lessonId))
  //     } catch (err) {
  //       alert("Error deleting lesson: " + err.message)
  //     }
  //   }
  // }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <NavbarInstructor />
        <div className="pt-16 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 mt-15">

      <div className="pt-16 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">My {activeTab === 'courses' ? 'Courses' : 'Lessons'}</h1>
                <p className="text-xl text-gray-600">
                  {activeTab === 'courses' 
                    ? "Manage your Lebanese Sign Language courses and track their performance."
                    : "Manage your lessons and their content."}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={activeTab === 'courses' ? handleCreateCourse : handleCreateLesson}
                className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Create New {activeTab === 'courses' ? 'Course' : 'Lesson'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Statistics Cards - Only shown for courses tab */}
          {activeTab === 'courses' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Total Courses</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.totalCourses}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Total Students</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.totalStudents}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>

              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold text-gray-800">${stats.totalRevenue}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div> */}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                   <p className="text-sm font-medium text-gray-600 mb-1">Total Lessons</p>
                        <p className="text-3xl font-bold text-gray-800">
                          {stats.totalLessons ?? 0}
                        </p>
                    </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <PlayCircle className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>


              {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg. Rating</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {stats.averageRating > 0 ? stats.averageRating : "N/A"}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div> */}

            </div>




          )}

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'courses' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('courses')}
            >
              My Courses
            </button>
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'lessons' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('lessons')}
            >
              My Lessons
            </button>
          </div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-lg mb-8"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder={activeTab === 'courses' 
                    ? "Search courses by title or description..." 
                    : "Search lessons by title or description..."}
                  value={activeTab === 'courses' ? courseSearchTerm : lessonSearchTerm}
                  onChange={(e) => activeTab === 'courses' 
                    ? setCourseSearchTerm(e.target.value) 
                    : setLessonSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                />
              </div>

              {/* Sort By */}
              <div className="relative min-w-[150px]">
                <select
                  value={activeTab === 'courses' ? courseSortBy : lessonSortBy}
                  onChange={(e) => activeTab === 'courses' 
                    ? setCourseSortBy(e.target.value) 
                    : setLessonSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80"
                >
                  {activeTab === 'courses' ? (
                    <>
                      <option value="recent">Recently Updated</option>
                      <option value="students">Most Students</option>
                      <option value="rating">Highest Rated</option>
                      {/* <option value="revenue">Highest Revenue</option> */}
                      <option value="title">Alphabetical</option>
                    </>
                  ) : (
                    <>
                      <option value="recent">Recently Updated</option>
                      <option value="title">Alphabetical</option>
                      <option value="course">By Course</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Courses Grid */}
          {activeTab === 'courses' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {paginatedCourses.map((course, index) => (
                  console.log("Rendering course:", course.title, "Paid:", course.is_paid_level),
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/50 shadow-lg hover:shadow-xl transition-all group"
                  >
                    {/* Course Thumbnail */}
                    <div className="relative">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div
                        className="w-full h-48 bg-gradient-to-br from-purple-400 via-indigo-500 to-blue-500 flex items-center justify-center text-white text-lg font-semibold"
                      >
                        {course.title?.slice(0, 2).toUpperCase() || "LS"}
                      </div>
                    )}
                      {!course.is_paid_level ? (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full ml-2">
                              In Free Level
                            </span>
                          ) : (
                            <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full ml-2">
                              In Paid Level
                            </span>
                          )}



                      <div className="absolute top-4 right-4">
                        <div className="relative">
                          {/* <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                            <MoreVertical className="h-4 w-4 text-gray-600" />
                          </button> */}
                        </div>
                      </div>
                    </div>

                    {/* Course Content */}
                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{course.title}</h3>
                        <p className="text-gray-600 text-sm line-clamp-2">{course.description}</p>
                      </div>

                      {/* Course Stats */}
                      {/* <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center justify-center mb-1">
                            <Users className="h-4 w-4 text-blue-600 mr-1" />
                            <span className="text-sm font-medium text-blue-600">Students</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">{course.students || 0}</p>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center justify-center mb-1">
                            <Star className="h-4 w-4 text-green-600 mr-1" />
                            <span className="text-sm font-medium text-green-600">Rating</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">
                            {course.rating > 0 ? course.rating.toFixed(1) : "N/A"}
                          </p>
                        </div>
                      </div> */}

                      {/* Course Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          {/* <div className="flex items-center space-x-1">
                            <PlayCircle className="h-4 w-4" />
                            <span>{course.lessons_count || 0} lessons</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                           <span>{formatDuration(course.duration_minutes)}</span>
                          </div>   */}
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          {/* <span>Completion Rate: {course.completionRate || 0}%</span> */}
                          {/* <span>Revenue: ${course.revenue || 0}</span> */}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleViewCourse(course.id)}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                        >
                          <Eye className="h-4 w-4" />
                          <span>View/Edit</span>
                        </motion.button>
                        {/* <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleEditCourse(course.id)}
                          className="bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
                        >
                          <Edit className="h-4 w-4" />
                        </motion.button> */}
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleDeleteCourse(course.id)}
                          className="bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Empty State for Courses */}
              {filteredCourses.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50 col-span-full"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">No courses found</h3>
                  <p className="text-gray-500 mb-6">
                    {courseSearchTerm
                      ? "Try adjusting your search"
                      : "Create your first course to get started"}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCreateCourse}
                    className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Create Your First Course</span>
                  </motion.button>
                </motion.div>
              )}
            </div>
          )}

            {activeTab === 'courses' && filteredCourses.length > ITEMS_PER_PAGE && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setCoursePage(prev => Math.max(prev - 1, 1))}
                  disabled={coursePage === 1}
                  className="px-3 py-1 mx-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Prev
                </button>
                <span className="px-4 py-1 text-gray-600 font-semibold">
                  Page {coursePage} of {Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)}
                </span>
                <button
                  onClick={() => setCoursePage(prev => Math.min(prev + 1, Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)))}
                  disabled={coursePage === Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)}
                  className="px-3 py-1 mx-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          {/* Lessons Grid */}
          {activeTab === 'lessons' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {paginatedLessons.map((lesson, index) => (
                    console.log("🧾 Rendering lesson:", lesson),
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/50 shadow-lg hover:shadow-xl transition-all group"
                  >
                    {/* Lesson Thumbnail */}
                    <div className="relative">
                     {lesson.thumbnail ? (
  <img
                          src={lesson.thumbnail}
                          alt={lesson.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex items-center justify-center text-white text-xl font-semibold text-center px-4">
                          {lesson.title || "Untitled"}
                        </div>
                      )}

                      <div className="absolute top-4 right-4">
                        <div className="relative">
                          <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                            <MoreVertical className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Lesson Content */}
                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{lesson.title}</h3>
                        <p className="text-gray-600 text-sm line-clamp-2">{lesson.description}</p>
                      </div>

                      {/* Lesson Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center justify-center mb-1">
                            <PlayCircle className="h-4 w-4 text-blue-600 mr-1" />
                            <span className="text-sm font-medium text-blue-600">Videos</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">{lesson.videos?.length || 0}</p>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center justify-center mb-1">
                            <Clock className="h-4 w-4 text-green-600 mr-1" />
                            <span className="text-sm font-medium text-green-600">Duration</span>
                          </div>
                          <p className="text-lg font-bold text-gray-800">
                    {lesson.duration || "N/A"}
                          </p>
                        </div>
                      </div>

                      {/* Associated Course */}
                      {lesson.course && (
                        <div className="mb-4">
                          <p className="text-sm text-gray-500">Part of course:</p>
                          <p className="text-sm font-medium text-gray-700">{lesson.course.title}</p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleViewLesson(lesson.id)}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                        >
                          <Eye className="h-4 w-4" />
                          <span>View</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleDeleteLesson(lesson.id)}
                          className="bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Empty State for Lessons */}
              {filteredLessons.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50 col-span-full"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">No lessons found</h3>
                  <p className="text-gray-500 mb-6">
                    {lessonSearchTerm
                      ? "Try adjusting your search"
                      : "Create your first lesson to get started"}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCreateLesson}
                    className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Create Your First Lesson</span>
                  </motion.button>
                </motion.div>
              )}
            </div>
          )}

          {/* Pagination Controls for Lessons */}
      {activeTab === 'lessons' && filteredLessons.length > ITEMS_PER_PAGE && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setLessonPage(prev => Math.max(prev - 1, 1))}
            disabled={lessonPage === 1}
            className="px-3 py-1 mx-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-4 py-1 text-gray-600 font-semibold">
            Page {lessonPage} of {Math.ceil(filteredLessons.length / ITEMS_PER_PAGE)}
          </span>
          <button
            onClick={() => setLessonPage(prev => Math.min(prev + 1, Math.ceil(filteredLessons.length / ITEMS_PER_PAGE)))}
            disabled={lessonPage === Math.ceil(filteredLessons.length / ITEMS_PER_PAGE)}
            className="px-3 py-1 mx-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
        </div>
      </div>
    </div>
  )
}

export default CoursesInstructor