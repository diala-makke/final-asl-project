"use client";

import { useState, useContext, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Megaphone,
  BarChart3,
  User,
  Menu,
  X,
  LogOut,
  Settings,
  Bell,
  FileText,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";

const NavbarAdmin = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Courses", href: "/admin/courses", icon: BookOpen },
    // { name: "Detail Courses", href: "/admin/detail-courses", icon: BookOpen },
    { name: "View/Edit Courses", href: "/admin/course-admin", icon: BookOpen },
    { name: "Exams", href: "/admin/exams-admin", icon: BookOpen },
    { name: "View Exams", href: "/admin/exams", icon: BookOpen },
    {
      name: "Exam Submissions",
      href: "/admin/exam-submissions",
      icon: FileText,
    }, 
     { 
    name: "Student Progress", 
    href: "/admin/student-progress", 
    icon: BarChart3 
  },
    { name: "Ratings", href: "/admin/ratings", icon: BarChart3 },
    { name: "Announcements", href: "/admin/announcements", icon: Megaphone },
    // { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    // { name: "Profile", href: "/admin/profile", icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-md" : "bg-white/90"
      } backdrop-blur-lg border-b border-gray-200`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Menu */}
          <div className="flex items-center space-x-4">
            <Link to="/admin/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">LSL</span>
              </div>
              <span className="text-xl font-bold text-gray-800">
                Admin Panel
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden min-[1272px]:flex space-x-2">
              {navItems.map(({ name, href, icon: Icon }) => (
                <Link
                  key={name}
                  to={href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 transition-colors ${
                    isActive(href)
                      ? "bg-purple-50 text-purple-600 shadow-inner"
                      : "text-gray-700 hover:text-purple-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            <button className="relative p-2 rounded-full hover:bg-gray-100">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Settings className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-red-100"
            >
              <LogOut className="h-5 w-5 text-red-600" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="block min-[1272px]:hidden p-2  text-gray-600 hover:text-purple-600 hover:bg-gray-100 rounded-lg transition"
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="min-[1272px]:hidden bg-white border-t border-gray-200 py-2"
            >
              {navItems.map(({ name, href, icon: Icon }) => (
                <Link
                  key={name}
                  to={href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(href)
                      ? "bg-purple-50 text-purple-600"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default NavbarAdmin;
