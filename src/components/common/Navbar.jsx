import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, Hand, User } from "lucide-react"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  const isHomePage = location.pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const getNavbarClasses = () => {
    if (isHomePage) {
      return scrolled ? "bg-white shadow-lg" : "bg-transparent"
    }
    return "bg-white shadow-lg"
  }

  const getTextClasses = () => {
    if (isHomePage && !scrolled) return "text-white"
    return "text-gray-700"
  }

  const getLogoTextClasses = () => {
    if (isHomePage && !scrolled) return "text-white"
    return "text-purple-700"
  }

  const getHoverClasses = () => {
    if (isHomePage && !scrolled) return "hover:bg-white/10 backdrop-blur-sm"
    return "hover:bg-purple-100"
  }

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-300 ${getNavbarClasses()}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <motion.div
                whileHover={{ rotate: 20 }}
                transition={{ duration: 0.2 }}
                className="bg-gradient-to-r from-purple-600 to-pink-500 p-2 rounded-full mr-2 shadow-lg"
              >
                <Hand className="h-6 w-6 text-white" />
              </motion.div>
              <span className={`font-bold text-xl ${getLogoTextClasses()}`}>LSL Connect</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-4">
              {[
                { name: "Home", path: "/" },
                { name: "About LSL", path: "/about" },
                // { name: "Learn Signs", path: "/learn" },
                // { name: "Community", path: "/community" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg"
                      : `${getTextClasses()} ${getHoverClasses()}`
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            
            {/* Auth Links - Desktop */}
            <div className="ml-6 flex items-center space-x-3">
                <Link
                to="/login"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center ${
                    location.pathname === "/login"
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg"
                    : `${getTextClasses()} ${getHoverClasses()}`
                }`}
                >
                <User className="h-4 w-4 mr-1" />
                Login
                </Link>

              <Link
                to="/signup"
                className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md hover:shadow-lg transition-all duration-300"
              >
                Sign Up
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${getTextClasses()} ${getHoverClasses()} focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-white/95 backdrop-blur-lg shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[
              { name: "Home", path: "/" },
              { name: "About LSL", path: "/about" },
              { name: "Learn Signs", path: "/learn" },
              { name: "Community", path: "/community" },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === item.path
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                    : "text-gray-700 hover:bg-purple-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Auth Links - Mobile */}
            <div className="pt-4 border-t border-gray-200 mt-2">
                <Link
                to="/login"
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium ${
                    location.pathname === "/login"
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                    : "text-gray-700 hover:bg-purple-100"
                }`}
                onClick={() => setIsOpen(false)}
                >
                <User className="h-5 w-5 mr-2 text-purple-600" />
                Login
                </Link>

              <Link
                to="/signup"
                className="block mt-2 px-3 py-2 rounded-md text-base font-medium text-white bg-gradient-to-r from-purple-600 to-pink-500"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar