import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { certificateAPI } from "../../api";

const Certificate = () => {
  const { userId } = useParams();
  const { user } = useContext(AuthContext);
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

      if (!userId) throw new Error("User ID not found in URL");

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

  const handleDownload = async (courseId) => {
    try {
      const response = await certificateAPI.download(courseId);
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `LSL_Certificate_${courseId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download certificate.");
    }
  };

  const handleShare = async (certificateId) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "LSL Certificate",
          text: "I've completed a level of Lebanese Sign Language! 🎉",
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Certificate link copied to clipboard!");
      }
    } catch (err) {
      console.error("Sharing error:", err);
      alert("Could not share certificate. Try copying the URL manually.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-purple-700">Loading certificates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-md text-center bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-bold text-red-600 mb-2">Certificates Not Available</h2>
          <p className="text-sm text-gray-700 mb-4">{error}</p>
          <div className="space-x-4">
            <button
              onClick={fetchCertificates}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Try Again
            </button>
            <Link
              to="/student/levels"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded hover:opacity-90"
            >
              Back to Levels
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8 px-4 sm:px-8 mt-15">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-900 text-white uppercase text-xs">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Level</th>
              <th className="px-6 py-3 text-left">Certificate</th>
              <th className="px-6 py-3 text-left">Created At</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-gray-700">
            {allCertificates.map((cert) => (
              <tr key={cert.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-3 font-medium">#{cert.id}</td>
                <td className="px-6 py-3">
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-semibold capitalize">
                    {cert.level_name || "N/A"}
                  </span>
                </td>

                <td className="px-6 py-3">
                  <button
                    onClick={() => setModalCertificateUrl(cert.certificate_url)}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View
                  </button>
                </td>
                <td className="px-6 py-3">{cert.issued_at}</td>
                <td className="px-6 py-3 space-x-2">
                  <button
                    onClick={() => handleDownload(cert.level_id)}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-4 py-2 rounded font-semibold"
                  >
                    Download
                  </button>
                  <button
                    onClick={() => handleShare(cert.id)}
                    className="bg-green-500 hover:bg-green-600 text-white text-xs px-4 py-2 rounded font-semibold"
                  >
                    Share
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for preview */}
      {modalCertificateUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white w-11/12 md:w-3/4 h-[90vh] rounded-lg overflow-hidden shadow-xl relative">
            <button
              onClick={() => setModalCertificateUrl(null)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 text-xl"
            >
              &times;
            </button>
            <iframe
              src={modalCertificateUrl}
              title="Certificate Preview"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificate;
