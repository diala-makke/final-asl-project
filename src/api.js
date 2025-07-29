import axios from "axios";
import { ACCESS_TOKEN } from "./constant";

const api = axios.create({
baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/",
headers: {
  Accept: "application/json",
},
});

api.interceptors.request.use(
(config) => {
  const token =
    localStorage.getItem(ACCESS_TOKEN) ||
    sessionStorage.getItem(ACCESS_TOKEN);
  console.log("🛠️ Adding Authorization header:", token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
},
(error) => Promise.reject(error)
);

// Response interceptor: handle 401 unauthorized (redirect to login)
api.interceptors.response.use(
(response) => response,
(error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem(ACCESS_TOKEN);
    sessionStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    // window.location.href = "/login";
  }
  return Promise.reject(error);
}
);

// AUTH APIS
export const authAPI = {
login: (credentials) => api.post("api/login", credentials),
signup: (userData) => api.post("api/register", userData),
forgotPassword: (email) => api.post("api/forgot-password", { email }),
resetPassword: (data) => api.post("api/reset-password", data),
logout: () => {
  localStorage.removeItem(ACCESS_TOKEN);
  sessionStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem("user");
  sessionStorage.removeItem("user");
  return Promise.resolve();
},
getCurrentUser: () => api.get("/user"),
verify: (data) => api.post("api/verify", data),
};

// USER APIS

export const userAPI = {
getPurchasedLevels: (userId) => 
api.get(`api/users/${userId}/purchased-levels`),
createUser: (data) => api.post("api/users", data).catch(error => {
  console.log("Full error response:", error.response);
  throw error;
}),
changePassword: (data) => api.post("api/change-password", data),

getRecentUsers: (limit = 10) => api.get(`api/users/recent?limit=${limit}`),


create: (data) => {
  if (data instanceof FormData) {
    return api.post("api/videos", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }
  return api.post("api/videos", data);
},

uploadProfileImage: (formData) =>
  api.post("api/user/profile-image", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }),

deleteProfileImage: () => api.delete("api/user/profile-image"),

getUserById: (id) => api.get(`api/users/${id}`),
// updateUserProfileById: (id, data) => api.put(`api/users/${id}/profile`, data),
deleteUserById: (id) => api.delete(`api/users/${id}`), // Soft-delete (updates deleted_at)
updateUserProfile: (id, data) => api.put(`api/users/${id}/profile`, data),
updateUserRole: (id, data) => api.put(`api/users/${id}/role`, data),
getAllUsers: () => api.get("api/users"),
getInstructors: () => api.get("api/users/instructors"),
getStudents: () => api.get("api/students"),
getLevels: () => api.get("api/levels"),
getRoles: () => api.get("api/roles"), 
};
// LEVEL APIS
export const levelAPI = {
create: (data) => api.post("api/levels", data), 
getAll: () => api.get("api/levels"),
getLevelProgress: (levelId) => api.get(`/api/levels/${levelId}/progress`),
getById: (id) => api.get(`api/levels/${id}`),
getCoursesByLevel: (levelId) => api.get(`api/levels/${levelId}/courses`),
};

  // COURSE API
  export const courseAPI = {
  getAll: () => api.get("api/courses"),
getById: (id) => api.get(`api/courses/${id}`),
getCoursesByLevel: (levelId) => api.get(`/api/courses/level/${levelId}`),
create: (data) => api.post("api/courses", data),
update: (id, data) => api.put(`api/courses/${id}`, data),
delete: (id) => api.delete(`api/courses/${id}`),
getLessonsByCourse: (courseId) => api.get(`api/courses/${courseId}/lessons`),
markCompleted: (courseId) => api.post(`api/courses/${courseId}/completed`),
reorder: (data) => api.put("api/courses/reorder", data),

getWithLessonCount: () => api.get("/courses-with-lesson-count"),

getTotalLearningHours: () => api.get("api/admin/learning-hours"),




};

