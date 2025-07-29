import { useState, useEffect , useContext} from "react";
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  User,
  Lock,
  Globe,
  CreditCard,
  Download,
  RotateCcw,
  HelpCircle,
  Eye,
  EyeOff,
  ChevronRight,
  BookOpen,
  Users,
} from "lucide-react";
import StreakTracker from "./StreakTracker";
import { updateProfile, changePassword } from "../../api";
import { AuthContext } from "../../context/AuthContext";
import { userAPI } from "../../api";



 const ProfileMenuItem = ({ icon: Icon, title, badge, onClick }) => (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/50 shadow-lg hover:shadow-xl transition-all"
    >
      <div className="flex items-center">
        <Icon className="h-5 w-5 text-purple-600 mr-3" />
        <span className="text-gray-800 font-medium">{title}</span>
      </div>
      <div className="flex items-center">
        {badge && (
          <span className="bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs px-3 py-1 rounded-full font-bold mr-2">
            {badge}
          </span>
        )}
        <ChevronRight className="h-5 w-5 text-purple-400" />
      </div>
    </motion.button>
  );

  const MainProfileView = ({
  userType,
  userData,
  userImage,
  setCurrentView,
  weekDays,
  handleLogout,
  handleDeleteAccount,
   handleImageUpload,    
  handleImageDelete  
}) => (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
       <div className="mb-4 text-center">
  {(userImage || userData?.image || userData?.profile_image) ? (
    <div className="relative w-24 h-24 mx-auto">
      <img
        src={
        userImage ||
        (userData?.image?.startsWith("http")
        ? userData.image
        : `${import.meta.env.VITE_BACKEND_URL}/storage/${userData.image || userData.profile_image}`)

        }
        alt="Profile"
        onError={(e) => {
          e.target.onerror = null;
          e.target.style.display = "none";
        }}
        className="w-24 h-24 object-cover rounded-full border-4 border-purple-300"
      />
      <button
      onClick={handleImageDelete}
      className="text-xs text-red-500 hover:underline mt-2 block mx-auto whitespace-nowrap mb-2"
    >
      Delete Image
    </button>

    </div>
  ) : (
    <div>
      <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-2">
        <span className="text-2xl font-bold text-white">
          {userData?.name ? userData.name.split(" ").map(n => n[0]).join("") : ""}
        </span>
      </div>
      <div className="flex flex-col items-center mt-2">
        <label
          htmlFor="upload-image"
          className="cursor-pointer text-sm text-purple-600 hover:underline"
        >
          Upload Profile Image
        </label>
        <input
          id="upload-image"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
    </div>
  )}
</div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">{userData?.name || "User"}</h1>
        <p className="text-gray-600">{userData?.email}</p>
        {userData?.address && <p className="text-gray-600">Address: {userData.address}</p>}
        {userData?.dob && <p className="text-gray-600">Birthday: {userData.dob}</p>}
        {userData?.phone_nb && <p className="text-gray-600">Phone: {userData.phone_nb}</p>}
        {userType === "student" && userData?.level_id?.name && (
          <p className="text-sm text-purple-600 font-medium mt-1">
            Level: {userData.level_id.name}
          </p>
        )}
        {userType === "student" && userData?.role_id && (
          <p className="text-sm text-purple-600 font-medium mt-1">Role: {userData.role_id}</p>
        )}
        {userType === "instructor" && (
          <p className="text-sm text-purple-600 font-medium mt-1">LSL Instructor</p>
        )}
      </div>

      {userType === "student" && (
        <div className="mb-8">
          <StreakTracker
            currentStreak={userData?.streak || 0}
            weekDays={weekDays}
            onContinueLearning={() => console.log("Continue learning")}
          />
        </div>
      )}

      {userType === "instructor" && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="grid grid-cols-2 gap-4 mb-8"
        >
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-6 text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-800">{userData?.totalLessons || 0}</p>
            <p className="text-sm text-gray-600">Total Lessons</p>
          </div>
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-6 text-center">
            <BookOpen className="h-8 w-8 text-pink-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">{userData?.coursesCreated || 0}</p>
            <p className="text-sm text-gray-600">Courses Created</p>
          </div>
        </motion.div>
      )}

      {/* <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-bold text-lg mb-8 shadow-lg hover:shadow-xl transition-all"
      >
        Upgrade to Premium
      </motion.button> */}

      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Account</h3>
        <div className="space-y-3">
          <ProfileMenuItem 
            icon={User} 
            title="Edit personal data" 
            onClick={() => setCurrentView("editPersonal")} 
          />
          <ProfileMenuItem 
            icon={Lock} 
            title="Change password" 
            onClick={() => setCurrentView("changePassword")} 
          />
          {/* <ProfileMenuItem 
            icon={Globe} 
            title="Switch language" 
            onClick={() => console.log("Switch language")} 
          /> */}
        </div>
      </div>

      {/* <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Subscription</h3>
        <div className="space-y-3">
          <ProfileMenuItem 
            icon={CreditCard} 
            title="Payment plans" 
            badge="UPGRADE" 
            onClick={() => console.log("Payment plans")} 
          />
        </div>
      </div> */}

      {/* <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          {userType === "student" ? "Learning progress" : "Teaching progress"}
        </h3>
        <div className="space-y-3">
          <ProfileMenuItem 
            icon={Download} 
            title="Download certificate" 
            onClick={() => console.log("Download certificate")} 
          />
          <ProfileMenuItem 
            icon={RotateCcw} 
            title="Reset all progress" 
            onClick={() => console.log("Reset progress")} 
          />
        </div>
      </div> */}

      {/* <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Support</h3>
        <div className="space-y-3">
          <ProfileMenuItem 
            icon={HelpCircle} 
            title="Help" 
            onClick={() => console.log("Help")} 
          />
        </div>
      </div> */}

      <div className="space-y-4">
        <button
          onClick={handleLogout}
          className="w-full border-2 border-purple-500 text-purple-500 py-3 rounded-2xl font-medium hover:bg-purple-50 transition-colors"
        >
          Log out
        </button>
        <button
          onClick={handleDeleteAccount}
          className="w-full text-gray-500 py-2 font-medium hover:text-red-500 transition-colors"
        >
          Delete account
        </button>
      </div>
    </div>
  );

