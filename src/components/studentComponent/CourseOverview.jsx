"use client"

import { useState } from "react"

import { Clock, Users, Award, BookOpen, CheckCircle, Calendar } from "lucide-react"

const CourseOverview = ({ courseId }) => {
  // Mock course data
  const courseData = {
    description:
      "Master Lebanese Sign Language from basics to advanced conversation. This comprehensive course covers alphabet, numbers, common phrases, cultural context, and practical communication skills used in the Lebanese deaf community.",
    learningOutcomes: [
      "Master the Lebanese Sign Language alphabet and number system",
      "Communicate basic needs, greetings, and everyday conversations",
      "Understand Lebanese deaf culture and community practices",
      "Build vocabulary for family, work, and social situations",
      "Develop fluency in LSL grammar and sentence structure",
      "Practice with real-world scenarios and role-playing exercises",
    ],
    requirements: [
      "No prior sign language experience required",
      "Willingness to practice hand movements and facial expressions",
      "Access to a computer or mobile device with camera (recommended for practice)",
      "Dedication to practice 15-30 minutes daily",
    ],
    courseContent: [
      {
        section: "Introduction to LSL",
        lessons: 8,
        duration: "1h 30m",
        topics: ["History of LSL", "Basic hand shapes", "Finger spelling", "Numbers 1-100"],
      },
      {
        section: "Basic Communication",
        lessons: 12,
        duration: "2h 15m",
        topics: ["Greetings", "Family members", "Colors", "Days and months", "Basic questions"],
      },
      {
        section: "Everyday Conversations",
        lessons: 15,
        duration: "2h 45m",
        topics: ["Shopping", "Directions", "Food and drinks", "Emotions", "Time expressions"],
      },
      {
        section: "Advanced Topics",
        lessons: 10,
        duration: "2h 00m",
        topics: ["Complex sentences", "Storytelling", "Professional vocabulary", "Cultural nuances"],
      },
    ],
    instructor: {
      name: "Dr. Ahmad Khalil",
      title: "Professor of Deaf Studies",
      experience: "15+ years",
      students: "50,000+",
      bio: "Dr. Khalil is a leading expert in Lebanese Sign Language with over 15 years of experience in deaf education. He has authored several books on LSL and is actively involved in the Lebanese deaf community.",
    },
    features: [
      "45 comprehensive video lessons",
      "Interactive practice exercises",
      "Downloadable resources and guides",
      "Community discussion forum",
      "Mobile-friendly learning platform",
      "Certificate of completion",
      "Lifetime access to course materials",
      "Regular content updates",
    ],
    schedule: {
      beginner: "2-3 hours per week for 6 weeks",
      intermediate: "3-4 hours per week for 4 weeks",
      intensive: "1-2 hours daily for 2 weeks",
    },
  }

  const [selectedSchedule, setSelectedSchedule] = useState("beginner")

  return (
    <div className="space-y-8">
      {/* Course Description */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">About This Course</h3>
        <p className="text-gray-700 leading-relaxed">{courseData.description}</p>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 text-center">
          <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-blue-600">45</div>
          <div className="text-sm text-gray-600">Lessons</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4 text-center">
          <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-600">8.5h</div>
          <div className="text-sm text-gray-600">Duration</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 text-center">
          <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-purple-600">1.2k</div>
          <div className="text-sm text-gray-600">Students</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-4 text-center">
          <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-yellow-600">4.7</div>
          <div className="text-sm text-gray-600">Rating</div>
        </div>
      </div>

      {/* Learning Outcomes */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">What You'll Learn</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {courseData.learningOutcomes.map((outcome, index) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Course Content */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Course Content</h3>
        <div className="space-y-4">
          {courseData.courseContent.map((section, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{section.section}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{section.lessons} lessons</span>
                  <span>{section.duration}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {section.topics.map((topic, topicIndex) => (
                  <span key={topicIndex} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Schedule */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Choose Your Learning Pace</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {Object.entries(courseData.schedule).map(([pace, schedule]) => (
            <button
              key={pace}
              onClick={() => setSelectedSchedule(pace)}
              className={`p-4 rounded-lg border-2 transition-colors text-left ${
                selectedSchedule === pace ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900 capitalize">{pace}</span>
              </div>
              <p className="text-sm text-gray-600">{schedule}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Requirements */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h3>
        <ul className="space-y-2">
          {courseData.requirements.map((requirement, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0 mt-2"></div>
              <span className="text-gray-700">{requirement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Course Features */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Course Features</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {courseData.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Instructor Info */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Instructor</h3>
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-bold text-xl">{courseData.instructor.name.charAt(0)}</span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">{courseData.instructor.name}</h4>
            <p className="text-blue-600 font-medium mb-2">{courseData.instructor.title}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <span>{courseData.instructor.experience} experience</span>
              <span>{courseData.instructor.students} students taught</span>
            </div>
            <p className="text-gray-700">{courseData.instructor.bio}</p>
          </div>
        </div>
      </div>

      {/* Certificate Info */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
        <div className="flex items-center gap-4">
          <Award className="w-12 h-12 text-purple-600" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Certificate of Completion</h3>
            <p className="text-gray-700">
              Earn a certificate upon successful completion of all course modules and assessments.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseOverview
