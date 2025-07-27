import { useState, useEffect, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Calendar,
  Clock,
  Megaphone,
  Save,
  AlertCircle,
  MessageSquare,
  Users,
  Link,
  Type,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import NavbarAdmin from "./NavbarAdmin";
import { announcementAPI, userAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";

const InstructorSearchDropdown = ({ 
  instructors, 
  selectedInstructor, 
  onSelectInstructor 
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredInstructors = instructors.filter(instructor =>
    instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    instructor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Search instructors..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
        />
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2"
        >
          <svg
            className={`h-5 w-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute z-10 mt-1 w-full bg-white rounded-xl shadow-lg border border-gray-200 max-h-60 overflow-auto"
        >
          <ul className="py-1">
            {filteredInstructors.length > 0 ? (
              filteredInstructors.map((instructor) => (
                <li
                  key={instructor.id}
                  className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                    selectedInstructor?.id === instructor.id ? 'bg-purple-50' : ''
                  }`}
                  onClick={() => {
                    onSelectInstructor(instructor);
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                >
                  <div className="font-medium text-gray-800">{instructor.name}</div>
                  <div className="text-sm text-gray-500">{instructor.email}</div>
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-500">No instructors found</li>
            )}
          </ul>
        </motion.div>
      )}

      {selectedInstructor && (
        <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">{selectedInstructor.name}</p>
              <p className="text-sm text-gray-500">{selectedInstructor.email}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectInstructor(null)}
              className="text-red-500 hover:text-red-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const AnnouncementsAdmin = () => {
  const { user } = useContext(AuthContext);
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    google_meet_link: "",
    date: "",
    status: "pending",
    user_id: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    totalAnnouncements: 0,
    newToday: 0,
    thisWeek: 0,
  });
  const [instructors, setInstructors] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [announcementsPerPage] = useState(10);

  const calculateStats = (data) => {
    const today = new Date().toISOString().split("T")[0];
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekAgoISO = oneWeekAgo.toISOString().split("T")[0];

    const newToday = data.filter(ann => {
      const createdAt = new Date(ann.created_at).toISOString().split("T")[0];
      return createdAt === today;
    }).length;

    const thisWeek = data.filter(ann => {
      const createdAt = new Date(ann.created_at).toISOString().split("T")[0];
      return createdAt >= weekAgoISO && createdAt <= today;
    }).length;

    setStats({
      totalAnnouncements: data.length,
      newToday,
      thisWeek,
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const announcementsRes = await announcementAPI.getAll();
        const announcementsData = announcementsRes.data?.data || [];
        setAnnouncements(announcementsData);
        calculateStats(announcementsData);
      } catch (error) {
        console.error("❌ Failed to fetch data:", error);
        setError("Failed to fetch data. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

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

  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.status.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || announcement.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sortedAnnouncements = [...filteredAnnouncements].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  // Pagination logic
  const indexOfLastAnnouncement = currentPage * announcementsPerPage;
  const indexOfFirstAnnouncement = indexOfLastAnnouncement - announcementsPerPage;
  const currentAnnouncements = sortedAnnouncements.slice(
    indexOfFirstAnnouncement,
    indexOfLastAnnouncement
  );
  const totalPages = Math.ceil(sortedAnnouncements.length / announcementsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      google_meet_link: "",
      date: "",
      status: "pending",
      user_id: "",
    });
    setEditingAnnouncement(null);
    setError("");
  };

  const handleOpenModal = (announcement = null) => {
    if (announcement) {
      setEditingAnnouncement(announcement);
      setFormData({
        title: announcement.title || "",
        description: announcement.description || "",
        google_meet_link: announcement.google_meet_link || "",
        date: announcement.date ? new Date(announcement.date).toISOString().slice(0, 16) : "",
        status: announcement.status || "pending",
        user_id: announcement.user_id || "",
      });
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const payload = {
      ...formData,
      user_id: user?.role_id === 1 ? formData.user_id : user?.id
    };

    try {
      let response;
      if (editingAnnouncement) {
        response = await announcementAPI.update(editingAnnouncement.id, payload);
        const updatedAnnouncement = response.data.data;

        if (
          updatedAnnouncement.status === "published" &&
          new Date(updatedAnnouncement.date) < new Date()
        ) {
          updatedAnnouncement.status = "cancelled";
        }

        setAnnouncements(prev => {
          const updated = prev.map(ann => (ann.id === updatedAnnouncement.id ? updatedAnnouncement : ann));
          calculateStats(updated); 
          return updated;
        });
      } else {
        response = await announcementAPI.create(payload);
        const newAnnouncement = response.data.data;
        setAnnouncements(prev => {
          const updated = [newAnnouncement, ...prev];
          calculateStats(updated);
          return updated;
        });
      }
      handleCloseModal();
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;
    
    try {
      await announcementAPI.delete(id);
      setAnnouncements(prev => {
        const updated = prev.filter(ann => ann.id !== id);
        calculateStats(updated); 
        return updated;
      });
      // Reset to first page if we deleted the last item on the current page
      if (currentAnnouncements.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      console.error("❌ Delete failed:", err);
      alert(err.response?.data?.message || "Failed to delete announcement");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour12: false,
      timeZone: "UTC",
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "UTC",
    });
  };

  const isNew = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    return diffInHours <= 24;
  };

  const statusBadge = (status) => {
    const statusClasses = {
      published: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      cancelled: "bg-red-100 text-red-800 border-red-200",
    };
    
    return (
      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${
        statusClasses[status] || 'bg-gray-100 text-gray-600 border-gray-200'
      }`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const statCards = [
    {
      title: "Total Announcements",
      value: stats.totalAnnouncements,
      icon: Megaphone,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      title: "New Today",
      value: stats.newToday,
      icon: Calendar,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
    {
      title: "This Week",
      value: stats.thisWeek,
      icon: Clock,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 mt-15">
      <NavbarAdmin />
      
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Announcements Management</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Create and manage announcements for your Lebanese Sign Language learning platform.
              </p>
            </motion.div>
          </div>

          {/* Statistics Cards */}
          <div className="mb-8 flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl px-4">
              {statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-lg`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                      </div>
                      <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Controls Section */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search announcements..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1); // Reset to first page when searching
                    }}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
                  />
                </div>
              </div>
              {/* Status Filter */}
              <div className="w-full sm:w-auto">
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1); // Reset to first page when filtering
                  }}
                  className="pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80 w-full"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="pending">Pending</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOpenModal()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
                >
                  <Plus className="h-5 w-5" />
                  <span>Add Announcement</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Announcements Table */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            {isLoading && announcements.length === 0 ? (
              <div className="flex justify-center items-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <div className="max-h-[600px] overflow-y-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200 sticky top-0 z-10">
                        <tr>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            ID
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Title
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Description
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Date & Time
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Status
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Instructor
                          </th>
                          <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {currentAnnouncements.map((announcement, index) => (
                          <motion.tr
                            key={announcement.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="hover:bg-white/50 transition-all duration-200"
                          >
                            <td className="py-4 px-6">
                              <span className="text-sm font-medium text-gray-600">#{announcement.id}</span>
                            </td>

                            <td className="py-4 px-6">
                              <span className="font-medium text-gray-800">{announcement.title}</span>
                              {announcement.google_meet_link && (
                                <a 
                                  href={announcement.google_meet_link} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center text-sm text-blue-600 mt-1"
                                >
                                  <Link className="h-3 w-3 mr-1" /> Meeting Link
                                </a>
                              )}
                            </td>

                            <td className="py-4 px-6">
                              <div className="max-w-md">
                                <p className="text-sm text-gray-800 line-clamp-2">
                                  {announcement.description.length > 100
                                    ? `${announcement.description.substring(0, 100)}...`
                                    : announcement.description}
                                </p>
                              </div>
                            </td>

                            <td className="py-4 px-6">
                              <div className="space-y-1">
                                <p className="text-sm font-medium text-gray-800 flex items-center">
                                  <Calendar className="h-3 w-3 mr-2 text-gray-400" />
                                  {formatDate(announcement.date)}
                                </p>
                                <p className="text-sm text-gray-500 flex items-center">
                                  <Clock className="h-3 w-3 mr-2 text-gray-400" />
                                  {formatTime(announcement.date)}
                                </p>
                              </div>
                            </td>

                            <td className="py-4 px-6">
                              {statusBadge(announcement.status)}
                              {isNew(announcement.date) && (
                                <span className="inline-flex px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs font-medium border border-blue-200 ml-2 animate-pulse">
                                  NEW
                                </span>
                              )}
                            </td>
                            <td className="py-4 px-6">
                              {user?.role_id === 1 ? (
                                <div className="text-sm text-gray-700">
                                  <p className="font-medium">{announcement.user?.name || "N/A"}</p>
                                  <p className="text-xs text-gray-500">{announcement.user?.email || "-"}</p>
                                </div>
                              ) : (
                                <span className="text-gray-400 text-xs">—</span>
                              )}
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex justify-center space-x-2">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleOpenModal(announcement)}
                                  className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                  title="Edit Announcement"
                                >
                                  <Edit className="h-4 w-4" />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleDelete(announcement.id)}
                                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                  title="Delete Announcement"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </motion.button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination Controls */}
{totalPages > 1 && (
  <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
    <div className="text-sm text-gray-600">
      Showing <span className="font-medium">{indexOfFirstAnnouncement + 1}-{Math.min(indexOfLastAnnouncement, sortedAnnouncements.length)}</span> of{' '}
      <span className="font-medium">{sortedAnnouncements.length}</span> announcements
    </div>
    
    <div className="flex items-center gap-1">
      {/* Previous Button */}
      <button
        onClick={() => paginate(currentPage - 1)}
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

      {/* Page Numbers */}
     {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => paginate(page)}
            className={`w-9 h-9 rounded-xl font-semibold text-sm transition-all ${
              currentPage === page
                ? 'text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-md'
                : 'bg-white border border-gray-300 text-gray-700 hover:border-purple-300'
            }`}
          >
            {page}
          </button>
        ))}


      {/* Next Button */}
      <button
        onClick={() => paginate(currentPage + 1)}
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

                {/* Empty State */}
                {sortedAnnouncements.length === 0 && (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Megaphone className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">No announcements found</h3>
                    <p className="text-gray-500 mb-6">
                      {searchTerm ? "Try adjusting your search terms" : "Get started by creating your first announcement"}
                    </p>
                    {!searchTerm && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleOpenModal()}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                      >
                        <Plus className="h-5 w-5" />
                        <span>Create First Announcement</span>
                      </motion.button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                {/* Modal Header */}
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800">
                      {editingAnnouncement ? "Edit Announcement" : "Create New Announcement"}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {editingAnnouncement
                        ? "Update announcement details"
                        : "Share important information with your community"}
                    </p>
                  </div>
                  <button onClick={handleCloseModal} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="h-6 w-6 text-gray-500" />
                  </button>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center"
                  >
                    <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                    <p className="text-red-700">{error}</p>
                  </motion.div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                    <div className="relative">
                      <Type className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
                        placeholder="Enter announcement title"
                        required
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors resize-none"
                        placeholder="Enter announcement description..."
                        rows="6"
                        required
                      />
                    </div>
                  </div>

                  {/* Google Meet Link */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Google Meet Link</label>
                    <div className="relative">
                      <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="url"
                        value={formData.google_meet_link}
                        onChange={(e) => setFormData({ ...formData, google_meet_link: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
                        placeholder="https://meet.google.com/..."
                      />
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="datetime-local"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Status */}
                  {editingAnnouncement ? (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
                        required
                      > 
                        <option value="published">Published</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <input
                        type="text"
                        value="Pending"
                        disabled
                        className="w-full pl-4 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                  )}

                  {/* Instructor Search Dropdown */}
                  {instructors.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Instructor</label>
                      <InstructorSearchDropdown
                        instructors={instructors}
                        selectedInstructor={
                          instructors.find(i => i.id === parseInt(formData.user_id)) || null
                        }
                        onSelectInstructor={(instructor) =>
                          setFormData({ ...formData, user_id: instructor?.id || "" })
                        }
                      />
                    </div>
                  )}

                  {/* Form Actions */}
                  <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Save className="h-5 w-5" />
                          <span>{editingAnnouncement ? "Update Announcement" : "Create Announcement"}</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnnouncementsAdmin;