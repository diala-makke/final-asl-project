// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"
import { Hand, MessageSquare, Star, BookOpen, Cpu } from "lucide-react"

const About = () => {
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

  const challenges = [
    {
      title: "Recognition",
      description:
        "While widely used, LSL still lacks official recognition as a language by the Lebanese government, limiting resources for its development and teaching.",
      color: "from-purple-600 to-pink-500",
      bgColor: "bg-purple-50",
      icon: <Star className="h-6 w-6" />,
    },
    {
      title: "Documentation",
      description:
        "Efforts are ongoing to document LSL comprehensively, including creating dictionaries and linguistic analyses to preserve and standardize the language.",
      color: "from-pink-500 to-orange-400",
      bgColor: "bg-pink-50",
      icon: <BookOpen className="h-6 w-6" />,
    },
    {
      title: "Technology",
      description:
        "New technologies like AI translation tools and educational apps are being developed to make LSL more accessible to both the deaf community and hearing learners.",
      color: "from-yellow-400 to-orange-500",
      bgColor: "bg-yellow-50",
      icon: <Cpu className="h-6 w-6" />,
    },
  ]

  return (
    <div className="pt-16 bg-white overflow-hidden">
      {/* Hero Section */}
<section className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white pb-24 pt-36">
  {/* Floating background elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:32px_32px]"></div>
  </div>
  <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Main Title with animated underline */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        About Lebanese Sign Language
      </h1>
      
      {/* Animated underline */}
      <motion.div 
        className="mx-auto mb-8"
        initial={{ width: 0 }}
        animate={{ width: "100px" }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <div className="h-1.5 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full"></div>
      </motion.div>
      
      {/* Subtitle with smooth fade-in */}
      <motion.p 
        className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Discover the rich history and cultural significance of Lebanese Sign Language
      </motion.p>
      
      {/* Decorative elements */}
      <div className="mt-12 flex justify-center space-x-6">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-white rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: 0.7 + i * 0.1,
              type: "spring",
              stiffness: 200,
              damping: 10
            }}
          />
        ))}
      </div>
    </motion.div>
  </div>
  
  {/* Wave Design - Smoother transition */}
  {/* <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
    <svg 
      viewBox="0 0 1200 120" 
      preserveAspectRatio="none" 
      className="w-full h-full"
    >
      <path 
        fill="#ffffff" 
        d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
        opacity=".25"
      />
      <path 
        fill="#ffffff" 
        d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
        opacity=".5"
      />
      <path 
        fill="#ffffff" 
        d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
      />
    </svg>
  </div> */}
</section>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white -mt-1">
        {/* History Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center mb-32"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <motion.div variants={item} className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">
              History & Development
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></div>
            <p className="text-gray-600 leading-relaxed">
              Lebanese Sign Language (LSL) evolved naturally within deaf communities in Lebanon. Its development was
              influenced by French Sign Language due to historical educational ties, but it has its own unique grammar
              and vocabulary that reflect Lebanese culture.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The first school for the deaf in Lebanon was established in the 1950s, which helped standardize and spread
              LSL throughout the country. Today, it's recognized as the primary language of the Lebanese deaf community.
            </p>
          </motion.div>
          <motion.div 
            variants={item} 
            className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1607706189992-eae578626c86?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              alt="Historical photo of Lebanese Sign Language"
              className="w-full h-auto object-cover aspect-video"
            />
          </motion.div>
        </motion.div>

        {/* Linguistics Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center mb-32"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <motion.div 
            variants={item} 
            className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white order-1 md:order-2"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1541178735493-479c1a27ed24?ixlib=rb-1.2.1&auto=format&fit=crop&w=1351&q=80"
              alt="LSL linguistic features"
              className="w-full h-auto object-cover aspect-video"
            />
          </motion.div>
          <motion.div variants={item} className="space-y-6 order-2 md:order-1">
            <h2 className="text-3xl font-bold text-gray-800">
              Linguistic Features
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></div>
            <p className="text-gray-600 leading-relaxed">
              LSL is a visual-spatial language with its own grammar that differs significantly from spoken Arabic. It
              uses handshapes, movement, location, orientation, and facial expressions to convey meaning.
            </p>
            <p className="text-gray-600 leading-relaxed">
              One distinctive feature of LSL is its incorporation of cultural elements specific to Lebanon, including
              signs related to local cuisine, landmarks, and traditions that wouldn't be found in other sign languages.
            </p>
          </motion.div>
        </motion.div>

        {/* LSL in Numbers */}
        <motion.div
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 md:p-12 mb-32 relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-200/20 rounded-full blur-xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-pink-200/20 rounded-full blur-xl"></div>
          
          <div className="text-center mb-10 relative z-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">LSL in Numbers</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            {[
              { number: "15,000+", label: "LSL Users" },
              { number: "5,000+", label: "Unique Signs" },
              { number: "70+", label: "Years of History" },
              { number: "12", label: "Deaf Schools" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-all"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <p className="text-4xl font-bold text-purple-600 mb-2">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Challenges Section */}
        <motion.div
          className="mb-16"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Current Challenges & Future</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ y: -10, scale: 1.03 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 relative overflow-hidden group"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 ${challenge.bgColor} rounded-full -translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500 ease-in-out opacity-80`}
                ></div>
                <div className="relative z-10">
                  <div className={`bg-gradient-to-r ${challenge.color} p-4 rounded-xl w-fit mb-6 text-white shadow-md`}>
                    {challenge.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{challenge.title}</h3>
                  <p className="text-gray-600">{challenge.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA Section */}
        <motion.div
          className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:32px_32px]"></div>
          </div>
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-xl"></div>

          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Ready to Learn Lebanese Sign Language?</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-8">
              Join our community and start your journey to connect with the deaf community in Lebanon.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Start Learning Now
            </motion.button>
          </div>
        </motion.div>
        {/* Founder Profile Section */}
<motion.div
  className="grid md:grid-cols-2 gap-12 items-center mb-32 mt-8"
  variants={container}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, margin: "0px 0px -100px 0px" }}
>
  <motion.div variants={item} className="space-y-6">
    <h2 className="text-3xl font-bold text-gray-800">
      Meet Our Founder
    </h2>
    <div className="h-1 w-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></div>
    <p className="text-gray-600 leading-relaxed">
      Sarah El-Khoury, a passionate advocate for deaf rights and Lebanese Sign Language, founded this initiative in 2015. 
      Born to deaf parents, Sarah grew up immersed in LSL culture and has dedicated her life to preserving and promoting 
      this beautiful language.
    </p>
    <p className="text-gray-600 leading-relaxed">
      "My vision is to create bridges between the hearing and deaf communities in Lebanon through education and 
      understanding. LSL isn't just a language - it's a vibrant part of our cultural heritage that deserves recognition 
      and protection."
    </p>
  </motion.div>
  
  <motion.div 
    variants={item} 
    className="relative flex flex-col md:flex-row gap-6"
  >
    {/* Founder portrait */}
    <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white w-full md:w-1/2 aspect-square">
      <img
        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
        alt="Diala Makke portrait"
        className="w-full h-full object-cover"
      />
    </div>
    
    {/* Founder in action */}
    <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white w-full md:w-1/2 aspect-square">
      <img
        src="https://images.unsplash.com/photo-1541178735493-479c1a27ed24?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
        alt="Rasha Mostafa LSL"
        className="w-full h-full object-cover"
      />
    </div>
  </motion.div>
</motion.div>
      </div>
    </div>
  )
}

export default About