const EditPersonalView = ({
  formData,
  handleInputChange,
  togglePasswordVisibility,
  showPassword,
  handleSavePersonalData,
  loading,
  error,
  success,
  setCurrentView,
}) => (
  <div className="max-w-2xl mx-auto">
    <div className="mb-8">
      <button 
        onClick={() => setCurrentView("main")} 
        className="text-purple-600 hover:text-purple-800 mb-4 font-medium"
      >
        ← Back
      </button>
      <h1 className="text-3xl font-bold text-gray-800 text-center">Edit personal data</h1>
    </div>

    <div className="space-y-6">
      <div>
        <label className="block text-gray-700 font-medium mb-2">Full name</label>
        <input
          type="text"
          name="name"
          value={formData.name || ''}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>
      
      <div>
        <label className="block text-gray-700 font-medium mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email || ''}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={formData.dob || ''}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
        <input
          type="text"
          name="phone_nb"
          value={formData.phone_nb || ''}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">Address</label>
        <input
          type="text"
          name="address"
          value={formData.address || ''}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">Current password</label>
        <p className="text-sm text-gray-500 mb-2">Type in your password to update your email</p>
        <div className="relative">
          <input
            type={showPassword.current ? "text" : "password"}
            name="currentPassword"
            value={formData.currentPassword || ''}
            onChange={handleInputChange}
            className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => togglePasswordVisibility("current")}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600"
          >
            {showPassword.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {error && (
        <div className="text-red-500 text-sm p-3 bg-red-50 rounded-lg">
          {error}
        </div>
      )}
      {success && (
        <div className="text-green-500 text-sm p-3 bg-green-50 rounded-lg">
          {success}
        </div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSavePersonalData}
        disabled={loading}
        className={`w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all ${
          loading ? "opacity-70 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Processing..." : "Save changes"}
      </motion.button>
    </div>
  </div>
);  

  const ChangePasswordView = ({
  formData,
  handleInputChange,
  togglePasswordVisibility,
  showPassword,
  handleChangePassword,
  loading,
  error,
  success,
  setCurrentView,
}) => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <button 
          onClick={() => setCurrentView("main")} 
          className="text-purple-600 hover:text-purple-800 mb-4 font-medium"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-gray-800 text-center">Change your password</h1>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Current password</label>
          <div className="relative">
            <input
              type={showPassword.current ? "text" : "password"}
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleInputChange}
              className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility("current")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600"
            >
              {showPassword.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">New password</label>
          <p className="text-sm text-gray-500 mb-2">At least 6 characters</p>
          <div className="relative">
            <input
              type={showPassword.new ? "text" : "password"}
              name="newPassword"
              value={formData.newPassword}
              onChange={handleInputChange}
              className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility("new")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600"
            >
              {showPassword.new ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Confirm new password</label>
          <div className="relative">
            <input
              type={showPassword.confirm ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility("confirm")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600"
            >
              {showPassword.confirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {error && (
          <div className="text-red-500 text-sm p-3 bg-red-50 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="text-green-500 text-sm p-3 bg-green-50 rounded-lg">
            {success}
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleChangePassword}
          disabled={loading}
          className={`w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Processing..." : "Change password"}
        </motion.button>
      </div>
    </div>
  );

const ProfileComponent = ({ userType = "student", userData = null }) => {
const { updateUser, logout } = useContext(AuthContext);

  const [currentView, setCurrentView] = useState("main");
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [hasInitialized, setHasInitialized] = useState(false);
const [userImage, setUserImage] = useState(userData?.image || null);



  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    dob: "",
    phone_nb: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Initialize form data when userData changes
  // Initialize only once when userData becomes available
  useEffect(() => {
    if (userData && !hasInitialized) {
      setFormData(prev => ({
        ...prev,
        name: userData.name || "",
        email: userData.email || "",
        address: userData.address || "",
        dob: userData.dob || "",
        phone_nb: userData.phone_nb || "",
      }));
      const fullImageUrl = userData.profile_image
        ? `${import.meta.env.VITE_BACKEND_URL}/storage/${userData.profile_image}`
        : null;

      setUserImage(userData.image || fullImageUrl);

      setHasInitialized(true);
    }
  }, [userData, hasInitialized]);

  

  // Handle all input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

// FOR IMAGE PROFILE PHOTO 
  const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("image", file);

  try {
    setLoading(true);
    const res = await userAPI.uploadProfileImage(formData);

    const imageUrl = res?.data?.image_url;  // full URL for display
    const imagePath = res?.data?.image;     // relative path for saving

    setUserImage(imageUrl); // for UI
    setSuccess("Image uploaded successfully!");
    setError(null);

    //  Previously you did:
    // updateUser({ ...userData, image: imageUrl }); // causes double prefix like: undefined/storage/...

    //  Correct:
   updateUser({ ...userData, profile_image: imagePath });
   console.log("User image path:", userData?.image, userData?.profile_image);

  } catch (err) {
    setError("Failed to upload image.");
  } finally {
    setLoading(false);
  }
};


const handleImageDelete = async () => {
  try {
    setLoading(true);
    await userAPI.deleteProfileImage();

    setUserImage(null);

    if (updateUser) {
      updateUser({ ...userData, image: null, profile_image: null });
    }

    setSuccess("Image deleted successfully!");
    setError(null);
  } catch (err) {
    setError("Failed to delete image.");
  } finally {
    setLoading(false);
  }
};


// useEffect(() => {
//   console.log('ProfileComponent re-rendered');
// }, []); // This is fine if you only want it to run once

   const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

   const handleSavePersonalData = async () => {
  if (!userData?.id) {
    setError("User ID is missing. Cannot update profile.");
    return;
  }

  setLoading(true);
  setError(null);
  
  try {
    const response = await updateProfile(userData.id, {
      name: formData.name,
      email: formData.email,
      address: formData.address,
      dob: formData.dob,
      phone_nb: formData.phone_nb,
    });
    
    console.log("Profile update response:", response);
    
    if (response.data && response.data.user) {
      setSuccess("Profile updated successfully!");
      
      // Update the user context with the new data
      if (updateUser) {
        updateUser(response.data.user);
      }

      setTimeout(() => {
        setSuccess(null);
        setCurrentView("main");
      }, 2000);
    } else {
      throw new Error("Invalid response format");
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    setError(
      error.response?.data?.message || 
      error.message || 
      "Failed to update profile. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  const handleChangePassword = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords don't match");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      await changePassword({
        current_password: formData.currentPassword,
        new_password: formData.newPassword,
        new_password_confirmation: formData.confirmPassword,  
      });

      setSuccess("Password changed successfully!");
      setFormData(prev => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
      setTimeout(() => {
        setSuccess(null);
        setCurrentView("main");
      }, 2000);
    } catch (error) {
      console.error("Error changing password:", error);
      setError(error.response?.data?.message || "Failed to change password. Please check your current password.");
    } finally {
      setLoading(false);
    }
  };

 const handleLogout = () => {
  logout(); // this clears user and storage
  window.location.href = "/"; // or use navigate("/login") if using React Router
};


  const handleDeleteAccount = () => {
    console.log("Deleting account");
    // TODO: Implement delete account logic
  };

  const weekDays = [
    { day: "Su", date: 15, completed: false },
    { day: "Mo", date: 16, completed: true },
    { day: "Tu", date: 17, completed: true },
    { day: "We", date: 18, completed: true },
    { day: "Th", date: 19, completed: true },
    { day: "Fr", date: 20, completed: true },
    { day: "Sa", date: 21, completed: false },
  ];

 

  return (
    <div className="min-h-screen pt-20 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {currentView === "main" && (
  <MainProfileView
    userType={userType}
    userData={{ ...userData, image: userImage }} 
    userImage={userImage} 
    setCurrentView={setCurrentView}
    weekDays={weekDays}
    handleLogout={handleLogout}
    handleDeleteAccount={handleDeleteAccount}
    handleImageUpload={handleImageUpload} 
    handleImageDelete={handleImageDelete} 
  />
)}

{currentView === "editPersonal" && (
  <EditPersonalView
    formData={formData}
    handleInputChange={handleInputChange}
    togglePasswordVisibility={togglePasswordVisibility}
    showPassword={showPassword}
    handleSavePersonalData={handleSavePersonalData}
    loading={loading}
    error={error}
    success={success}
    setCurrentView={setCurrentView}
  />
)}

{currentView === "changePassword" && (
  <ChangePasswordView
    formData={formData}
    handleInputChange={handleInputChange}
    togglePasswordVisibility={togglePasswordVisibility}
    showPassword={showPassword}
    handleChangePassword={handleChangePassword}
    loading={loading}
    error={error}
    success={success}
    setCurrentView={setCurrentView}
  />
)}

      </div>
    </div>
  );
};

export default ProfileComponent;