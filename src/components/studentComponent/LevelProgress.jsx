const LevelProgress = ({ currentLevel, levels, progress }) => {
  // Find the index of current level
  const currentIndex = levels.findIndex(l => l.id === currentLevel.id)
  const visibleLevels = levels.slice(
    Math.max(0, currentIndex - 1),
    Math.min(levels.length, currentIndex + 4)
  )

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="font-bold text-lg text-purple-800 mb-4">Your Learning Path</h3>
      <div className="space-y-4">
        {visibleLevels.map((level, index) => {
          const isCurrent = level.id === currentLevel.id
          const isLocked = index > visibleLevels.findIndex(l => l.id === currentLevel.id)
          const levelProgress = progress.find(p => p.level_id === level.id) || { progress: 0 }

          return (
            <div key={level.id} className={`flex items-center p-3 rounded-lg ${isCurrent ? 'bg-purple-50 border border-purple-200' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 
                ${isCurrent ? 'bg-purple-600 text-white' : 
                  isLocked ? 'bg-gray-200 text-gray-500' : 'bg-green-100 text-green-600'}`}>
                {isLocked ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                ) : (
                  <span>{level.order}</span>
                )}
              </div>
              <div className="flex-1">
                <h4 className={`font-medium ${isCurrent ? 'text-purple-900' : 'text-gray-700'}`}>
                  {level.name}
                  {isCurrent && <span className="ml-2 text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Current</span>}
                </h4>
                {!isLocked && (
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-purple-600 h-2 rounded-full" 
                      style={{ width: `${levelProgress.progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default LevelProgress