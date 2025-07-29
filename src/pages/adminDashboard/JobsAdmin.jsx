import { useState, useEffect, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  Clock,
  Users,
  Link,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import NavbarAdmin from "./NavbarAdmin";
import { AuthContext } from "../../context/AuthContext";
import { jobAPI } from "../../api";

const JobsAdmin = () => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [jobsPerPage] = useState(10);
  const [modalCvUrl, setModalCvUrl] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const jobsRes = await jobAPI.getAllApplications();
        const jobsData = jobsRes.data?.data || jobsRes.data || [];
        console.log("LogsJobs", jobsData);
        
        setJobs(jobsData);
      } catch (error) {
        console.error("❌ Failed to fetch data:", error);
        setError("Failed to fetch data. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);


  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.status.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => 
    new Date(b.created_at) - new Date(a.created_at)
  );

  // Pagination logic
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = sortedJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleStatusChange = async (id, newStatus) => {
    if (!window.confirm(`Are you sure you want to ${newStatus} this application?`)) return;
    
    try {
      await jobAPI.updateApplicationStatus(id, newStatus);
      setJobs(prev => prev.map(job => 
        job.id === id ? { ...job, status: newStatus } : job
      ));
    } catch (err) {
      console.error("❌ Status update failed:", err);
      setError(err.response?.data?.message || "Failed to update status");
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

  const statusBadge = (status) => {
    const statusClasses = {
      accepted: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      rejected: "bg-red-100 text-red-800 border-red-200",
    };
    
    return (
      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${
        statusClasses[status] || 'bg-gray-100 text-gray-600 border-gray-200'
      }`}>
        {status.toUpperCase()}
      </span>
    );
  };

 const handleDownloadCV = (cvPath) => {
  if (!cvPath) {
    alert("CV path is missing or invalid.");
    return;
  }

  // Construct the full URL to the CV file
  const baseUrl = 'http://127.0.0.1:8000'; // Or your actual backend URL
const fullUrl = `${baseUrl}/storage/${cvPath}`;
  
  const filename = cvPath.split('/').pop();
  const link = document.createElement("a");
  link.href = fullUrl;
  link.setAttribute("download", filename || `CV_${new Date().getTime()}.pdf`);
  link.setAttribute("target", "_blank");
  document.body.appendChild(link);
  link.click();
  link.remove();
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 mt-15">
      <NavbarAdmin />
      
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Job Applications</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Manage job applications for instructors and staff positions.
              </p>
            </motion.div>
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
                    placeholder="Search applications..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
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
                    setCurrentPage(1);
                  }}
                  className="pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80 w-full"
                >
                  <option value="all">All Status</option>
                  <option value="accepted">Accepted</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>

          {/* Jobs Table */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            {isLoading && jobs.length === 0 ? (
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
                            Applicant
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Contact
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Bio
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            CV
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Applied On
                          </th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Status
                          </th>
                          <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {currentJobs.map((job, index) => (
                          <motion.tr
                            key={job.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="hover:bg-white/50 transition-all duration-200"
                          >
                            <td className="py-4 px-6">
                              <span className="text-sm font-medium text-gray-600">#{job.id}</span>
                            </td>

                            <td className="py-4 px-6">
                              <div>
                                <p className="font-medium text-gray-800">{job.full_name}</p>
                                <p className="text-sm text-gray-500">{job.email}</p>
                              </div>
                            </td>

                            <td className="py-4 px-6">
                              <p className="text-sm text-gray-800">{job.phone}</p>
                            </td>

                            <td className="py-4 px-6">
                              <div className="max-w-xs">
                                <p className="text-sm text-gray-800 line-clamp-2">
                                  {job.bio.length > 100
                                    ? `${job.bio.substring(0, 100)}...`
                                    : job.bio}
                                </p>
                              </div>
                            </td>

                            <td className="py-4 px-6">
                              {job.cv_path ? (
                                <div className="flex items-center gap-2">
                                  <button 
                                    onClick={() => handleDownloadCV(job.cv_path)}
                                    className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                                  >
                                    <Link className="h-3 w-3 mr-1" /> View CV
                                  </button>
                                  {/* <button
                                    onClick={() => handleDownloadCV(job.cv_path)}
                                    className="text-gray-500 hover:text-gray-700"
                                    title="Download CV"
                                  >
                                    <Download className="h-3 w-3" />
                                  </button> */}
                                </div>
                              ) : (
                                <span className="text-gray-400 text-sm">No CV</span>
                              )}
                            </td>

                            <td className="py-4 px-6">
                              <p className="text-sm text-gray-800">
                                {formatDate(job.created_at)}
                              </p>
                            </td>

                            <td className="py-4 px-6">
                              {statusBadge(job.status)}
                            </td>

                            <td className="py-4 px-6">
                              <div className="flex justify-center space-x-2">
                                {/* Approve Button */}
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleStatusChange(job.id, "accepted")}
                                  className={`p-2 rounded-lg ${
                                    job.status === "accepted" 
                                    ? "bg-green-100 text-green-600" 
                                    : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                  title="Approve Application"
                                  disabled={job.status === "accepted"}
                                >
                                  <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className="h-4 w-4" 
                                    viewBox="0 0 20 20" 
                                    fill="currentColor"
                                  >
                                    <path 
                                      fillRule="evenodd" 
                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                                      clipRule="evenodd" 
                                    />
                                  </svg>
                                </motion.button>

                                {/* Reject Button */}
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleStatusChange(job.id, "rejected")}
                                  className={`p-2 rounded-lg ${
                                    job.status === "rejected" 
                                    ? "bg-red-100 text-red-600" 
                                    : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                  title="Reject Application"
                                  disabled={job.status === "rejected"}
                                >
                                  <X className="h-4 w-4" />
                                </motion.button>

                                {/* Pending Button */}
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleStatusChange(job.id, "pending")}
                                  className={`p-2 rounded-lg ${
                                    job.status === "pending" 
                                    ? "bg-yellow-100 text-yellow-600" 
                                    : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                  title="Set as Pending"
                                  disabled={job.status === "pending"}
                                >
                                  <Clock className="h-4 w-4" />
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
                    Showing <span className="font-medium">{indexOfFirstJob + 1}-{Math.min(indexOfLastJob, sortedJobs.length)}</span> of{' '}
                    <span className="font-medium">{sortedJobs.length}</span> applications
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
                {sortedJobs.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">No job applications found</h3>
                  <p className="text-gray-500 mb-6">
                    {searchTerm ? "Try adjusting your search terms" : "No applications have been submitted yet"}
                  </p>
                </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* CV Modal */}
      {/* <AnimatePresence>
        {modalCvUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setModalCvUrl(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[80vh] overflow-hidden relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalCvUrl(null)}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
              <iframe
                src={modalCvUrl}
                title="Applicant CV"
                className="w-full h-full"
                frameBorder="0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence> */}
    </div>
  );
};

export default JobsAdmin;

