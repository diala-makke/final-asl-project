import { useState, useContext, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Megaphone,
  BarChart3,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ChevronUp,
  Briefcase
} from "lucide-react";
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { AuthContext } from "../../context/AuthContext";

const NavbarAdmin = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Users", href: "/admin/users", icon: Users },
    {
      name: "Courses",
      icon: BookOpen,
      key: "courses",
      subItems: [
        { name: "Create Courses", href: "/admin/courses" },
        { name: "View/Edit Courses", href: "/admin/course-admin" },
      ],
    },
    {
      name: "Exams",
      icon: BookOpen,
      key: "exams",
      subItems: [
        { name: "Exams Admin", href: "/admin/exams-admin" },
        { name: "View Exams", href: "/admin/exams" },
        { name: "Exam Submissions", href: "/admin/exam-submissions" },
      ],
    },
    { 
      name: "Student Progress", 
      href: "/admin/student-progress", 
      icon: BarChart3 
    },
    { name: "Ratings", href: "/admin/ratings", icon: BarChart3 },
    { name: "Announcements", href: "/admin/announcements", icon: Megaphone },
    { 
    name: "Job Applications", 
    href: "/admin/job-applications", 
    icon: Briefcase 
  },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleDropdown = (key) => {
    setActiveDropdown(activeDropdown === key ? null : key);
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      closeDropdown();
    }, 300);
    setHoverTimeout(timeout);
  };

  const handleMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    const unlisten = () => setIsOpen(false);
    return unlisten;
  }, [location]);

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
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/admin/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">LSL</span>
              </div>
              <span className="text-xl font-bold text-gray-800">
                Admin Panel
              </span>
            </Link>
          </div>

          {/* Desktop Nav and Controls */}
          <div className="flex items-center space-x-4">
            {/* Desktop Nav */}
            <div className="hidden min-[1272px]:flex space-x-2">
              {navItems.map((item) => {
                if (item.href) {
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 transition-colors ${
                        isActive(item.href)
                          ? "bg-purple-50 text-purple-600 shadow-inner"
                          : "text-gray-700 hover:text-purple-600 hover:bg-gray-100"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  );
                } else if (item.subItems) {
                  const isOpen = activeDropdown === item.key;
                  const hasActiveChild = item.subItems.some(subItem => 
                    isActive(subItem.href)
                  );

                  return (
                    <div 
                      key={item.name} 
                      className="relative"
                      onMouseLeave={handleMouseLeave}
                      onMouseEnter={handleMouseEnter}
                    >
                      <button
                        onClick={() => toggleDropdown(item.key)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1 transition-colors ${
                          isOpen || hasActiveChild
                            ? "bg-purple-50 text-purple-600 shadow-inner"
                            : "text-gray-700 hover:text-purple-600 hover:bg-gray-100"
                        }`}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.name}</span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 border border-gray-200"
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                          >
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.href}
                                onClick={closeDropdown}
                                className={`block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 ${
                                  isActive(subItem.href)
                                    ? "bg-purple-50 text-purple-600"
                                    : ""
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handleLogout}
                className="p-2 rounded-full hover:bg-red-100"
                title="Logout"
              >
                <LogOut className="h-5 w-5 text-red-600" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="block min-[1272px]:hidden p-2 text-gray-600 hover:text-purple-600 hover:bg-gray-100 rounded-lg transition"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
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
              {navItems.map((item) => {
                if (item.href) {
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center px-4 py-2 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-purple-50 text-purple-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <item.icon className="h-4 w-4 mr-2" />
                      {item.name}
                    </Link>
                  );
                } else if (item.subItems) {
                  const isOpen = activeDropdown === item.key;
                  return (
                    <div key={item.name} className="border-b border-gray-100">
                      <button
                        onClick={() => toggleDropdown(item.key)}
                        className={`flex items-center justify-between w-full px-4 py-2 text-sm font-medium transition-colors ${
                          isOpen || item.subItems.some(subItem => isActive(subItem.href))
                            ? "bg-purple-50 text-purple-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <div className="flex items-center">
                          <item.icon className="h-4 w-4 mr-2" />
                          {item.name}
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="pl-8 bg-gray-50"
                          >
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.href}
                                onClick={() => setIsOpen(false)}
                                className={`block px-4 py-2 text-sm font-medium transition-colors ${
                                  isActive(subItem.href)
                                    ? "bg-purple-50 text-purple-600"
                                    : "text-gray-700 hover:bg-gray-100"
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return null;
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default NavbarAdmin;