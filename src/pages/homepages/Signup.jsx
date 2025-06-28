import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
  // eslint-disable-next-line no-unused-vars
    import { motion } from "framer-motion"
    import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Hand,
  ArrowRight,
  Check,
  Phone,
  MapPin,
  Calendar,
} from "lucide-react";

import api from "../../api";
import { AuthContext } from "../../context/AuthContext";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    phone_nb: "",
    address: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    console.log("🔄 Sending form data:", formData);

    try {
      // Step 1: Register user
      const registerResponse = await api.post("/api/register", formData);
      console.log("✅ Registered successfully:", registerResponse.data);

      // Step 2: Auto-login
      const loginResponse = await api.post("/api/login", {
        email: formData.email,
        password: formData.password,
      });

      const { access_token, user } = loginResponse.data;

      // Step 3: Save user in context and localStorage
      login(access_token, user, true);

      setSuccess("Account created successfully! Redirecting to entrance exam...");
      setTimeout(() => {
        navigate("/entrance-exam");
      }, 2000);

    } catch (err) {
      console.error("❌ Registration or auto-login error:", err);
      if (err.response && err.response.data) {
        setError(err.response.data.message || "An error occurred. Please try again.");
      } else {
        setError("Network error or server crash. See console for details.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-200/30 to-pink-200/30 rounded-full translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-yellow-200/30 to-orange-200/30 rounded-full -translate-x-1/2 translate-y-1/2"></div>

      {/* Top Wave */}
      <div className="absolute top-16 left-0 right-0 overflow-hidden">
        <svg
          className="relative block w-full h-40 transform rotate-180"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,149.3C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,320L0,320Z"
            fill="#6366f1"
            opacity="0.9"
          />
          {/* Additional wave layers */}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Side - Signup Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md mx-auto lg:mx-0 order-2 lg:order-1"
          >
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl mb-4">
                  <Hand className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h1>
                <p className="text-gray-600">Join the LSL Connect community</p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}
              {success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <InputField
                  icon={<User className="h-5 w-5 text-gray-400" />}
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  label="Full Name"
                />
                {/* Email Field */}
                <InputField
                  icon={<Mail className="h-5 w-5 text-gray-400" />}
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  label="Email Address"
                />
                {/* Password Field */}
                <InputField
                  icon={<Lock className="h-5 w-5 text-gray-400" />}
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  label="Password"
                  extraIcon={
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  }
                />
                {/* Date of Birth */}
                <InputField
                  icon={<Calendar className="h-5 w-5 text-gray-400" />}
                  id="dob"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  label="Date of Birth"
                />
                {/* Phone */}
                <InputField
                  icon={<Phone className="h-5 w-5 text-gray-400" />}
                  id="phone_nb"
                  name="phone_nb"
                  type="tel"
                  value={formData.phone_nb}
                  onChange={handleChange}
                  placeholder="76/888123"
                  label="Phone Number"
                />
                {/* Address */}
                <InputField
                  icon={<MapPin className="h-5 w-5 text-gray-400" />}
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  label="Address"
                />

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </motion.button>

                {/* Sign In Link */}
                <div className="text-center mt-6">
                  <p className="text-gray-600">
                    Already have an account?{" "}
                    <Link to="/login" className="text-purple-600 hover:text-purple-800 font-medium">
                      Sign in here
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Right Side - Illustration */}
          {/* Your illustration JSX here */}
        </div>
      </div>
    </div>
  );
};

const InputField = ({ icon, extraIcon, label, ...props }) => (
  <div>
    <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 mb-2">
      {label}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        {icon}
      </div>
      <input
        {...props}
        className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors bg-white/70 backdrop-blur-sm"
        required
      />
      {extraIcon}
    </div>
  </div>
);

export default Signup;
