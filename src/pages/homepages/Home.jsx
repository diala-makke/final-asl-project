import { ArrowRight, BookOpen, Users, MessageSquare, Hand, Star } from "lucide-react"
import { Link } from "react-router-dom"
import SignCard from "../../components/common/SignCard"
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react" // Import useState
import JobApplicationModal from "../../components/common/JobApplicationModal" // Import the new modal component
import homeImage from '../../assets/images/home.png';

const Home = () => {
  const [isJobModalOpen, setIsJobModalOpen] = useState(false) // State for modal visibility

  // const featuredSigns = [
  //   { id: 1, word: "Hello", description: "Wave your hand with palm facing outward" },
  //   { id: 2, word: "Thank You", description: "Touch your lips with fingertips, then extend hand outward" },
  //   { id: 3, word: "Please", description: "Rub your chest in a circular motion with your palm" },
  // ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20"
              >
                <Star className="h-4 w-4 mr-2 text-yellow-400" />
                <span className="text-sm font-medium">Learn Lebanese Sign Language</span>
              </motion.div>

              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                Connect Through
                <span className="block bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
                  Sign Language
                </span>
              </h1>

              <p className="text-xl mb-8 text-purple-100 max-w-lg leading-relaxed">
                Discover the beauty and expressiveness of Lebanese Sign Language. Join our community and bridge
                communication gaps with the deaf community in Lebanon.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    Start Learning
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <button
                    onClick={() => setIsJobModalOpen(true)} // Open the modal
                    className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
                  >
                    <Hand className="mr-2 h-5 w-5" /> 
                    Apply for Job
                  </button>
                </motion.div>
              </div>

              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-12 flex flex-wrap gap-8"
              >
                {[
                  { value: "15K+", label: "Active Users" },
                  { value: "5K+", label: "Signs Available" },
                  { value: "70+", label: "Years History" },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center px-4 py-2 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10"
                  >
                    <div className="text-3xl font-bold text-yellow-400">{stat.value}</div>
                    <div className="text-sm text-purple-200">{stat.label}</div>
                  </div>
                ))}
              </motion.div> */}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                 <img src={homeImage} alt="Lebanese Sign Language illustration" />
                </div>

                {[
                  {
                    animation: { y: [0, -10, 0] },
                    transition: { duration: 3 },
                    className: "-top-6 -left-6 bg-gradient-to-r from-yellow-400 to-orange-500",
                    icon: <Hand className="h-8 w-8 text-white" />,
                  },
                  {
                    animation: { y: [0, 10, 0] },
                    transition: { duration: 2.5, delay: 0.5 },
                    className: "-bottom-6 -right-6 bg-gradient-to-r from-pink-500 to-purple-600",
                    icon: <MessageSquare className="h-8 w-8 text-white" />,
                  },
                  {
                    animation: { y: [0, -8, 0] },
                    transition: { duration: 2, delay: 1 },
                    className: "top-1/2 -right-12 bg-gradient-to-r from-blue-500 to-cyan-500",
                    icon: <Users className="h-8 w-8 text-white" />,
                  },
                ].map((card, index) => (
                  <motion.div
                    key={index}
                    animate={card.animation}
                    transition={{ repeat: Number.POSITIVE_INFINITY, ...card.transition }}
                    className={`absolute ${card.className} rounded-2xl p-4 shadow-xl z-20`}
                  >
                    {card.icon}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Why Learn Lebanese Sign Language?</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Discover the unique benefits of learning this beautiful visual language
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              {
                icon: BookOpen,
                title: "Cultural Connection",
                description:
                  "Immerse yourself in Lebanese culture through its unique sign language, bridging communication gaps with the deaf community.",
                color: "from-purple-600 to-pink-500",
                bgColor: "bg-purple-50",
              },
              {
                icon: Users,
                title: "Community Access",
                description:
                  "Connect with over 15,000 deaf Lebanese individuals and become part of an inclusive, vibrant community.",
                color: "from-pink-500 to-orange-400",
                bgColor: "bg-pink-50",
              },
              {
                icon: MessageSquare,
                title: "Expressive Communication",
                description:
                  "Experience a rich visual language that captures emotions and nuances beyond spoken words.",
                color: "from-yellow-400 to-orange-500",
                bgColor: "bg-yellow-50",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border border-gray-100 relative overflow-hidden group"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 ${feature.bgColor} rounded-full -translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500 ease-in-out opacity-80`}
                ></div>
                <div className="relative z-10 h-full flex flex-col">
                  <div className={`bg-gradient-to-r ${feature.color} p-4 rounded-2xl w-fit mb-6 text-white shadow-md`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 flex-grow">{feature.description}</p>
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4"></div>
                  {/* <Link
                    to="/learn"
                    className="text-purple-600 font-medium inline-flex items-center hover:text-purple-800 transition-colors"
                  >
                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                  </Link> */}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Start With These Essential Signs</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Master these common Lebanese Sign Language expressions to begin your journey
            </p>
          </motion.div> */}

          {/* <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {featuredSigns.map((sign, index) => (
              <motion.div key={sign.id} variants={item} whileHover={{ y: -5 }}>
                <SignCard
                  word={sign.word}
                  description={sign.description}
                  index={index}
                  className="h-full transition-all hover:shadow-lg"
                />
              </motion.div>
            ))}
          </motion.div> */}

          {/* <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/learn"
              className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              Explore More Signs <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
          </motion.div>
        </div>
      </section> */}

      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-16 text-white">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h2 className="text-4xl font-bold mb-6">Join Our Growing Platform</h2>
                  <div className="h-1.5 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-8"></div>
                  <p className="text-xl mb-8 text-purple-100 leading-relaxed">
                    Connect with learners, teachers, and native signers of Lebanese Sign Language. Our vibrant platform
                    offers:
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      "Self-paced video courses to learn at your own speed",
                      "Cultural exchange opportunities to connect and understand context",
                      "Exam testing to assess what you've learned",
                      "Progress tracking to help you stay motivated and see how far you've come",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-6 h-6 bg-yellow-400/20 rounded-full flex items-center justify-center mr-3">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/signup"
                      className="inline-flex items-center justify-center bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      Get Involved <ArrowRight className="ml-2 h-6 w-6" />
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
              <div className="relative min-h-[400px]">
                <img
                  src="https://www.shutterstock.com/image-vector/deaf-mute-communication-giant-ear-600nw-2314627499.jpg"
                  alt="LSL Community"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-500/20"></div>
                <motion.div
                  className="absolute bottom-8 right-8 bg-white/20 backdrop-blur-sm p-6 rounded-2xl border border-white/30 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3 }}
                >
                  <Users className="h-12 w-12 text-white" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <JobApplicationModal
        isOpen={isJobModalOpen}
        onClose={() => setIsJobModalOpen(false)}
        onSuccess={() => console.log("Job application submitted successfully!")}
      />
    </div>
  )
}

export default Home
