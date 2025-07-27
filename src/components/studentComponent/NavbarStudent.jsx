"use client";

import { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Hand,
  Bell,
  Search,
  User,
  LogOut,
  Settings,
  Trophy,
  ChevronDown,
  Layers,
  AlertCircle,
  CheckCircle,
  Info,
  ExternalLink,
  LinkIcon,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";
import { levelAPI, announcementAPI } from "../../api"; // Make sure to import your api client

const NavbarStudent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [level, setLevel] = useState(null);

  // Announcement states
  const [announcements, setAnnouncements] = useState([]);
  const [announcementsLoading, setAnnouncementsLoading] = useState(true);

  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

  // Fetch announcements
  useEffect(() => {
    const fetchAnnouncements = async () => {
      if (!user) {
        setAnnouncementsLoading(false);
        return;
      }

      setAnnouncementsLoading(true);
      try {
        const allResponse = await announcementAPI.getAll();
        const now = new Date();
        const allAnnouncements = (allResponse.data?.data || []).map(
          (announcement) => {
            const isExpired =
              announcement.date && new Date(announcement.date) < now;
            // Auto-cancel expired pending announcements on the client
            const finalStatus =
              announcement.status === "pending" && isExpired
                ? "cancelled"
                : announcement.status;

            return {
              id: announcement.id,
              title: announcement.title || "Untitled Announcement",
              description:
                announcement.description || "No description provided",
              google_meet_link: announcement.google_meet_link,
              date: announcement.date,
              status: finalStatus,
              targetAudience: announcement.target_audience || "all",
              tags: announcement.tags ? announcement.tags.split(",") : [],
              type: getTypeFromStatus(finalStatus),
              isNew: isNewAnnouncement(announcement.date),
              priority: getPriorityFromStatus(finalStatus),
              author: announcement.user?.name || "System",
              user_id: announcement.user_id,
              created_at: announcement.created_at,
              updated_at: announcement.updated_at,
              delete_at: announcement.delete_at,
            };
          }
        );

        // Only show published announcements in navbar, sorted by date (newest first)
        const publishedAnnouncements = allAnnouncements
          .filter((announcement) => announcement.status === "published")
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 5); // Show only latest 5 announcements

        setAnnouncements(publishedAnnouncements);
      } catch (error) {
        console.error("Error fetching announcements:", error);
        setAnnouncements([]);
      } finally {
        setAnnouncementsLoading(false);
      }
    };

    fetchAnnouncements();
  }, [user]);

  const getTypeFromStatus = (status) => {
    switch (status) {
      case "published":
        return "info";
      case "pending":
        return "warning";
      case "cancelled":
        return "important";
      default:
        return "info";
    }
  };

  const getPriorityFromStatus = (status) => {
    switch (status) {
      case "published":
        return "medium";
      case "pending":
        return "high";
      case "cancelled":
        return "low";
      default:
        return "medium";
    }
  };

  const isNewAnnouncement = (dateString) => {
    if (!dateString) return false;
    const announcementDate = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor(
      (now - announcementDate) / (1000 * 60 * 60 * 24)
    );
    return diffDays <= 7;
  };

  const getAnnouncementIcon = (type) => {
    switch (type) {
      case "important":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      case "feature":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "tip":
        return <Info className="h-4 w-4 text-blue-600" />;
      default:
        return <Bell className="h-4 w-4 text-purple-600" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No date specified";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Today";
    if (diffDays === 2) return "Yesterday";
    if (diffDays <= 7) return `${diffDays - 1} days ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  // Count unread announcements (new ones)
  const unreadCount = announcements.filter(
    (announcement) => announcement.isNew
  ).length;

  useEffect(() => {
    const levelId = user?.level_id;
    if (levelId) {
      levelAPI
        .getById(levelId)
        .then(setLevel)
        .catch((err) => console.error("Failed to fetch level data", err));
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".profile-menu")) {
        setShowProfileMenu(false);
      }
      if (!event.target.closest(".notifications-menu")) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setShowMobileSearch(false);
  }, [location.pathname]);

  const isActiveLink = (path) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const getLinkClasses = (path) => {
    if (isActiveLink(path)) {
      return "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg";
    } else {
      return "text-gray-700 hover:bg-purple-100";
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Diamond/Gem SVG Component for XP display
  const DiamondIcon = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <defs>
        <linearGradient
          id="navDiamondGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>
      </defs>
      <path
        d="M50 5 L80 25 L80 45 L50 85 L20 45 L20 25 Z"
        fill="url(#navDiamondGradient)"
        stroke="#7c3aed"
        strokeWidth="2"
      />
      <path d="M50 5 L65 25 L50 35 L35 25 Z" fill="#ffffff" opacity="0.6" />
    </svg>
  );

  const navigationItems = [
    { name: "Levels", path: "/student/levels", icon: Layers },
    { name: "Announcements", path: "/student/announcements", icon: Bell },
    {
      name: "Certificate",
      path: user ? `/student/certificate/${user.id}` : "#",
      icon: Search,
    },
  ];

  return (
    <>
      <motion.nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-lg"
            : "bg-white/90 backdrop-blur-lg"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo - Responsive sizing */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/student/dashboard" className="flex items-center">
                <motion.div
                  whileHover={{ rotate: 20 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 p-1.5 sm:p-2 rounded-full mr-2 sm:mr-3 shadow-lg"
                >
                  <Hand className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                </motion.div>
                <div className="hidden xs:block">
                  <span className="font-bold text-lg sm:text-xl text-purple-700">
                    LSL Connect
                  </span>
                  <div className="text-xs text-gray-500 hidden sm:block">
                    Student Portal
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Hidden on mobile/tablet */}
            <div className="hidden lg:block">
              <div className="flex items-baseline space-x-2 xl:space-x-4">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${getLinkClasses(
                      item.path
                    )}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Side - Responsive layout */}
            <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4">
              {/* Notifications - Responsive sizing */}
              <div className="relative notifications-menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-1.5 sm:p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
                >
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center font-medium">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </motion.button>

                {/* Notifications Dropdown - Responsive positioning */}
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50 max-h-[80vh] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-800">
                            Announcements
                          </h3>
                          {unreadCount > 0 && (
                            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="max-h-80 overflow-y-auto">
                        {announcementsLoading ? (
                          <div className="px-4 py-8 text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
                            <p className="text-gray-500 text-sm mt-2">
                              Loading announcements...
                            </p>
                          </div>
                        ) : announcements.length > 0 ? (
                          announcements.map((announcement) => (
                            <div
                              key={announcement.id}
                              className={`px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-b-0 ${
                                announcement.isNew ? "bg-purple-50" : ""
                              }`}
                            >
                              <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-1">
                                  {getAnnouncementIcon(announcement.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <p className="font-medium text-gray-800 text-sm truncate">
                                      {announcement.title}
                                    </p>
                                    {announcement.isNew && (
                                      <span className="bg-purple-100 text-purple-800 text-xs px-1.5 py-0.5 rounded-full font-medium">
                                        NEW
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-gray-600 text-xs line-clamp-2 mb-2">
                                    {announcement.description}
                                  </p>

                                  {/* Meeting Link */}
                                  {announcement.google_meet_link && (
                                    <div className="mb-2">
                                      <a
                                        href={announcement.google_meet_link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-purple-600 hover:text-purple-800 transition-colors text-xs"
                                      >
                                        <LinkIcon className="h-3 w-3 mr-1" />
                                        <span>Join Meeting</span>
                                        <ExternalLink className="h-2.5 w-2.5 ml-1" />
                                      </a>
                                    </div>
                                  )}

                                  <div className="flex items-center justify-between">
                                    <p className="text-gray-400 text-xs">
                                      {formatDate(announcement.created_at)}
                                    </p>
                                    <p className="text-gray-500 text-xs">
                                      by {announcement.author}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="px-4 py-8 text-center">
                            <Bell className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                            <p className="text-gray-500 text-sm">
                              No announcements yet
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="px-4 py-3 border-t border-gray-100">
                        <Link
                          to="/student/announcements"
                          className="text-purple-600 text-sm font-medium hover:text-purple-800 transition-colors"
                          onClick={() => setShowNotifications(false)}
                        >
                          View all announcements
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Menu - Responsive sizing */}
              <div className="relative profile-menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 rounded-full p-1 sm:p-2 transition-all"
                >
                  {user?.profile_image ? (
                    <img
                      src={`${BACKEND_URL}/storage/${user.profile_image}`}
                      alt={user?.name || "User"}
                      className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-semibold">
                      {user?.name
                        ? user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)
                            .toUpperCase()
                        : "U"}
                    </div>
                  )}
                  <span className="hidden sm:inline-block font-medium text-gray-700 text-sm max-w-[150px] truncate">
                    {user?.name || "User"}
                  </span>
                  <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-600 hidden sm:block" />
                </motion.button>

                {/* Profile Dropdown - Responsive positioning */}
                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50"
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-medium text-gray-800 truncate">
                          {user?.name || "User"}
                        </p>
                        <p className="text-sm text-gray-600 truncate">
                          {user?.email || "—"}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                            Level: {level?.name || user?.level_id || "—"}
                          </span>
                        </div>
                      </div>
                      <div className="py-1">
                        <Link
                          to="/student/profile"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <User className="h-4 w-4 mr-3" />
                          My Profile
                        </Link>
                      </div>
                      <div className="border-t border-gray-100 py-1">
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4 mr-3" />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="inline-flex items-center justify-center p-1.5 sm:p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-purple-50 focus:outline-none transition-colors"
                >
                  {isOpen ? (
                    <X className="h-5 w-5 sm:h-6 sm:w-6" />
                  ) : (
                    <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-lg shadow-lg border-t border-gray-200"
            >
              <div className="px-3 sm:px-4 pt-2 pb-3 space-y-1">
                {/* User Info - Mobile */}
                <div className="flex items-center space-x-3 px-3 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg mb-3">
                  <img
                    src={
                      user?.profile_image
                        ? `${import.meta.env.VITE_BACKEND_URL}/storage/${
                            user.profile_image
                          }`
                        : "/placeholder.svg"
                    }
                    alt={user?.name || "User"}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">
                      {user?.name || "User"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {level?.name || user?.level || "—"} • {user?.xp || 0} XP •{" "}
                      {user?.streak || 0} day streak
                    </p>
                  </div>
                  <div className="flex flex-col items-center space-y-1">
                    <div className="flex items-center bg-orange-100 px-2 py-1 rounded-full">
                      <Trophy className="h-3 w-3 text-orange-600 mr-1" />
                      <span className="font-semibold text-orange-700 text-xs">
                        {user?.xp || 0}
                      </span>
                    </div>
                    <div className="flex items-center bg-purple-100 px-2 py-1 rounded-full">
                      <DiamondIcon className="h-3 w-3 mr-1" />
                      <span className="font-semibold text-purple-700 text-xs">
                        {user?.streak || 0}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Navigation Links - Mobile */}
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center px-3 py-3 rounded-md text-base font-medium transition-colors ${
                      isActiveLink(item.path)
                        ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                        : "text-gray-700 hover:bg-purple-100"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.name}
                    {item.name === "Announcements" && unreadCount > 0 && (
                      <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </Link>
                ))}

                {/* Quick Actions - Mobile */}
                <div className="border-t border-gray-200 pt-3 mt-3 space-y-1">
                  <Link
                    to="/student/profile"
                    className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-100 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <User className="h-5 w-5 mr-3" />
                    My Profile
                  </Link>
                  <Link
                    to="/student/settings"
                    className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-100 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <Settings className="h-5 w-5 mr-3" />
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-5 w-5 mr-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {showMobileSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setShowMobileSearch(false)}
          >
            <motion.div
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              exit={{ y: -100 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-4 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search lessons, signs, or content..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    autoFocus
                  />
                </div>
                <button
                  onClick={() => setShowMobileSearch(false)}
                  className="p-2 text-gray-600 hover:text-gray-800"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarStudent;
