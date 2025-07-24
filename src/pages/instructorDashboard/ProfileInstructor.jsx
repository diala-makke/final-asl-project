import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProfileComponent from "../../components/common/ProfileComponent";
import { AuthContext } from "../../context/AuthContext";
import { courseAPI, lessonAPI } from "../../api";

const ProfileInstructor = () => {
  const { user, loading } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalLessons: 0, coursesCreated: 0 });
  const [statsLoading, setStatsLoading] = useState(true);

useEffect(() => {
  const fetchStats = async () => {
    if (!user?.id) return;

    try {
      const [coursesRes, lessonsByUserRes] = await Promise.all([
        courseAPI.getAll(),
        lessonAPI.getByUser(user.id),
      ]);

      const allCourses = coursesRes.data || [];

      const instructorCourses = allCourses.filter(
        (course) => course.user_id === user.id
      );
      const courseIds = instructorCourses.map((c) => c.id);

      const courseLessonData = await Promise.all(
        courseIds.map((courseId) =>
          lessonAPI.getByCourse(courseId).then((res) => res.data || [])
        )
      );

const lessonsFromCourses = courseLessonData.flat().filter(
  (lesson) => lesson.user_id === user.id
);
        const lessonsFromUser = lessonsByUserRes.data || [];

      // Combine and deduplicate by lesson ID
      const lessonIdSet = new Set([
        ...lessonsFromCourses.map((l) => l.id),
        ...lessonsFromUser.map((l) => l.id),
      ]);

      setStats({
        coursesCreated: instructorCourses.length,
        totalLessons: lessonIdSet.size,
      });

console.log("✅ Stats:", {
  coursesCreated: instructorCourses.length,
  totalLessons: lessonIdSet.size,
});

    } catch (error) {
      console.error("❌ Error fetching instructor stats:", error);
    } finally {
      setStatsLoading(false);
    }
  };

  if (user) fetchStats();
}, [user]);


  if (loading || statsLoading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  const mergedUserData = {
    ...user,
    ...stats, // includes totalLessons and coursesCreated
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-4"
      >
        <ProfileComponent
          key={user.id}
          userType="instructor"
          userData={mergedUserData}
        />
      </motion.div>
    </div>
  );
};

export default ProfileInstructor;
