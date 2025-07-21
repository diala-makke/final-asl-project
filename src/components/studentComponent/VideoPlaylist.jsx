 import { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { Play, CheckCircle, Lock, Clock, FileText, HelpCircle } from "lucide-react";
import { videoAPI } from "../../api";

const VideoPlaylist = forwardRef((props, ref, ) => {
  const { lessonId, onVideoSelect, currentVideo, isAdmin  } = props;
    const [videos, setVideos] = useState([])
    const [loading, setLoading] = useState(true)
    const [progress, setProgress] = useState({ completed_videos: 0, total_videos: 0 })
    const [completedVideos, setCompletedVideos] = useState(new Set())


          const markVideoAsCompleted = (videoId) => {
          const updated = new Set(completedVideos)
          if (!updated.has(videoId)) {
            updated.add(videoId)
            setCompletedVideos(updated)
            saveCompletedVideos(updated)

            // Update the progress visually
            setProgress(prev => ({
              ...prev,
              completed_videos: prev.completed_videos + 1
            }))

            // Notify parent if needed
            if (typeof onVideoCompleted === 'function') {
              onVideoCompleted(videoId)
            }
          }
        }

        const refreshAll = async () => {
  setLoading(true);
  try {
    const res = await videoAPI.getVideosByLesson(lessonId);
    const lessonVideos = res.data.videos || [];
    setVideos(lessonVideos);

    const progressRes = await videoAPI.getLessonProgress(lessonId);
    setProgress(progressRes.data);

    const completedSet = new Set();
    lessonVideos.forEach((v) => {
      if (v.isCompleted) completedSet.add(v.id);
    });

    localStorage.setItem(`completed-videos-${lessonId}`, JSON.stringify([...completedSet]));
    setCompletedVideos(completedSet);
  } catch (err) {
    console.error("Error refreshing video playlist:", err);
  } finally {
    setLoading(false);
  }
};

  useImperativeHandle(ref, () => ({
  markVideoAsCompleted,
  refreshProgressOnly,
  refreshAll, 
}));

        const refreshProgressOnly = async () => {
          try {
            const progressRes = await videoAPI.getLessonProgress(lessonId);
            setProgress(progressRes.data);
          } catch (err) {
            console.error("Error refreshing progress:", err);
          }
        };

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true)

        try {
          // 1. Get videos
          const res = await videoAPI.getVideosByLesson(lessonId);
          const lessonVideos = res.data.videos || [];

          setVideos(lessonVideos)

          // 2. Get completed progress
          const progressRes = await videoAPI.getLessonProgress(lessonId)
          setProgress(progressRes.data)

          // Create a completed set (based on API flag isCompleted)
          const completedSet = new Set()
          lessonVideos.forEach((v) => {
            if (v.isCompleted) completedSet.add(v.id)
          })

          // Merge with saved (if any)
          // const savedRaw = localStorage.getItem(`completed-videos-${lessonId}`);
          //     if (savedRaw) {
          //       try {
          //         JSON.parse(savedRaw).forEach((id) => completedSet.add(id));
          //       } catch (e) {
          //         console.warn("Failed to parse localStorage progress");
          //       }
          //     }


           // Re-save to ensure consistency
          localStorage.setItem(`completed-videos-${lessonId}`, JSON.stringify([...completedSet]))
          setCompletedVideos(completedSet)
        } catch (err) {
          console.error("Error loading videos or progress", err)
        } finally {
          setLoading(false)
        }
      }

      if (lessonId) fetchData()
    }, [lessonId])

    const saveCompletedVideos = (newCompleted) => {
      localStorage.setItem(`completed-videos-${lessonId}`, JSON.stringify([...newCompleted]))
    }

    const toggleVideoCompletion = (videoId) => {
      const newCompleted = new Set(completedVideos)
      if (newCompleted.has(videoId)) {
        newCompleted.delete(videoId)
      } else {
        newCompleted.add(videoId)
      }
      setCompletedVideos(newCompleted)
      saveCompletedVideos(newCompleted)
    }

    const getVideoIcon = (type) => {
      switch (type) {
        case "practice": return <FileText className="w-4 h-4" />
        case "quiz": return <HelpCircle className="w-4 h-4" />
        default: return <Play className="w-4 h-4" />
      }
    }

    const getVideoTypeColor = (type) => {
      switch (type) {
        case "practice": return "text-green-600"
        case "quiz": return "text-purple-600"
        default: return "text-blue-600"
      }
    }

    if (loading) {
      return <div className="p-4 text-center text-gray-500">Loading playlist...</div>
    }

    return (
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Lesson Videos</h3>

          {/* Progress bar */}
                    
            {!isAdmin && (
              <div className="mt-2">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>
                    {progress.completed_videos} of {progress.total_videos} videos completed
                  </span>
                  <span>
                    {progress.total_videos > 0
                      ? `${Math.round((progress.completed_videos / progress.total_videos) * 100)}%`
                      : '0%'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="bg-orange-500 h-2 rounded-full transition-all"
                    style={{
                      width: `${
                        progress.total_videos > 0
                          ? (progress.completed_videos / progress.total_videos) * 100
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            )}


          <p className="text-sm text-gray-600 mt-1">{videos.length} videos</p>
        </div>

        <div className="divide-y">
          {videos.map((video, index) => {
            const isCompleted = completedVideos.has(video.id)
            const isCurrent = currentVideo?.id === video.id

            return (
              <div
                key={video.id}
                className={`flex items-center p-3 border-l-4 ${
                  isCurrent ? "border-orange-500 bg-orange-50" : "border-transparent hover:bg-gray-50"
                } transition-colors`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  {/* Checkbox */}
                 
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-500 w-6">{index + 1}</span>
                  {!isAdmin && (
                    <button
                      onClick={() => toggleVideoCompletion(video.id)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        isCompleted
                          ? "bg-green-500 border-green-500 text-white"
                          : "border-gray-300 hover:border-green-400"
                      }`}
                    >
                      {isCompleted && <CheckCircle className="w-3 h-3" />}
                    </button>
                  )}
                </div>

                
                  {/* Icon */}
                  <div className={`${getVideoTypeColor(video.type)}`}>
                    {getVideoIcon(video.type)}
                  </div>

                  {/* Title + duration */}
                  <button
                    onClick={() => !video.isLocked && onVideoSelect(video)}
                    disabled={video.isLocked}
                    className={`flex-1 text-left ${
                      video.isLocked
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${isCurrent ? "font-medium" : ""}`}>
                        {video.title}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {video.duration_minutes}:00
                        </span>
                        {video.isLocked && <Lock className="w-4 h-4 text-gray-400" />}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  });

  export default VideoPlaylist;
