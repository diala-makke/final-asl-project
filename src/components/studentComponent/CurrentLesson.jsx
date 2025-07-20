const CurrentLesson = ({ lesson, course, nextLessons }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="font-bold text-lg text-purple-800 mb-4">Continue Learning</h3>
      <div className="mb-6">
        <div className="flex items-start">
          <div className="bg-purple-100 p-3 rounded-lg mr-4">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
            </svg>
          </div>
          <div>
            <p className="text-sm text-purple-600">{course.title}</p>
            <h4 className="font-bold text-lg">{lesson.title}</h4>
            <button className="mt-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Continue
            </button>
          </div>
        </div>
      </div>

      <h4 className="font-medium text-gray-700 mb-3">Upcoming Lessons</h4>
      <div className="space-y-3">
        {nextLessons.map((chapter, index) => (
          <div key={chapter.id} className={`flex items-center p-3 rounded-lg ${chapter.current ? 'bg-purple-50' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 
              ${chapter.current ? 'bg-purple-600 text-white' : 
                chapter.locked ? 'bg-gray-200 text-gray-500' : 'bg-green-100 text-green-600'}`}>
              {chapter.locked ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <div>
              <p className={`text-sm ${chapter.locked ? 'text-gray-500' : 'text-gray-700'}`}>{chapter.title}</p>
              <p className="text-xs text-gray-400">{chapter.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CurrentLesson