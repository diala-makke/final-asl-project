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
      const token = localStorage.getItem(ACCESS_TOKEN) || sessionStorage.getItem(ACCESS_TOKEN);
      console.log("🛠️ Adding Authorization header:", token);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );


// ✅ Response interceptor: handle 401 unauthorized (redirect to login)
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
};

// USER APIS

export const userAPI = {
  createUser: (data) => api.post("api/users", data),
  getUserById: (id) => api.get(`api/users/${id}`),
  // updateUserProfileById: (id, data) => api.put(`api/users/${id}/profile`, data),
  deleteUserById: (id) => api.delete(`api/users/${id}`), // Soft-delete (updates deleted_at)
  updateUserProfile: (id, data) => api.put(`api/users/${id}/profile`, data),
  updateUserRole: (id, data) => api.put(`api/users/${id}/role`, data),
  getAllUsers: () => api.get("api/users"),
  getInstructors: () => api.get("api/users/instructors"),
  getStudents: () => api.get("api/students"),
  getLevels: () => api.get("api/levels"),
  getRoles: () => api.get("api/roles"), // Adjust this endpoint if your backend uses a different one

};
// LEVEL APIS
export const levelAPI = {
  getAll: () => api.get("api/levels"),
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
};

// LESSON API
export const lessonAPI = {
  getByCourse: (courseId) => api.get(`api/course/${courseId}/lessons`),

  // GET ALL VIDEOS FOR A LESSONS
  getById: (lessonId) => api.get(`api/lesson/${lessonId}`),

  // Get a specific lesson by ID with videos
  getLessonVideos: (lessonId)=> api.get(`api/lessons-videos/${lessonId}`),
  
  create: (data) => api.post("api/lessons", data),
  update: (id, data) => api.put(`api/lessons/${id}`, data),
  delete: (id) => api.delete(`api/lessons/${id}`),
  getVideos: (lessonId) => api.get(`api/lessons/${lessonId}/videos`),
};

// VIDEO API
export const videoAPI = {
  getByLesson: (lessonId) => api.get(`api/lesson/${lessonId}`),
  getById: (id) => api.get(`api/videos/${id}`),
  create: (data) => api.post("api/videos", data),
  update: (id, data) => api.put(`api/videos/${id}`, data),
  delete: (id) => api.delete(`api/videos/${id}`),
  markCompleted: (videoId) => api.post(`api/videos/${videoId}/completed`),
};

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
  getAll: () => api.get("api/exams"),
  create: (data) => api.post("api/exams", data),
  getById: (id) => api.get(`api/exams/${id}`),
  update: (id, data) => api.put(`api/exams/${id}`, data),
  delete: (id) => api.delete(`api/exams/${id}`),
  submit: (examId, answers) => api.post(`api/exams/${examId}/submit`, answers),
};

// EXAM SUBMISSION API
export const examSubmissionAPI = {
  submit: (data) => api.post("api/exam-submissions", data),
  gradeStudent: (studentId) => api.get(`api/exam-submissions/grade/${studentId}`),
};


// CERTIFICATE API
export const certificateAPI = {
  generate: (userId, levelId) => api.get(`api/certificates/generate/${userId}/${levelId}`),
  download: (courseId) => api.get(`api/certificate/download/${courseId}`, { responseType: "blob" }),
};


// PAYMENT API
export const paymentAPI = {
  pay: (levelId, data) => api.post(`api/pay/level/${levelId}`, data),
  simulate: (levelId) => api.post(`api/simulate-payment/level/${levelId}`),
  purchaseSuccess: (levelId) => api.post(`api/levels/${levelId}/purchase/success`),
};

// ANNOUNCEMENT API
export const announcementAPI = {
  getByMeeting: (meetingId) => api.get(`api/announcements/${meetingId}`),
  create: (data) => api.post("api/announcements", data),
  delete: (id) => api.delete(`api/announcements/${id}`),
};


// MEETINGS API
export const meetingAPI = {
  schedule: (data) => api.post("api/meetings/schedule", data),
  getAll: () => api.get("api/meetings"),
  update: (meetingId, userId, data) => api.put(`api/meetings/${meetingId}/${userId}`, data),
  delete: (id) => api.delete(`api/meetings/${id}`),
};

// SECURE PHOTO EXAM API
export const secureAPI = {
  getExamSubmissionPhoto: (id) => api.get(`api/exam-submissions/${id}/photo`, { responseType: "blob" }),
};

//  Exam Answer Review API (admin/teacher only)
export const reviewAPI = {
  getAll: () => api.get("api/exam-answers"),
  overrideScore: (id, data) => api.patch(`api/exam-answers/${id}/override`, data),
};

// Admin-specific APIs
export const adminAPI = {
  getPurchases: () => api.get("api/admin/purchases"),
  getPayments: () => api.get("api/admin/payments"),
  getLevelPayments: () => api.get("api/admin/levels/payments"),
};

// 🔑 Change password (adjust endpoint if different in your backend)
export const changePassword = (data) =>
  api.post("api/change-password", data);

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
}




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