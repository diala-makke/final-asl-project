import { useEffect, useState, useContext } from "react";
import { ratingAPI } from "../../api";
import { userAPI, videoAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";
import RatingsManagementTable from "../../components/common/RatingsManagementTable ";

const InstructorRatingsPage = () => {
  const [ratings, setRatings] = useState([]);
  const [videos, setVideos] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user === null) {
      setLoading(false);
      return;
    }
    
    // Check if user is instructor (role_id === 2) or admin (role_id === 1)
    if (user.role_id !== 2 && user.role_id !== 1) {
      setError("Access denied. Instructors and admins only.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        // For instructors, get only their ratings
        // For admins, get all instructor ratings
        const ratingsPromise = user.role_id === 1 
          ? ratingAPI.getAllRatings() 
          : ratingAPI.getInstructorRatings();

        const [ratingsRes, videosRes, usersRes] = await Promise.all([
          ratingsPromise,
          videoAPI.getAll(),
          userAPI.getAllUsers(),
        ]);

        // Verify we got proper responses
        if (ratingsRes?.data && videosRes?.data && usersRes?.data) {
          setRatings(ratingsRes.data);
          setVideos(videosRes.data);
          setUsers(usersRes.data);
        } else {
          throw new Error("Invalid data received from server");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        if (error.response?.status === 403) {
          setError("You are not authorized to view this page.");
        } else {
          setError("Failed to load ratings. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]); // Re-run when user changes

  const handleDeleteRating = async (ratingId) => {
    try {
      await ratingAPI.deleteRating(ratingId);
      setRatings(prev => prev.filter(r => r.id !== ratingId));
    } catch (err) {
      console.error("Error deleting rating:", err);
      // You might want to show an error message to the user here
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
      currentUserId={user?.id} // Pass the current user ID to the table
    />
  );
};

export default InstructorRatingsPage;