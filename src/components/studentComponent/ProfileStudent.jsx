import { useContext } from "react";
import { motion } from "framer-motion";
import NavbarStudent from "./NavbarStudent";
import ProfileComponent from "../common/ProfileComponent";
import { AuthContext } from "../../context/AuthContext";

const ProfileStudent = () => {
  const { user, loading  } = useContext(AuthContext);

  


  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <NavbarStudent />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-4"
      >
        {user && (
          <ProfileComponent 
            key={user.id}  // This ensures complete re-mount if user changes
            userType="student" 
            userData={user}
          />
        )}
      </motion.div>
    </div>
  );
};

export default ProfileStudent;