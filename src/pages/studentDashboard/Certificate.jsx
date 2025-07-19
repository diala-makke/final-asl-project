import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion} from "framer-motion";
import { Download, Share2, Award, Calendar, User, CheckCircle, ArrowLeft } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../api";
import { certificateAPI } from "../../api"; // Import the certificateAPI

const Certificate = () => {
  const { levelId } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [allCertificates, setAllCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCertificates();
  }, [user]);

  const fetchCertificates = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!user?.id) {
        throw new Error("User not found");
      }

      // Fetch all certificate data using the API instance
      const response = await certificateAPI.getAllForUser();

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

  const handleDownload = async (certificateId) => {
    try {
      // Request certificate download
      const response = await api.get(`/api/certificates/download/${certificateId}`, {
        responseType: "blob",
      });

      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `LSL_Certificate_${certificateId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading certificate:", error);
      alert("Failed to download certificate. Please try again.");
    }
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
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        alert("Certificate link copied to clipboard!");
      }
    } catch (error) {
      console.error("Error sharing certificate:", error);
      // Fallback: copy to clipboard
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
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading certificates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-4">
            <h2 className="text-xl font-bold mb-2">Certificates Not Available</h2>
            <p className="text-sm">{error}</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={fetchCertificates}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </motion.div>

        {/* Certificate Table */}
        <table className="min-w-full bg-white rounded-lg shadow overflow-hidden">
          <thead>
            <tr>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">ID</th>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">User ID</th>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">Level ID</th>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">Certificate Path</th>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">Created At</th>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">Updated At</th>
              <th className="py-2 px-4 bg-gray-800 text-white font-semibold text-sm uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allCertificates.map((certificate) => (
              <tr key={certificate.id}>
                <td className="py-2 px-4 text-sm">{certificate.id}</td>
                <td className="py-2 px-4 text-sm">{certificate.user_id}</td>
                <td className="py-2 px-4 text-sm">{certificate.level_id}</td>
                <td className="py-2 px-4 text-sm">{certificate.certificate_path}</td>
                <td className="py-2 px-4 text-sm">{new Date(certificate.created_at).toLocaleDateString()}</td>
                <td className="py-2 px-4 text-sm">{new Date(certificate.updated_at).toLocaleDateString()}</td>
                <td className="py-2 px-4 text-sm flex space-x-4">
                  <button onClick={() => handleDownload(certificate.id)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Download
                  </button>
                  <button onClick={() => handleShare(certificate.id)} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                    Share
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Certificate;