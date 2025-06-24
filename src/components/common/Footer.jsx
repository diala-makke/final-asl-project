import { Link } from "react-router-dom"
import { Hand, Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const Footer = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <footer className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Top Wave */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden">
        <svg className="relative block w-full h-20 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div variants={item} className="lg:col-span-1">
            <Link to="/" className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-2xl mr-3 shadow-lg">
                <Hand className="h-8 w-8 text-white" />
              </div>
              <span className="font-bold text-2xl">LSL Connect</span>
            </Link>
            <p className="text-purple-200 mb-6 leading-relaxed">
              Bridging communities through Lebanese Sign Language education and awareness. Join us in creating an
              inclusive world.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: "#", color: "hover:bg-blue-600" },
                { icon: Instagram, href: "#", color: "hover:bg-pink-600" },
                { icon: Youtube, href: "#", color: "hover:bg-red-600" },
                { icon: Twitter, href: "#", color: "hover:bg-blue-400" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`bg-white/10 backdrop-blur-sm p-3 rounded-full ${social.color} transition-all duration-300 border border-white/20`}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={item}>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <div className="h-2 w-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mr-3"></div>
              Quick Links
            </h3>
            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "About LSL", path: "/about" },
                { name: "Learn Signs", path: "/learn" },
                { name: "Community", path: "/community" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-purple-200 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="h-1 w-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mr-0 group-hover:w-6 group-hover:mr-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={item}>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <div className="h-2 w-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full mr-3"></div>
              Resources
            </h3>
            <ul className="space-y-4">
              {[
                { name: "Sign Dictionary", path: "#" },
                { name: "Video Tutorials", path: "#" },
                { name: "Research Papers", path: "#" },
                { name: "Events Calendar", path: "#" },
                { name: "Practice Groups", path: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="text-purple-200 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="h-1 w-0 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full mr-0 group-hover:w-6 group-hover:mr-3 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Newsletter */}
          <motion.div variants={item}>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <div className="h-2 w-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mr-3"></div>
              Stay Connected
            </h3>

            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center text-purple-200">
                <Mail className="h-4 w-4 mr-3 text-yellow-400" />
                <span className="text-sm">info@lslconnect.org</span>
              </div>
              <div className="flex items-center text-purple-200">
                <Phone className="h-4 w-4 mr-3 text-yellow-400" />
                <span className="text-sm">+961 1 234 567</span>
              </div>
              <div className="flex items-center text-purple-200">
                <MapPin className="h-4 w-4 mr-3 text-yellow-400" />
                <span className="text-sm">Beirut, Lebanon</span>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-purple-200 mb-4 text-sm">Subscribe to our newsletter for updates</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-l-full text-gray-800 bg-white/90 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button className="bg-gradient-to-r from-yellow-400 to-orange-500 px-6 py-3 rounded-r-full hover:shadow-lg transition-all font-medium text-gray-900">
                  Join
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-purple-200 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} LSL Connect. All rights reserved. Made with ❤️ for the Lebanese deaf
              community.
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#" className="text-purple-200 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-purple-200 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-purple-200 hover:text-white text-sm transition-colors">
                Accessibility
              </a>
              <a href="#" className="text-purple-200 hover:text-white text-sm transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg className="relative block w-full h-12 text-white/10" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </footer>
  )
}

export default Footer
