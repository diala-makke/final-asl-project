import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import throttle from "lodash/throttle";
import {
  Users,
  BookOpen,
  DollarSign,
  Eye,
  UserPlus,
  GraduationCap,
  Award,
  Clock,
  FileText,
  CheckCircle,
  BarChart3,
  Plus,
  Star,
  Activity,
  RefreshCw,
  AlertCircle,
  Calendar,
  Frown,
  ServerCrash,
  Network,
  ShieldAlert,
   
} from "lucide-react";
import Chart from "react-apexcharts";
import { 
  examAPI, 
  examSubmissionAPI, 
  adminAPI, 
  userAPI, 
  courseAPI,
  certificateAPI,
  ratingAPI,
  levelAPI,
    examQuestionAPI, 

} from "../../api";

// Error types for better error handling
const ERROR_TYPES = {
  NETWORK: "network",
  SERVER: "server",
  AUTH: "auth",
  DATA: "data",
  UNKNOWN: "unknown",
};

const getErrorDetails = (error) => {
  if (!error.response) {
    return {
      type: ERROR_TYPES.NETWORK,
      message: "Network error - please check your internet connection",
      icon: Network,
    };
  }

  const status = error.response?.status;
  const data = error.response?.data;

  switch (status) {
    case 401:
    case 403:
      return {
        type: ERROR_TYPES.AUTH,
        message: data?.message || "Authentication failed - please login again",
        icon: ShieldAlert,
      };
    case 500:
      return {
        type: ERROR_TYPES.SERVER,
        message: data?.message || "Server error - please try again later",
        icon: ServerCrash,
      };
    case 404:
    case 422:
      return {
        type: ERROR_TYPES.DATA,
        message: data?.message || "Data processing error - invalid response",
        icon: AlertCircle,
      };
    default:
      return {
        type: ERROR_TYPES.UNKNOWN,
        message: data?.message || "An unexpected error occurred",
        icon: Frown,
      };
  }
};

const DashboardAdmin = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalRevenue: 0,
    activeStudents: 0,
    totalHours: 0,
    certificatesIssued: 0,
    averageRating: 0,
    newUsersThisMonth: 0,
    activeEnrollments: 0,
    averageCourseRating: 0,
    topCourses: [],
    recentCompletions: [],
    recentRegistrations: [],
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [examStats, setExamStats] = useState({
    multipleChoiceQuestions: 0,
    videoQuestions: 0,
    imageQuestions: 0,
    timedExams: 0,
    totalExams: 0,
    activeExams: 0,
    totalSubmissions: 0,
    averageScore: 0,
    recentSubmissions: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState("month");
  const [activeTab, setActiveTab] = useState("overview");
  const [retryCount, setRetryCount] = useState(0);

  const resetError = () => {
    setError(null);
    setRetryCount(0);
  };

  const [revenueChartData, setRevenueChartData] = useState([]);
const [userGrowthData, setUserGrowthData] = useState({ new: [], active: [] });


  const formatUserData = (list, key = 'new_users') =>
  list.map(item => item[key] || 0);



const fetchDashboardData = async () => {
  setLoading(true);
  resetError();

  try {
    const now = new Date();

    const isWithinLastDays = (dateStr, days = 5) => {
      if (!dateStr) return false;
      const created = new Date(dateStr);
      const diff = (now - created) / (1000 * 60 * 60 * 24); // difference in days
      return diff <= days;
    };

    const formatDateOnly = (dateStr) => {
      if (!dateStr) return "";
      return new Date(dateStr).toISOString().slice(0, 10);
    };

    // Fetch core stats in parallel
 const [
  usersRes,
  examsRes,
  certsRes,
  ratingsRes,
  hoursRes,
  coursesRes,
  revenueRes,
  monthlyRevenueRes,
  monthlyUsersRes
] = await Promise.all([
  userAPI.getAllUsers(),
  examAPI.getAll(),
  certificateAPI.getAll(),
  ratingAPI.getAllRatings(),
  courseAPI.getTotalLearningHours(),
  courseAPI.getAll(),
  adminAPI.getTotalRevenue(),
  adminAPI.getMonthlyRevenue(),      
  adminAPI.getMonthlyUserStats()    
]);



const monthlyRevenue = monthlyRevenueRes.data.map(entry => ({
  x: `${entry.month}-01`,
  y: entry.total
}));


    const courses = coursesRes.data;
    const totalCourses = courses.length;

    const totalRevenue = revenueRes.data.total_revenue || 0;

  

    const newUsers = monthlyUsersRes.data.new_users.map(entry => ({
  x: `${entry.month}-01`,
  y: entry.new_users || 0
}));

const activeUsersChart = monthlyUsersRes.data.active_users.map(entry => ({
  x: `${entry.month}-01`,
  y: entry.active_users || 0
}));



console.log("NEW USERS:", monthlyUsersRes.data.new_users);
console.log("ACTIVE USERS:", monthlyUsersRes.data.active_users);


setRevenueChartData(monthlyRevenue);
setUserGrowthData({ new: newUsers, active: activeUsersChart });



    const users = usersRes.data;
    const exams = examsRes.data;
    console.log("✅ Exams fetched:", exams);

    const recentUsersRes = await userAPI.getRecentUsers(10);
    const recentUsers = recentUsersRes.data || [];

    const certificates = certsRes.data.data || [];
    const ratings = ratingsRes.data || [];
    const totalHours = hoursRes.data.total_learning_hours || 0;

console.log("✅ Users:", users);
console.log("✅ Certificates:", certificates);
console.log("✅ Ratings:", ratings);

    const allQuestions = [];
for (const exam of exams) {
  try {
    const res = await examAPI.getById(exam.id);
    const questionsRes = await examQuestionAPI.getByExam(exam.id);
    allQuestions.push(...(questionsRes.data || []));
  } catch (err) {
    console.warn(`Failed to load questions for exam ${exam.id}`);
  }
}

const multipleChoiceQuestions = allQuestions.filter(q =>
  q?.answer_type?.toLowerCase() === "multiple_choice"
).length;

const videoQuestions = allQuestions.filter(q =>
  q?.question_type?.toLowerCase() === "video"
).length;

const imageQuestions = allQuestions.filter(q =>
  q?.question_type?.toLowerCase() === "image"
).length;

// Fetch submissions and calculate stats
const submissionRes = await examSubmissionAPI.getAll();
const submissions = submissionRes.data || [];

const submissionGroups = {};

submissions.forEach((submission) => {
  const key = `${submission.student_id}-${submission.exam_id}`;
  if (!submissionGroups[key]) {
    submissionGroups[key] = {
      studentId: submission.student_id,
      examId: submission.exam_id,
    };
  }
});

const gradedResults = [];

for (const key in submissionGroups) {
  const { studentId, examId } = submissionGroups[key];
  try {
    const gradeRes = await examAPI.gradeStudent(examId, studentId);
    gradedResults.push({
      studentId,
      examId,
      score: gradeRes.data?.score ?? 0,
    });
  } catch (err) {
    console.warn(`Failed to grade student ${studentId} for exam ${examId}`);
  }
}

const averageScore = gradedResults.length > 0 
  ? Math.round(gradedResults.reduce((sum, r) => sum + Number(r.score), 0) / gradedResults.length)
  : 0;

const totalSubmissions = gradedResults.length;

console.log({averageScore, gradedResults , totalSubmissions});


  
console.log(" Submissions fetched:", submissions);
console.log(" Questions fetched:", allQuestions);

const recentSubmissions = submissions
  .slice(-5)
  .map((s,i) => ({
    examName: exams.find((e) => e.id === s.exam_id)?.name || "Unknown",
    studentName: `ID ${s.student_id}`, 
    score: gradedResults[i].score || 0,
    status: (gradedResults[i].score || 0) >= 50 ? "passed" : "failed",
    date: exams.find((e) => e.id === s.exam_id)?.created_at?.slice(0, 10),
  }));

   const totalUsers = users.length;
const activeInstructors = users.filter((user) => user.role_id === 2).length;


    const newUsersThisMonth = users.filter((user) => {
      const createdAt = new Date(user.created_at);
      return (
        createdAt.getMonth() === now.getMonth() &&
        createdAt.getFullYear() === now.getFullYear()
      );
    }).length;

    const avgRating = ratings.length
      ? (ratings.reduce((sum, r) => sum + (r.stars || 0), 0) / ratings.length).toFixed(1)
      : 0;

    // 🌟 Build recent activity log for last 5 days
    const recent = [];

    users.slice(-60).forEach((user) => {
      if (isWithinLastDays(user.created_at, 5)) {
        recent.push({
          id: `user-${user.id}`,
          type: "user",
          message: `New user registered: ${user.name} (${user.email})`,
          time: user.created_at,
          icon: UserPlus,
          color: "text-blue-500",
        });
      }
    });

    exams.slice(-60).forEach((exam) => {
      if (isWithinLastDays(exam.created_at, 5)) {
        recent.push({
          id: `exam-${exam.id}`,
          type: "exam",
          message: `New exam created: ${exam.name}`,
          time: exam.created_at,
          icon: FileText,
          color: "text-green-500",
        });
      }
    });

    const sortedRecent = recent.sort((a, b) => new Date(b.time) - new Date(a.time));

    // Update state with computed stats and activity
setStats((prev) => ({
  ...prev,
  totalUsers,
  newUsersThisMonth,
  activeInstructors,
  certificatesIssued: certificates.length,
  averageRating: avgRating,
  totalHours,
  totalCourses,
  totalRevenue,
  recentRegistrations: recentUsers,
}));


setExamStats({
  multipleChoiceQuestions,
  videoQuestions,
  imageQuestions,
  timedExams: exams.filter(e => e?.duration > 0).length,
  totalExams: exams.length,
  activeExams: exams.filter(e => !e?.deleted_at).length,
  // totalSubmissions: submissions.length,
  averageScore,
  totalSubmissions,
  recentSubmissions,
});

console.log("📊 Final Exam Stats", {
  multipleChoiceQuestions,
  videoQuestions,
  imageQuestions,
  timedExams: exams.filter(e => e.duration !== null).length,
  totalExams: exams.length,
  activeExams: exams.filter(e => !e.deleted_at).length,
  totalSubmissions: submissions.length,
  averageScore,
  recentSubmissions,
});


console.log("REVENUEEE", totalRevenue)

    setRecentActivity(sortedRecent.slice(0, 10)); // limit to 20 latest
  } catch (err) {
    const errorDetails = getErrorDetails(err);
    setError({
      ...errorDetails,
      retryable: errorDetails.type !== ERROR_TYPES.AUTH,
    });

    if (errorDetails.type === ERROR_TYPES.NETWORK && retryCount < 3) {
      const retryDelay = 2000 * (retryCount + 1);
      setTimeout(() => {
        setRetryCount((prev) => prev + 1);
      }, retryDelay);
    }
  } finally {
    setLoading(false);
  }
};


 // Throttle the dashboard data fetching to prevent rapid re-calls (once every 5s)
const throttledFetchDashboardData = throttle(() => {
  fetchDashboardData();
}, 5000);

useEffect(() => {
  fetchDashboardData(); // ✅ Only call directly once at mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

useEffect(() => {
  if (retryCount > 0 && retryCount <= 3) {
    fetchDashboardData(); // ✅ Trigger retry after delay
  }
}, [retryCount]);


const handleRefresh = () => {
  if (error?.type === ERROR_TYPES.AUTH) {
    window.location.href = "/login";
  } else {
    throttledFetchDashboardData();
  }
};

  // Main statistics cards
  const mainStats = [
  {
    title: "New Users (This Month)",
    value: stats.newUsersThisMonth?.toLocaleString(),
    icon: UserPlus,
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    // change: stats.totalUsers > 0
    //   ? `${Math.round((stats.newUsersThisMonth / stats.totalUsers) * 100)}%`
    //   : "0%",
    changeType: stats.newUsersThisMonth > 0 ? "increase" : "neutral",
  },
  {
    title: "Total Courses",
    value: stats.totalCourses?.toLocaleString(),
    icon: BookOpen,
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100",
    // change: "+5%", // You can replace this with a real calculation if needed
    changeType: "increase",
  },
  {
    title: "Total Revenue",
    value: `$${stats.totalRevenue?.toLocaleString()}`,
    icon: DollarSign,
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100",
    // change: "+18%", // You can replace this with a real calculation if needed
    changeType: "increase",
  },
  {
  title: "Active Users", 
  value: stats.activeInstructors?.toLocaleString(),
  icon: Activity,
  color: "from-green-500 to-green-600",
  bgColor: "from-green-50 to-green-100",
  // change: stats.totalUsers > 0
  //   ? `${Math.round((stats.activeInstructors / stats.totalUsers) * 100)}%`
  //   : "0%",
  changeType: stats.activeInstructors > 0 ? "increase" : "neutral",
}

];


  // Exam statistics cards
  const examStatsCards = [
    {
      title: "Multiple Choice",
      value: examStats.multipleChoiceQuestions || 0,
      icon: CheckCircle,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Video Questions",
      value: examStats.videoQuestions || 0,
      icon: Eye,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Image Questions",
      value: examStats.imageQuestions || 0,
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Timed Exams",
      value: examStats.timedExams || 0,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  // Quick actions
  const quickActions = [
    {
      title: "Create New Exam",
      description: "Build a new assessment",
      icon: Plus,
      color: "from-blue-500 to-blue-600",
      link: "/admin/exam-builder",
    },
    {
      title: "Manage Users",
      description: "View and manage all users",
      icon: Users,
      color: "from-green-500 to-green-600",
      link: "/admin/users",
    },
    {
      title: "View all Course",
      description: "View detailed course metrics",
      icon: BarChart3,
      color: "from-purple-500 to-purple-600",
      link: "/admin/course-admin",
    },
    {
      title: "View All Exams",
      description: "Manage platform exams",
      icon: FileText,
      color: "from-orange-500 to-orange-600",
      link: "/admin/exams",
    },
  ];

  // Chart options
const revenueChartSeries = [{
  name: 'Revenue',
  data: revenueChartData
}];

const revenueChartOptions = {
  chart: {
    id: 'revenue-chart',
    toolbar: { show: false },
    zoom: { enabled: false }
  },
  xaxis: {
    type: 'datetime',
    labels: {
      format: 'MMM yy'
    }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth',
    width: 2
  },
  markers: {
    size: 4,
    strokeWidth: 2,
    hover: {
      size: 6
    }
  },
  tooltip: {
    x: {
      format: 'MMM yyyy'
    }
  },
  fill: {
    type: 'gradient',
    gradient: {
      shade: 'light',
      type: 'vertical',
      shadeIntensity: 0.4,
      inverseColors: false,
      opacityFrom: 0.4,
      opacityTo: 0.1,
      stops: [0, 100]
    }
  }
};



const userGrowthSeries = [
  {
    name: 'New Users',
    data: userGrowthData.new
  },
  {
    name: 'Active Users',
    data: userGrowthData.active
  }
];

const userGrowthOptions = {
  chart: {
    id: 'user-growth-chart',
    toolbar: {
      show: false
    },
    zoom: {
      enabled: false
    }
  },
  xaxis: {
    type: 'datetime',
    labels: {
      format: 'MMM yy'
    }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth',
    width: 2
  },
  markers: {
    size: 5,
    strokeWidth: 2,
    hover: {
      size: 7
    }
  },
  tooltip: {
    x: {
      format: 'MMM yyyy'
    }
  },
  fill: {
    type: 'gradient',
    gradient: {
      shade: 'light',
      type: 'vertical',
      shadeIntensity: 0.4,
      inverseColors: false,
      opacityFrom: 0.4,
      opacityTo: 0.1,
      stops: [0, 100]
    }
  }
};



  // Error display component
  const ErrorDisplay = () => {
    const Icon = error?.icon || AlertCircle;
    
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-4xl mx-auto text-center"
      >
        <div className="flex flex-col items-center">
          <Icon className="h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-red-800 mb-2">
            {error.type === ERROR_TYPES.NETWORK && "Connection Problem"}
            {error.type === ERROR_TYPES.SERVER && "Server Error"}
            {error.type === ERROR_TYPES.AUTH && "Authentication Required"}
            {error.type === ERROR_TYPES.DATA && "Data Error"}
            {error.type === ERROR_TYPES.UNKNOWN && "Something Went Wrong"}
          </h2>
          <p className="text-red-600 mb-4">{error.message}</p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {error.retryable && (
              <button
                onClick={handleRefresh}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Retry Now</span>
              </button>
            )}
            
            {error.type === ERROR_TYPES.AUTH ? (
              <Link
                to="/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2"
              >
                <span>Go to Login</span>
              </Link>
            ) : (
              <button
                onClick={() => window.location.reload()}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2"
              >
                <span>Reload Page</span>
              </button>
            )}
          </div>

          {retryCount > 0 && error.type === ERROR_TYPES.NETWORK && (
            <p className="text-xs text-gray-500 mt-3">
              Attempt {retryCount} of 3...
            </p>
          )}
        </div>
      </motion.div>
    );
  };

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="pt-16 p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-200 rounded-2xl"></div>
            <div className="h-96 bg-gray-200 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading && !stats.totalUsers) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <div className="pt-16 p-8">
          <ErrorDisplay />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 mt-15">
      <div className="pt-16 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with controls */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-1">Admin Dashboard</h1>
              <p className="text-lg text-gray-600">
                Welcome back! Here's what's happening with your platform.
              </p>
            </div>
            
            {/* <div className="flex items-center gap-3">
              <div className="flex items-center bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setTimeRange("week")}
                  className={`px-3 py-2 text-sm font-medium ${timeRange === "week" ? "bg-purple-100 text-purple-700" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  Week
                </button>
                <button
                  onClick={() => setTimeRange("month")}
                  className={`px-3 py-2 text-sm font-medium ${timeRange === "month" ? "bg-purple-100 text-purple-700" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  Month
                </button>
                <button
                  onClick={() => setTimeRange("year")}
                  className={`px-3 py-2 text-sm font-medium ${timeRange === "year" ? "bg-purple-100 text-purple-700" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  Year
                </button>
              </div>
              
              <button
                onClick={handleRefresh}
                className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"
                aria-label="Refresh data"
              >
                <RefreshCw className={`h-5 w-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div> */}
          </motion.div>

          {/* Tabs */}
          <div className="mb-6 border-b border-gray-200">
            <nav className="flex space-x-8">
              {['overview', 'exams', 'users'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-1 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-purple-600 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Main Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
                  {mainStats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`bg-gradient-to-br ${stat.bgColor} rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all`}
                      >
                        <div className="flex items-center justify-between mb-3 md:mb-4">
                          <div
                            className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r ${stat.color} rounded-lg md:rounded-xl flex items-center justify-center`}
                          >
                            <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                          </div>
                          <div className="text-right">
                            <span
                              className={`text-xs md:text-sm font-medium ${
                                stat.changeType === "increase" ? "text-green-600" : 
                                stat.changeType === "decrease" ? "text-red-600" : "text-gray-500"
                              }`}
                            >
                              {stat.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs md:text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">{stat.value || 0}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-gray-800">Revenue Overview</h2>
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="h-[300px] md:h-[350px]">
                      <Chart
                        options={revenueChartOptions}
                        series={revenueChartSeries}
                        type="area"
                        height="100%"
                      />
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-gray-800">User Growth</h2>
                      <Users className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="h-[300px] md:h-[350px]">
                      <Chart
                        options={userGrowthOptions}
                        series={userGrowthSeries}
                        type="line"
                        height="100%"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Quick Actions and Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  {/* Quick Actions */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                  >
                    <h2 className="text-xl font-bold text-gray-800 mb-4 md:mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      {quickActions.map((action, index) => {
                        const Icon = action.icon;
                        return (
                          <Link
                            key={action.title}
                            to={action.link}
                            className="group p-3 md:p-4 rounded-lg md:rounded-xl border border-gray-200 hover:border-transparent hover:shadow-lg transition-all"
                          >
                            <div
                              className={`w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mb-2 md:mb-3 group-hover:scale-110 transition-transform`}
                            >
                              <Icon className="h-4 w-4 md:h-5 md:w-5 text-white" />
                            </div>
                            <h3 className="text-sm md:text-base font-semibold text-gray-800 mb-1">{action.title}</h3>
                            <p className="text-xs md:text-sm text-gray-600">{action.description}</p>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Recent Activity */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                  >
                    <div className="flex items-center justify-between mb-4 md:mb-6">
                      <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
                      <Activity className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="space-y-3 md:space-y-4 max-h-[400px] overflow-y-auto pr-2">
                      {recentActivity.length > 0 ? (
                        recentActivity.map((activity, index) => {
                          const Icon = activity.icon;
                          return (
                            <motion.div
                              key={activity.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.4 + index * 0.05 }}
                              className="flex items-start space-x-2 md:space-x-3 p-2 md:p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <div className="flex-shrink-0">
                                <Icon className={`h-4 w-4 md:h-5 md:w-5 ${activity.color}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs md:text-sm text-gray-800">{activity.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                              </div>
                            </motion.div>
                          );
                        })
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          No recent activity
                        </div>
                      )}
                    </div>
                    {/* {recentActivity.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-gray-200">
                        <Link to="/admin/activity" className="text-xs md:text-sm text-purple-600 hover:text-purple-700 font-medium">
                          View all activity →
                        </Link>
                      </div>
                    )} */}
                  </motion.div>
                </div>

                {/* Additional Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8"
                >
                  <div className="bg-white/80 backdrop-blur-lg rounded-xl md:rounded-2xl shadow-xl border border-white/50 p-4 md:p-6 text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                      <Clock className="h-5 w-5 md:h-8 md:w-8 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                      {stats.totalHours?.toLocaleString() || 0}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600">Total Learning Hours</p>
                  </div>

                  <div className="bg-white/80 backdrop-blur-lg rounded-xl md:rounded-2xl shadow-xl border border-white/50 p-4 md:p-6 text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                      <Award className="h-5 w-5 md:h-8 md:w-8 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                      {stats.certificatesIssued?.toLocaleString() || 0}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600">Certificates Issued</p>
                  </div>

                  <div className="bg-white/80 backdrop-blur-lg rounded-xl md:rounded-2xl shadow-xl border border-white/50 p-4 md:p-6 text-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                      <Star className="h-5 w-5 md:h-8 md:w-8 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                      {stats.averageRating || 0}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600">Average Rating</p>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {activeTab === 'exams' && (
              <motion.div
                key="exams"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Exam Statistics Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6 mb-6 md:mb-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 md:mb-6">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">Exam Overview</h2>
                      <p className="text-sm md:text-base text-gray-600">Platform-wide exam statistics and performance</p>
                    </div>
                    <Link
                      to="/admin/exam-builder"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg md:rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Create Exam</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
                    <div className="text-center p-3 md:p-4 bg-blue-50 rounded-lg md:rounded-xl">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <FileText className="h-5 w-5 md:h-6 md:w-6 text-white" />
                      </div>
                      <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800">
                        {examStats.totalExams || 0}
                      </p>
                      <p className="text-xs md:text-sm text-gray-600">Total Exams</p>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-green-50 rounded-lg md:rounded-xl">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-white" />
                      </div>
                      <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800">
                        {examStats.activeExams || 0}
                      </p>
                      <p className="text-xs md:text-sm text-gray-600">Active Exams</p>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-purple-50 rounded-lg md:rounded-xl">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Users className="h-5 w-5 md:h-6 md:w-6 text-white" />
                      </div>
                      <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800">
                        {examStats.totalSubmissions?.toLocaleString() || 0}
                      </p>
                      <p className="text-xs md:text-sm text-gray-600">Submissions</p>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-orange-50 rounded-lg md:rounded-xl">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Award className="h-5 w-5 md:h-6 md:w-6 text-white" />
                      </div>
                      <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800">
                        {examStats.averageScore || 0}%
                      </p>
                      <p className="text-xs md:text-sm text-gray-600">Avg Score</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    {examStatsCards.map((card, index) => {
                      const Icon = card.icon;
                      return (
                        <motion.div
                          key={card.title}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + index * 0.05 }}
                          className={`${card.bgColor} rounded-lg md:rounded-xl p-3 md:p-4 text-center`}
                        >
                          <Icon className={`h-6 w-6 md:h-8 md:w-8 ${card.color} mx-auto mb-2`} />
                          <p className="text-base md:text-lg font-bold text-gray-800">{card.value}</p>
                          <p className="text-xs text-gray-600">{card.title}</p>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Recent Exam Submissions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                >
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Recent Exam Submissions</h2>
                  {examStats.recentSubmissions?.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Exam
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Student
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Score
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {examStats.recentSubmissions.map((submission, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                                {submission.examName}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {submission.studentName}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {submission.score}%
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  submission.status === 'passed' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {submission.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {submission.date}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No recent exam submissions
                    </div>
                  )}
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <Link 
                      to="/admin/exam-submissions" 
                      className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      View all submissions →
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {activeTab === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Users Overview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6 mb-6 md:mb-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 md:mb-6">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">Users Overview</h2>
                      <p className="text-sm md:text-base text-gray-600">Manage and analyze platform users</p>
                    </div>
                    <Link
                      to="/admin/users"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg md:rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>Add User</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
                    <div className="bg-blue-50 rounded-xl p-4 md:p-6 text-center">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <Users className="h-5 w-5 md:h-8 md:w-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                        {stats.totalUsers?.toLocaleString() || 0}
                      </h3>
                      <p className="text-sm md:text-base text-gray-600">Total Users</p>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4 md:p-6 text-center">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <GraduationCap className="h-5 w-5 md:h-8 md:w-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                      {stats.activeInstructors?.toLocaleString() || 0}
                      </h3>
                      <p className="text-sm md:text-base text-gray-600">Active Users</p>
                    </div>

                    <div className="bg-purple-50 rounded-xl p-4 md:p-6 text-center">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <UserPlus className="h-5 w-5 md:h-8 md:w-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                        {stats.newUsersThisMonth?.toLocaleString() || 0}
                      </h3>
                      <p className="text-sm md:text-base text-gray-600">New This Month</p>
                    </div>
                  </div>

                  {/* User Growth Chart */}
                  <div className="h-[300px] md:h-[350px]">
                    <Chart
                      options={userGrowthOptions}
                      series={userGrowthSeries}
                      type="line"
                      height="100%"
                    />
                  </div>
                </motion.div>

                {/* Recent Registrations */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                >
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Recent Registrations</h2>
                  {stats.recentRegistrations?.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Name
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Email
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Role
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Join Date
                            </th>
                            {/* <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th> */}
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {stats.recentRegistrations.map((user, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-4 py-3 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10">
                                 <div className="relative h-10 w-10">
                                <img
                                  className="h-full w-full rounded-full object-cover"
                                  src={user.avatar}
                                  alt={user.name}
                                  onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.style.display = "none";
                                    e.currentTarget.nextSibling.style.display = "flex";
                                  }}
                                />
                                <div
                                  className="hidden absolute inset-0 rounded-full bg-gray-200 text-gray-700 font-semibold flex items-center justify-center uppercase text-sm"
                                  style={{ fontSize: "0.75rem" }}
                                >
                                  {user.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .slice(0, 2)
                                    .join("")}
                                </div>
                                  </div>

                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {user.email}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  user.role === 'admin' 
                                    ? 'bg-purple-100 text-purple-800' 
                                    : user.role === 'instructor'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-green-100 text-green-800'
                                }`}>
                                  {user.role}
                                </span>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {user.joinDate}
                              </td>
                              {/* <td className="px-4 py-3 whitespace-nowrap">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  user.status === 'active' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {user.status}
                                </span>
                              </td> */}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No recent user registrations
                    </div>
                  )}
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <Link 
                      to="/admin/users" 
                      className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      View all users →
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {activeTab === 'courses' && (
              <motion.div
                key="courses"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Courses Overview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6 mb-6 md:mb-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 md:mb-6">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">Courses Overview</h2>
                      <p className="text-sm md:text-base text-gray-600">Manage and analyze platform courses</p>
                    </div>
                    <Link
                      to="/admin/courses/new"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg md:rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>New Course</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
                    <div className="bg-blue-50 rounded-xl p-4 md:p-6 text-center">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <BookOpen className="h-5 w-5 md:h-8 md:w-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                        {stats.totalCourses?.toLocaleString() || 0}
                      </h3>
                      <p className="text-sm md:text-base text-gray-600">Total Courses</p>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4 md:p-6 text-center">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <GraduationCap className="h-5 w-5 md:h-8 md:w-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                        {stats.activeEnrollments?.toLocaleString() || 0}
                      </h3>
                      <p className="text-sm md:text-base text-gray-600">Active Enrollments</p>
                    </div>

                    <div className="bg-purple-50 rounded-xl p-4 md:p-6 text-center">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                        <Star className="h-5 w-5 md:h-8 md:w-8 text-white" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 md:mb-2">
                        {stats.averageCourseRating || 0}/5
                      </h3>
                      <p className="text-sm md:text-base text-gray-600">Avg Rating</p>
                    </div>
                  </div>

                  {/* Top Courses */}
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 md:mb-4">Top Courses</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {stats.topCourses?.map((course, index) => (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
                      >
                        <div className="h-32 bg-gray-200 relative">
                          <img 
                            src={course.image} 
                            alt={course.title} 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-medium">
                            {course.enrollments} enrollments
                          </div>
                        </div>
                        <div className="p-4">
                          <h4 className="font-bold text-gray-800 mb-1 line-clamp-1">{course.title}</h4>
                          <div className="flex items-center mb-2">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="text-sm text-gray-700 ml-1">{course.rating}</span>
                            <span className="text-xs text-gray-500 ml-1">({course.reviews})</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-900">${course.price}</span>
                            <Link 
                              to={`/admin/courses/${course.id}`}
                              className="text-xs text-purple-600 hover:text-purple-700 font-medium"
                            >
                              View →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Recent Course Completions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-4 md:p-6"
                >
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Recent Course Completions</h2>
                  {stats.recentCompletions?.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Student
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Course
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Level
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Completed On
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Certificate
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {stats.recentCompletions.map((completion, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-4 py-3 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10">
                                    <img className="h-10 w-10 rounded-full" src={completion.studentAvatar || '/default-avatar.png'} alt="" />
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{completion.studentName}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {completion.courseName}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {completion.level}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {completion.completedOn}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                {completion.certificate ? (
                                  <a 
                                    href={completion.certificate} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-purple-600 hover:text-purple-700 font-medium"
                                  >
                                    View
                                  </a>
                                ) : (
                                  <span className="text-gray-400">None</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No recent course completions
                    </div>
                  )}
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <Link 
                      to="/admin/course-completions" 
                      className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      View all completions →
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;