import { useState } from "react"
import { Search, Filter } from "lucide-react"
import SignCard from "../../components/common/SignCard"
import { VideoIcon, UsersIcon } from "lucide-react"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const Learn = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const categories = ["Greetings", "Family", "Food", "Numbers", "Colors", "Weather", "Time", "Questions"]

  const signs = [
    { id: 1, word: "Hello", category: "Greetings", description: "Wave your hand with palm facing outward" },
    {
      id: 2,
      word: "Thank You",
      category: "Greetings",
      description: "Touch your lips with fingertips, then extend hand outward",
    },
    { id: 3, word: "Please", category: "Greetings", description: "Rub your chest in a circular motion with your palm" },
    { id: 4, word: "Mother", category: "Family", description: "Tap your thumb on your chin twice" },
    { id: 5, word: "Father", category: "Family", description: "Tap your thumb on your forehead twice" },
    { id: 6, word: "Bread", category: "Food", description: "Mimic cutting a loaf with one hand" },
    { id: 7, word: "Water", category: "Food", description: "Form W shape with three fingers and tap lips twice" },
    { id: 8, word: "One", category: "Numbers", description: "Hold up index finger" },
    { id: 9, word: "Red", category: "Colors", description: "Touch your lips and pull down" },
  ]

  const [activeCategory, setActiveCategory] = useState("All")
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const filteredSigns = signs.filter((sign) => {
    const matchesSearch =
      sign.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sign.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === "All" || sign.category === activeCategory

    return matchesSearch && matchesCategory
  })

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
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=500&width=1000')] bg-repeat opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <motion.div
            className="text-center"
            
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Learn Lebanese Sign Language</h1>
            <div className="h-1 w-20 bg-white mx-auto rounded-full mb-6"></div>
            <p className="text-xl max-w-3xl mx-auto text-purple-100">
              Explore our collection of common signs and start communicating in LSL
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,149.3C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search signs..."
                className="pl-12 pr-4 py-3 w-full border border-gray-200 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="md:hidden">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-center gap-2 bg-gray-100 px-4 py-3 rounded-full text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <Filter className="h-5 w-5" />
                Filter by Category
              </button>
            </div>
          </div>

          {/* Category filters */}
          <div className={`flex flex-wrap gap-2 ${isFilterOpen || "hidden md:flex"}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === "All"
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setActiveCategory("All")}
            >
              All
            </motion.button>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Signs Grid */}
        {filteredSigns.length > 0 ? (
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {filteredSigns.map((sign, index) => (
              <motion.div key={sign.id} variants={item}>
                <SignCard word={sign.word} description={sign.description} index={index} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="text-center py-16 bg-purple-50 rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
              <Search className="h-16 w-16 mx-auto text-purple-300 mb-4" />
            </motion.div>
            <p className="text-xl text-gray-600 mb-4">No signs found matching your search.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 text-white font-medium bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 rounded-full"
              onClick={() => {
                setSearchTerm("")
                setActiveCategory("All")
              }}
            >
              Clear filters
            </motion.button>
          </motion.div>
        )}

        {/* Learning Resources */}
        <motion.div
          className="mt-20 relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full translate-x-1/3 -translate-y-1/3 opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-pink-200 to-yellow-200 rounded-full -translate-x-1/3 translate-y-1/3 opacity-70"></div>

          <div className="relative z-10 p-10 md:p-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Additional Learning Resources</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Video Tutorials",
                  description: "Watch our comprehensive video lessons taught by native LSL signers.",
                  action: "Browse Videos →",
                  color: "from-purple-600 to-pink-500",
                  icon: VideoIcon,
                },
                {
                  title: "Practice Groups",
                  description: "Join virtual or in-person practice sessions with other LSL learners.",
                  action: "Find a Group →",
                  color: "from-pink-500 to-orange-400",
                  icon: UsersIcon,
                },
              ].map((resource, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full -translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500 ease-in-out"></div>
                  <div className="relative z-10">
                    <div className={`bg-gradient-to-r ${resource.color} p-4 rounded-xl w-fit mb-6 text-white`}>
                      <resource.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">{resource.title}</h3>
                    <p className="text-gray-600 mb-6">{resource.description}</p>
                    <button
                      className={`text-transparent bg-clip-text bg-gradient-to-r ${resource.color} font-medium hover:opacity-80 transition-colors flex items-center`}
                    >
                      {resource.action}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Learn
