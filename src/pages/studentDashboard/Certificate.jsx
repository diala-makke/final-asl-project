import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Download, Share2, Award, Calendar, User, CheckCircle, ArrowLeft } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import { certificateAPI } from "../../api";

const Certificate = () => {
  const { userId } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [allCertificates, setAllCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalCertificateUrl, setModalCertificateUrl] = useState(null);

  useEffect(() => {
    fetchCertificates();
  }, [user]);

  const fetchCertificates = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!userId) {
        throw new Error("User ID not found in URL");
      }

      const response = await certificateAPI.getAllForUser(user.id);

      if (response.data) {
        setAllCertificates(response.data);
      } else {
        throw new Error("No certificate data received");
      }
    } catch (error) {
      console.error("Error fetching certificates:", error);
      setError(error.response?.data?.message || error.message || "Failed to fetch certificates");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (filename, certificateId) => {
    if (!filename) {
      alert("Certificate path is missing or invalid.");
      return;
    }

    const url = `http://127.0.0.1:8000/storage/certificates/${filename}`;
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `LSL_Certificate_${certificateId}.pdf`);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleShare = async (certificateId) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `LSL Certificate`,
          text: `I've completed a level of Lebanese Sign Language! 🎉`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Certificate link copied to clipboard!");
      }
    } catch (error) {
      console.error("Error sharing certificate:", error);
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert("Certificate link copied to clipboard!");
      } catch (clipboardError) {
        console.error("Clipboard error:", clipboardError);
        alert("Unable to share certificate. Please copy the URL manually.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading certificates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-4">
            <h2 className="text-xl font-bold mb-2">Certificates Not Available</h2>
            <p className="text-sm">{error}</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={fetchCertificates}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 w-full"
            >
              Try Again
            </button>
            <Link
              to="/student/levels"
              className="block w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-center"
            >
              Back to Levels
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl mb-4">
            <Award className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Certificates</h1>
          <p className="text-xl text-gray-600">
            Celebrate your achievements in Lebanese Sign Language
          </p>
        </motion.div>

        {/* Certificates Table */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 overflow-hidden">
          {allCertificates.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No Certificates Yet</h3>
              <p className="text-gray-500 mb-6">
                Complete levels to earn certificates in Lebanese Sign Language
              </p>
              <Link
                to="/student/levels"
                className="inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <span>Browse Levels</span>
                <ArrowLeft className="h-5 w-5 ml-2 transform rotate-180" />
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Certificate
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Level
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Issued On
                    </th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allCertificates.map((certificate, index) => (
                    <motion.tr
                      key={certificate.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-white/50 transition-all duration-200"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Award className="h-5 w-5 text-purple-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              LSL Certificate #{certificate.id}
                            </div>
                            <div className="text-sm text-gray-500">
                              Level {certificate.level_id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm font-medium text-gray-800">
                          Level {certificate.level_id}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">
                            {new Date(certificate.issued_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex justify-center space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              const filename = certificate.certificate_url?.replace("/storage/certificates/", "");
                              if (!filename) {
                                alert("Certificate file not available.");
                                return;
                              }
                              handleDownload(filename, certificate.level_id);
                            }}
                            className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
                            title="Download Certificate"
                          >
                            <Download className="h-5 w-5" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleShare(certificate.id)}
                            className="p-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors"
                            title="Share Certificate"
                          >
                            <Share2 className="h-5 w-5" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              const filename = certificate.certificate_url?.replace("/storage/certificates/", "");
                              if (!filename) {
                                alert("Certificate path is missing or invalid.");
                                return;
                              }
                              const url = `http://127.0.0.1:8000/storage/certificates/${filename}`;
                              setModalCertificateUrl(url);
                            }}
                            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                            title="View Certificate"
                          >
                            <span className="text-sm font-medium">View</span>
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Certificate Modal */}
        {modalCertificateUrl && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[80vh] overflow-hidden relative">
              <button
                onClick={() => setModalCertificateUrl(null)}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <iframe
                src={modalCertificateUrl}
                title="Certificate PDF"
                className="w-full h-full"
                frameBorder="0"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Certificate;