// LESSON API
export const lessonAPI = {
getByCourse: (courseId) => api.get(`api/course/${courseId}/lessons`),
// GET ALL VIDEOS FOR A LESSONS
getById: (lessonId) => api.get(`api/lesson/${lessonId}`),

// Get a specific lesson by ID with videos
getLessonVideos: (lessonId) => api.get(`api/lessons-videos/${lessonId}`),

create: (data) => api.post("api/lessons", data),
update: (id, data) => api.put(`api/lessons/${id}`, data),
delete: (id) => api.delete(`api/lessons/${id}`),
getVideos: (lessonId) => api.get(`api/lessons/${lessonId}/videos`),
reorder: (lessons) => api.put("api/lessons/reorder", { lessons }),
  getByUser: (userId) => api.get(`api/users/${userId}/lessons`)


};

// VIDEO API
export const videoAPI = {
getAll : () => api.get("api/videos"),
getByLesson: (lessonId) => api.get(`api/lesson/${lessonId}`),
getById: (id) => api.get(`api/videos/${id}`),
getVideosByLesson: (lessonId) => api.get(`/api/lessons/${lessonId}/videos`),

create: (data) => {
if (data instanceof FormData) {
return api.post("api/videos", data); // remove manual headers
}
return api.post("api/videos", data);
},
update: (id, data) => api.put(`api/videos/${id}`, data),
delete: (id) => api.delete(`api/videos/${id}`),
//Track video completion
markCompleted: (videoId) => api.post(`api/videos/${videoId}/completed`),

//Get progress by unit
getLessonProgress: (lessonId) =>
  api.get(`api/videos/lesson-progress/${lessonId}`),
getCourseProgress: (courseId) =>
  api.get(`api/videos/course-progress/${courseId}`),
getLevelProgress: (levelId) =>
  api.get(`api/videos/level-progress/${levelId}`),
getBatchCourseProgress: (courseIds) =>
  api.post("api/videos/course-progress/batch", {
    course_ids: courseIds,
  }),
};

export const jobAPI = {
  applyForJob: (formData) =>
    api.post("api/job-opportunities", formData),
  getAllApplications: () => api.get("api/job-opportunities"), // Admin only
  updateApplicationStatus: (id, status) => api.patch(`api/job-opportunities/${id}/status`, { status }), // Admin only
}

// COMMENT API
export const commentAPI = {
getByVideo: (videoId) => api.get(`api/videos/${videoId}/comments`),
create: (data) => api.post("api/comments", data),
update: (id, data) => api.put(`api/comments/${id}`, data),
delete: (id) => api.delete(`api/comments/${id}`),
};

export const updateProfile = (id, data) =>
api.put(`api/users/${id}/profile`, data, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem(ACCESS_TOKEN)}`,
  },
});

// EXAM API
export const examAPI = {
// Get all exams (for current user)
getAll: () => api.get("api/exams"),

updateStudentGrade: (examId, studentId, data) =>
    api.patch(`api/exams/${examId}/students/${studentId}/grades`, data),

//  for instructors or users
getByUserId: (id) => api.get(`api/exams?user_id=${id}`), 


// Create a new exam
create: (examData) => api.post("api/exams", examData),

// Get single exam
getById: (id) => api.get(`api/exams/${id}`),

// Update an exam
update: (id, examData) => api.put(`api/exams/${id}`, examData),

// Delete an exam
delete: (id) => api.delete(`api/exams/${id}`),

// Submit exam answers
submit: (examId, submissionData) => {
  return api.post(`api/exams/${examId}/submit`, submissionData);
},

// Get exam results
getResults: (examId) => api.get(`api/exams/${examId}/results`),

// Get certificate if available
getCertificate: (examId) =>
  api.get(`api/exams/${examId}/certificate`, {
    responseType: "blob",
  }),

// Upload answer image (for image upload questions)
uploadAnswerImage: (examId, questionId, formData) => {
  return api.post(
    `api/exams/${examId}/questions/${questionId}/answer-image`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
},


gradeStudent: (examId, studentId) =>
  api.get(`api/exams/${examId}/students/${studentId}/grades`),

getExamByLevel: (levelId) => api.get(`api/levels/${levelId}/exam`),

deleteSubmission: (examId) => api.delete(`api/exams/${examId}/submission`),
};

// EXAM QUESTION API
export const examQuestionAPI = {
// Get all questions for an exam
getByExam: (examId) => api.get(`api/exams/${examId}/questions`),

// Create a new question
create: (examId, questionData) =>
  api.post(`api/exams/${examId}/questions`, questionData),

// Get single question
getById: (examId, questionId) =>
  api.get(`api/exams/${examId}/questions/${questionId}`),

// Update a question
update: (examId, questionId, questionData) =>
  api.put(`api/exams/${examId}/questions/${questionId}`, questionData),

// Delete a question
delete: (examId, questionId) =>
  api.delete(`api/exams/${examId}/questions/${questionId}`),

// Reorder questions
reorder: (examId, questions) =>
  api.put(`api/exams/${examId}/questions/reorder`, { questions }),

// Upload question media (image/video)
uploadMedia: (examId, formData) => {
  return api.post(`api/exams/${examId}/questions/media`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
},

// Upload option image (for multiple choice)
uploadOptionImage: (examId, questionId, optionId, formData) => {
  return api.post(
    `api/exams/${examId}/questions/${questionId}/options/${optionId}/image`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
},
};

// EXAM SUBMISSION API
export const examSubmissionAPI = {
submit: (data) => api.post("api/exam-submissions", data),
gradeStudent: (studentId) => api.get(`api/students/${studentId}/grades`), // Update this to match your backend route
// New API calls for fetching submissions
getAll: () => api.get("api/exam-submissions"), // Get all submissions (for admin)
getByExam: (examId) => api.get(`api/exams/${examId}/submissions`), // Get submissions for a specific exam (for instructor)
getById: (submissionId) => api.get(`api/exam-submissions/${submissionId}`), // Get details of a single submission
updateGrade: (submissionId, data) =>
  api.patch(`api/exam-submissions/${submissionId}/grade`, data), // To update a submission's grade
};

// CERTIFICATE API
export const certificateAPI = {
generate: (userId, levelId) =>
  api.get(`api/certificates/generate/${userId}/${levelId}`),
download: (courseId) =>
  api.get(`api/certificate/download/${courseId}`, { responseType: "blob" }),
// fetch all certificates for the logged-in user
getAllForUser: (userId) => api.get(`api/certificates/user/${userId}`),
deleteCertificate: (userId, levelId) =>
  api.delete(`api/certificates/user/${userId}/level/${levelId}`),

getAll: () => api.get("api/certificates"), // For admin use



};

// RATING API
export const ratingAPI = {
// Create or update a rating for a video
rateVideo: (data) => api.post("api/rate", data),

// Get all ratings for a video
getVideoRatings: (videoId) => api.get(`api/rate/video/${videoId}`),

// Get the current user's rating for a video
getUserRating: (videoId) => api.get(`api/rate/video/${videoId}/user`),

// Delete the user's rating
deleteRating: (id) => api.delete(`api/rate/${id}`),

// FOR ADMIN 
getAllRatings: () => api.get("api/admin/ratings"),

// FOR INSTRUCTORS 
getInstructorRatings: () => api.get("api/ratings/instructor"),

};



// PAYMENT API
export const paymentAPI = {
// Real payment
pay: (levelId) => api.post(`api/pay/level/${levelId}`),

// Simulated payment success check (returns 1)
simulateSuccess: (levelId) => api.get(`api/pay/level/${levelId}/success`),

// Marks session as paid (simulated success)
simulateSuccessAction: (levelId, sessionId) =>
  api.post(
    `api/pay/level/${levelId}/success/action`,
    {},
    {
      params: { "cko-session-id": sessionId },
    }
  ),

// Optional: if simulating failure
simulateFailed: (levelId) => api.post(`api/pay/level/${levelId}/failed`),

// Confirm purchase completed
purchaseSuccess: (levelId) =>
  api.post(`api/levels/${levelId}/purchase/success`),
};

// ANNOUNCEMENT API
export const announcementAPI = {
  getAll: () => api.get("api/announcements"),
  create: (data) => api.post("api/announcements", data),
  getById: (id) => api.get(`api/announcements/${id}`),
  update: (id, data) => api.put(`api/announcements/${id}`, data),
  delete: (id) => api.delete(`api/announcements/${id}`),
  getInstructors: () => api.get("api/announcements/instructors"),
  autoCancelExpired: () => api.get("api/announcements/auto-cancel"),


};

// MEETINGS API
export const meetingAPI = {
schedule: (data) => api.post("api/meetings/schedule", data),
getAll: () => api.get("api/meetings"),
update: (meetingId, userId, data) =>
  api.put(`api/meetings/${meetingId}/${userId}`, data),
delete: (id) => api.delete(`api/meetings/${id}`),
};

// SECURE PHOTO EXAM API
export const secureAPI = {
getExamSubmissionPhoto: (id) =>
  api.get(`api/exam-submissions/${id}/photo`, { responseType: "blob" }),
};

//  Exam Answer Review API (admin/teacher only)
export const reviewAPI = {
getAll: () => api.get("api/exam-answers"),
overrideScore: (id, data) =>
  api.patch(`api/exam-answers/${id}/override`, data),
};

// Admin-specific APIs
export const adminAPI = {
getPurchases: () => api.get("api/admin/purchases"),
getPayments: () => api.get("api/admin/payments"),
getLevelPayments: () => api.get("api/admin/levels/payments"),
getTotalRevenue: () => api.get("api/admin/total-revenue"),

getMonthlyRevenue: () => api.get("api/admin/revenue/monthly"),
getMonthlyUserStats: () => api.get("api/admin/users/monthly"),

// Student progress for admin/instructor
getStudentCourseProgress: (userId, courseId) =>
api.get(`api/admin/user/${userId}/course/${courseId}/progress`),

getStudentLevelProgress: (userId, levelId) =>
api.get(`api/admin/user/${userId}/level/${levelId}/progress`),

getAllStudentsInCourse: (courseId) =>
api.get(`api/admin/course/${courseId}/students-progress`),

getAllStudentsInLevel: (levelId) =>
api.get(`api/admin/level/${levelId}/students-progress`),


getExamStats: () => api.get("api/admin/exams/stats"),


};

// INSTRUCTOR PROGRESS API
export const instructorAPI = {
// Get all students’ progress in instructor's courses
getStudentsProgressInCourses: (instructorId, courseId) =>
  api.get(`api/instructor/progress/courses/${instructorId}/${courseId}`),

getStats: () => api.get("/api/instructor/stats"),


// Get all students’ progress in a specific lesson owned by the instructor
getLessonStudentProgress: (userId, lessonId) =>
  api.get(`api/instructor/${userId}/lesson/${lessonId}/progress`),
};


//  Change password (adjust endpoint if different in your backend)
export const changePassword = (data) => api.post("api/change-password", data);

// MESSAGE -CHAT APIS
export const messagesAPI = {
createMessage: (messageData) => api.post("api/messages", messageData),
// getMessages: (chatId) => api.get(`/chats/${chatId}/messages`),
// markAsRead: (messageId) => api.put(`/messages/${messageId}/read`),
// deleteMessage: (messageId) => api.delete(`/messages/${messageId}`),
// uploadMedia: (formData) =>
//   api.post("/messages/media", formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   }),
// getAvailableUsers: (userType) => api.get(`/chats/available-users?type=${userType}`),
// createChat: (userId) => api.post("/chats", { userId }),
// getChatByParticipants: (userId) => api.get(`/chats/participants/${userId}`),
};

export default api;

// Response interceptor: handle 401 errors by trying to refresh the token
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error.response?.status === 401 &&
//       !originalRequest._retry
//     ) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken = localStorage.getItem(REFRESH_TOKEN);

//         if (!refreshToken) {
//           // No refresh token available, cannot refresh
//           return Promise.reject(error);
//         }

//         // Request new access token using refresh token
//         const response = await axios.post(
//           `${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/"}/auth/refresh`,
//           { refresh_token: refreshToken },
//           {
//             headers: { Accept: "application/json" },
//           }
//         );

//         const { access_token, refresh_token } = response.data;

//         // Save new tokens to localStorage
//         localStorage.setItem(ACCESS_TOKEN, access_token);
//         if (refresh_token) {
//           localStorage.setItem(REFRESH_TOKEN, refresh_token);
//         }

//         // Update authorization header and retry original request
//         originalRequest.headers.Authorization = `Bearer ${access_token}`;
//         return api(originalRequest);
//       } catch (refreshError) {
//         // Refresh failed - clear tokens and optionally redirect to login
//         localStorage.removeItem(ACCESS_TOKEN);
//         localStorage.removeItem(REFRESH_TOKEN);
//         return Promise.reject(refreshError);
//       }
//     }
//     return Promise.reject(error);
//   }
// );
// getByMeeting: (meetingId) => api.get(`api/announcements/${meetingId}`),
// create: (data) => api.post("api/announcements", data),
// delete: (id) => api.delete(`api/announcements/${id}`),