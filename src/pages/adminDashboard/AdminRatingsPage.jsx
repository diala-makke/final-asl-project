import { useEffect, useState, useContext } from "react";
import { ratingAPI } from "../../api";
import { userAPI, videoAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";
import RatingsManagementTable from "../../components/common/RatingsManagementTable ";

const AdminRatingsPage = () => {
  const [ratings, setRatings] = useState([]);
  const [videos, setVideos] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useContext(AuthContext);

useEffect(() => {
  if (user === null) return; 
  if (user && user.role_id !== 1) {
    setError("Access denied. Admins only.");
    setLoading(false);
    return;
  }

  const fetchData = async () => {
    try {
      const [ratingsRes, videosRes, usersRes] = await Promise.all([
        ratingAPI.getAllRatings(),
        videoAPI.getAll(),
        userAPI.getAllUsers(),
      ]);

      setRatings(ratingsRes.data);
      setVideos(videosRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      if (error.response?.status === 403) {
        setError("You are not authorized to view this page.");
      } else {
        setError("Failed to load ratings.");
      }
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [user]);

  const handleDeleteRating = async (ratingId) => {
    try {
      await ratingAPI.deleteRating(ratingId);
      setRatings((prev) => prev.filter((r) => r.id !== ratingId));
    } catch (err) {
      console.error("Error deleting rating:", err);
    }
  };

  if (loading) return <div>Loading...</div>;

  if (error) return <div className="text-red-600 font-semibold p-4 mt-15">{error}</div>;

  return (
    <RatingsManagementTable
      ratings={ratings}
      videos={videos}
      users={users}
      onDeleteRating={handleDeleteRating}
    />
  );
};

export default AdminRatingsPage;
