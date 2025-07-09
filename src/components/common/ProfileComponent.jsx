import { useState, useEffect } from "react"
  // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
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
} from "lucide-react"
import StreakTracker from "./StreakTracker"
import { updateProfile, changePassword } from "../../api" // adjust path if needed




const ProfileComponent = ({ userType = "student", userData = null }) => {
  const [currentView, setCurrentView] = useState("main")
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  })





const defaultUserData = {
  id: null, // ✅ added
  name: "",
  email: "",
  address: "",
  dob: "",
  phone_nb: "",
  role_id: "",
}

const defaultFormData = {
  fullName: defaultUserData.name,
  email: defaultUserData.email,
  address: defaultUserData.address,
  dob: defaultUserData.dob,
  phone_nb: defaultUserData.phone_nb,
  role_id: "",

  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
}

// Replace your useState initialization for formData:
const [formData, setFormData] = useState(defaultFormData);



  const user = userData || defaultUserData



  // const splitName = (fullName) => {
  //   if (!fullName) return { firstName: "", lastName: "" }
  //   const parts = fullName.trim().split(" ")
  //   return {
  //     firstName: parts[0],
  //     lastName: parts.slice(1).join(" ") || "",
  //   }
  // }

useEffect(() => {
  if (!userData) return;

  setFormData((prev) => ({
    ...prev,
    fullName: userData.name || "",
    email: userData.email || "",
    address: userData.address || "",
    dob: userData.dob || "",
    phone_nb: userData.phone_nb || "",
    role_id: userData.role_id || "",
  }));
}, [userData]); // changed dependency here



  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }))
  }

const handleSavePersonalData = async () => {
  if (!userData?.id) {
    alert("User ID is missing. Cannot update profile.")
    return
  }

  try {
    console.log("Saving personal data:", formData)
    await updateProfile(userData.id, {
      name: formData.fullName,
      email: formData.email,
      address: formData.address,
      dob: formData.dob,
      phone_nb: formData.phone_nb,
    })
    alert("Profile updated successfully.")
    setCurrentView("main")
  } catch (error) {
    console.error("Error updating profile:", error.response || error)
    alert(`Failed to update profile. Status: ${error.response?.status}. ${error.response?.data?.message || "Please check your inputs or try again later."}`)
  }
}


const handleChangePassword = async () => {
  try {
    console.log("Changing password:", {
      currentPassword: formData.currentPassword,
      newPassword: formData.newPassword,
      confirmPassword: formData.confirmPassword,
    })
    await changePassword({
      current_password: formData.currentPassword,
      new_password: formData.newPassword,
      confirm_password: formData.confirmPassword,
    })
    setCurrentView("main")
    alert("Password changed successfully.")
  } catch (error) {
    console.error("Error changing password:", error)
    alert("Failed to change password. Please check your inputs or try again later.")
  }
}


  const handleLogout = () => {
    console.log("Logging out")
    // TODO: Replace with logout logic
  }

  const handleDeleteAccount = () => {
    console.log("Deleting account")
    // TODO: Replace with delete account logic
  }

  const weekDays = [
    { day: "Su", date: 15, completed: false },
    { day: "Mo", date: 16, completed: true },
    { day: "Tu", date: 17, completed: true },
    { day: "We", date: 18, completed: true },
    { day: "Th", date: 19, completed: true },
    { day: "Fr", date: 20, completed: true },
    { day: "Sa", date: 21, completed: false },
  ]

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
  )

  const MainProfileView = () => (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-white">
           {user.name ? user.name.split(" ").map((n) => n[0]).join("") : ""}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{user.name}</h1>
        <p className="text-gray-600">{user.email}</p>
        {user.address && <p className="text-gray-600">Address: {user.address}</p>}
        {user.dob && <p className="text-gray-600">Birthday: {user.dob}</p>}
        {user.phone_nb && <p className="text-gray-600">Phone Number: {user.phone_nb}</p>}
          {userType === "student" && (
            <>
              {user.level && (
                <p className="text-sm text-purple-600 font-medium mt-1">
                  Level: {user.level_id?.name}
                </p>
              )}
            </>
          )}
        {userType === "student" && <p className="text-sm text-purple-600 font-medium mt-1">Role: {user.role_id}</p>}
        {userType === "instructor" && <p className="text-sm text-purple-600 font-medium mt-1">LSL Instructor</p>}
      </div>

      {userType === "student" && (
        <div className="mb-8">
          <StreakTracker
            currentStreak={user.streak || 0}
            weekDays={weekDays}
            onContinueLearning={() => console.log("Continue learning")}
          />
        </div>
      )}

      {userType === "instructor" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-6 text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">{user.totalStudents}</p>
            <p className="text-sm text-gray-600">Total Students</p>
          </div>
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 p-6 text-center">
            <BookOpen className="h-8 w-8 text-pink-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-800">{user.coursesCreated}</p>
            <p className="text-sm text-gray-600">Courses Created</p>
          </div>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-bold text-lg mb-8 shadow-lg hover:shadow-xl transition-all"
      >
        Upgrade to Premium
      </motion.button>

      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Account</h3>
        <div className="space-y-3">
          <ProfileMenuItem icon={User} title="Edit personal data" onClick={() => setCurrentView("editPersonal")} />
          <ProfileMenuItem icon={Lock} title="Change password" onClick={() => setCurrentView("changePassword")} />
          <ProfileMenuItem icon={Globe} title="Switch language" onClick={() => console.log("Switch language")} />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Subscription</h3>
        <div className="space-y-3">
          <ProfileMenuItem icon={CreditCard} title="Payment plans" badge="UPGRADE" onClick={() => console.log("Payment plans")} />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">{userType === "student" ? "Learning progress" : "Teaching progress"}</h3>
        <div className="space-y-3">
          <ProfileMenuItem icon={Download} title="Download certificate" onClick={() => console.log("Download certificate")} />
          <ProfileMenuItem icon={RotateCcw} title="Reset all progress" onClick={() => console.log("Reset progress")} />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Support</h3>
        <div className="space-y-3">
          <ProfileMenuItem icon={HelpCircle} title="Help" onClick={() => console.log("Help")} />
        </div>
      </div>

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
  )

  const EditPersonalView = () => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <button onClick={() => setCurrentView("main")} className="text-purple-600 hover:text-purple-800 mb-4 font-medium">
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-gray-800 text-center">Edit personal data</h1>
      </div>

      <div className="space-y-6">
        <div>
        <label className="block text-gray-700 font-medium mb-2">Full name</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleInputChange("fullName", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
          />
        </div>

        <div>
        <label className="block text-gray-700 font-medium mb-2">Date of Birth</label>
        <input
          type="date"
          value={formData.dob}
          onChange={(e) => handleInputChange("dob", e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
        <input
          type="text"
          value={formData.phone_nb}
          onChange={(e) => handleInputChange("phone_nb", e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-medium mb-2">Address</label>
        <input
          type="text"
          value={formData.address}
          onChange={(e) => handleInputChange("address", e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
        />
      </div>


        <div>
          <label className="block text-gray-700 font-medium mb-2">Current password</label>
          <p className="text-sm text-gray-500 mb-2">Type in your password to update your email</p>
          <div className="relative">
            <input
              type={showPassword.current ? "text" : "password"}
              value={formData.currentPassword}
              onChange={(e) => handleInputChange("currentPassword", e.target.value)}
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

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSavePersonalData}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          Save changes
        </motion.button>
      </div>
    </div>
  )

  const ChangePasswordView = () => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <button onClick={() => setCurrentView("main")} className="text-purple-600 hover:text-purple-800 mb-4 font-medium">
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
              value={formData.currentPassword}
              onChange={(e) => handleInputChange("currentPassword", e.target.value)}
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
              value={formData.newPassword}
              onChange={(e) => handleInputChange("newPassword", e.target.value)}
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
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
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

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleChangePassword}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          Change password
        </motion.button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen pt-20 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === "main" && <MainProfileView />}
        {currentView === "editPersonal" && <EditPersonalView />}
        {currentView === "changePassword" && <ChangePasswordView />}
      </div>
    </div>
  )
}

export default ProfileComponent
