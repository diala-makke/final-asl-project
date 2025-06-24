import { Calendar, MapPin, Users, MessageCircle } from "lucide-react"

const Community = () => {
  const events = [
    {
      id: 1,
      title: "LSL Beginner Workshop",
      date: "June 25, 2023",
      location: "Beirut Digital District",
      description: "A hands-on workshop for beginners to learn the basics of Lebanese Sign Language.",
    },
    {
      id: 2,
      title: "Deaf Culture Awareness Day",
      date: "July 10, 2023",
      location: "American University of Beirut",
      description: "A celebration of deaf culture featuring art, performances, and educational sessions.",
    },
    {
      id: 3,
      title: "LSL Conversation Practice",
      date: "Weekly - Thursdays",
      location: "Online via Zoom",
      description: "Regular practice sessions for intermediate learners to improve their conversational skills.",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Join Our Community</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Connect with learners, teachers, and native signers of Lebanese Sign Language
        </p>
      </div>

      {/* Community Groups */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-purple-800 mb-6">Community Groups</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-40 bg-teal-600 flex items-center justify-center">
              <Users className="h-16 w-16 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Beginners Circle</h3>
              <p className="text-gray-600 mb-4">
                A supportive group for those just starting their LSL journey. Weekly online meetings and learning
                resources.
              </p>
              <button className="text-teal-600 font-medium hover:text-teal-800 transition-colors">Join Group →</button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-40 bg-emerald-600 flex items-center justify-center">
              <MessageCircle className="h-16 w-16 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Conversation Partners</h3>
              <p className="text-gray-600 mb-4">
                Connect with a native LSL signer for one-on-one conversation practice and cultural exchange.
              </p>
              <button className="text-teal-600 font-medium hover:text-teal-800 transition-colors">
                Find a Partner →
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-40 bg-cyan-600 flex items-center justify-center">
              <Calendar className="h-16 w-16 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Events & Meetups</h3>
              <p className="text-gray-600 mb-4">
                Join in-person and virtual events to practice LSL and connect with the deaf community.
              </p>
              <button className="text-teal-600 font-medium hover:text-teal-800 transition-colors">
                See Calendar →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Events</h2>
        <div className="space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="md:flex">
                <div className="md:w-1/4 bg-gray-50 p-6 flex flex-col justify-center items-center border-r border-gray-100">
                  <Calendar className="h-8 w-8 text-teal-600 mb-2" />
                  <p className="text-gray-800 font-medium text-center">{event.date}</p>
                  <div className="flex items-center mt-2">
                    <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                    <p className="text-gray-500 text-sm">{event.location}</p>
                  </div>
                </div>
                <div className="md:w-3/4 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="flex space-x-4">
                    <button className="bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">
                      Register
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Get Involved */}
      <section className="bg-teal-50 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Get Involved</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Volunteer Opportunities</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="bg-teal-100 p-1 rounded-full mr-3 mt-1">
                  <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                </div>
                <p className="text-gray-600">Become a teaching assistant in our beginner workshops</p>
              </li>
              <li className="flex items-start">
                <div className="bg-teal-100 p-1 rounded-full mr-3 mt-1">
                  <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                </div>
                <p className="text-gray-600">Help create educational content and resources</p>
              </li>
              <li className="flex items-start">
                <div className="bg-teal-100 p-1 rounded-full mr-3 mt-1">
                  <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                </div>
                <p className="text-gray-600">Assist with event organization and community outreach</p>
              </li>
              <li className="flex items-start">
                <div className="bg-teal-100 p-1 rounded-full mr-3 mt-1">
                  <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                </div>
                <p className="text-gray-600">Provide technical support for our online platforms</p>
              </li>
            </ul>
            <button className="mt-6 bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">
              Volunteer With Us
            </button>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Support Our Mission</h3>
            <p className="text-gray-600 mb-4">
              Your contribution helps us create more resources, organize events, and make LSL education accessible to
              everyone in Lebanon.
            </p>
            <div className="bg-white p-6 rounded-lg">
              <div className="flex justify-between mb-4">
                <button className="bg-gray-100 px-4 py-2 rounded font-medium hover:bg-gray-200 transition-colors">
                  $10
                </button>
                <button className="bg-gray-100 px-4 py-2 rounded font-medium hover:bg-gray-200 transition-colors">
                  $25
                </button>
                <button className="bg-teal-50 border border-teal-600 text-teal-600 px-4 py-2 rounded font-medium">
                  $50
                </button>
                <button className="bg-gray-100 px-4 py-2 rounded font-medium hover:bg-gray-200 transition-colors">
                  $100
                </button>
                <button className="bg-gray-100 px-4 py-2 rounded font-medium hover:bg-gray-200 transition-colors">
                  Other
                </button>
              </div>
              <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors">
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Community
