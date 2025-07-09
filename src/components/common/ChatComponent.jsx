"use client"

import { useState, useEffect, useRef } from "react"
 // eslint-disable-next-line no-unused-vars
    import { AnimatePresence, motion } from "framer-motion"
    
import {
  MessageCircle,
  Send,
  Plus,
  Paperclip,
  Search,
  MoreVertical,
  Phone,
  VideoIcon,
  X,
  Check,
  CheckCheck,
} from "lucide-react"

const ChatComponent = ({ userType = "student" }) => {
  const [chats, setChats] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [showNewChatModal, setShowNewChatModal] = useState(false)
  const [availableUsers, setAvailableUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [showMediaPreview, setShowMediaPreview] = useState(false)
  const [previewMedia, setPreviewMedia] = useState(null)
  const [mediaCaption, setMediaCaption] = useState("")
  const [showImageViewer, setShowImageViewer] = useState(false)
  const [viewerImage, setViewerImage] = useState(null)
  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)

  // Mock data for demonstration
  const mockChats = [
    {
      id: 1,
      participant: {
        id: 2,
        name: "Dr. Sarah Ahmad",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "instructor",
        online: true,
      },
      lastMessage: {
        content: "Great progress on your sign language practice!",
        timestamp: new Date(),
        isRead: false,
      },
      unreadCount: 2,
    },
    {
      id: 2,
      participant: {
        id: 3,
        name: "Ahmad Hassan",
        avatar: "/placeholder.svg?height=40&width=40",
        role: "student",
        online: false,
      },
      lastMessage: {
        content: "Thank you for the feedback on my assignment",
        timestamp: new Date(Date.now() - 86400000), // Yesterday
        isRead: true,
      },
      unreadCount: 0,
    },
  ]

  const mockMessages = [
    {
      id: 1,
      senderId: 2,
      receiverId: 1,
      content: "Hello! How are you doing with the current lesson?",
      type: "text",
      timestamp: new Date(Date.now() - 3600000),
      isRead: true,
    },
    {
      id: 2,
      senderId: 1,
      receiverId: 2,
      content: "I'm doing well! I have a question about the hand positions in lesson 3.",
      type: "text",
      timestamp: new Date(Date.now() - 3000000),
      isRead: true,
    },
    {
      id: 3,
      senderId: 2,
      receiverId: 1,
      content: "/uploaded-image-example.png",
      type: "image",
      timestamp: new Date(Date.now() - 1800000),
      isRead: true,
    },
    {
      id: 4,
      senderId: 2,
      receiverId: 1,
      content: "Here's a visual guide for the hand positions. Practice these slowly.",
      type: "text",
      timestamp: new Date(Date.now() - 1800000),
      isRead: false,
    },
  ]

  useEffect(() => {
    loadChats()
    loadAvailableUsers()
  }, [])

  useEffect(() => {
    if (selectedChat) {
      loadMessages(selectedChat.id)
    }
  }, [selectedChat])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadChats = async () => {
    try {
      setChats(mockChats)
      setLoading(false)
    } catch (error) {
      console.error("Error loading chats:", error)
      setChats(mockChats)
      setLoading(false)
    }
  }

  const loadMessages = async (chatId) => {
    try {
      setMessages(mockMessages)
    } catch (error) {
      console.error("Error loading messages:", error)
      setMessages(mockMessages)
    }
  }

  const loadAvailableUsers = async () => {
    try {
      const mockUsers = [
        { id: 4, name: "Dr. Layla Khoury", avatar: "/placeholder.svg?height=40&width=40", role: "instructor" },
        { id: 5, name: "Omar Salim", avatar: "/placeholder.svg?height=40&width=40", role: "student" },
      ]
      setAvailableUsers(mockUsers)
    } catch (error) {
      console.error("Error loading available users:", error)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return

    const newMsg = {
      id: Date.now(),
      senderId: 1,
      receiverId: selectedChat.participant.id,
      content: newMessage,
      type: "text",
      timestamp: new Date(),
      isRead: false,
    }

    setMessages((prev) => [...prev, newMsg])
    setNewMessage("")

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat.id
          ? { ...chat, lastMessage: { content: newMessage, timestamp: new Date(), isRead: false } }
          : chat,
      ),
    )
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (!file || !selectedChat) return

    // Validate file type
    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
      alert("Please select an image or video file")
      return
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB")
      return
    }

    console.log("Processing file:", file.name, file.type, file.size)

    const reader = new FileReader()

    reader.onload = (e) => {
      const result = e.target.result
      console.log("File read successfully, data URL length:", result?.length)

      if (result) {
        const fileType = file.type.startsWith("image/") ? "image" : "video"

        setPreviewMedia({
          file,
          url: result,
          type: fileType,
          name: file.name,
          size: file.size,
        })
        setShowMediaPreview(true)
        setMediaCaption("")
      } else {
        console.error("FileReader result is null")
        alert("Failed to read file. Please try again.")
      }
    }

    reader.onerror = (error) => {
      console.error("FileReader error:", error)
      alert("Error reading file. Please try again.")
    }

    reader.onabort = () => {
      console.error("FileReader was aborted")
      alert("File reading was cancelled. Please try again.")
    }

    try {
      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Error starting file read:", error)
      alert("Error processing file. Please try again.")
    }

    // Reset the input
    if (event.target) {
      event.target.value = ""
    }
  }

  const sendMediaMessage = async () => {
    if (!previewMedia || !selectedChat) return

    const newMsg = {
      id: Date.now(),
      senderId: 1,
      receiverId: selectedChat.participant.id,
      content: previewMedia.url,
      type: previewMedia.type,
      caption: mediaCaption,
      fileName: previewMedia.name,
      timestamp: new Date(),
      isRead: false,
    }

    setMessages((prev) => [...prev, newMsg])

    // Close preview modal
    setShowMediaPreview(false)
    setPreviewMedia(null)
    setMediaCaption("")

    // Update last message in chat list
    const lastMessageContent = mediaCaption || `${previewMedia.type === "image" ? "📷 Photo" : "🎥 Video"}`
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat.id
          ? { ...chat, lastMessage: { content: lastMessageContent, timestamp: new Date(), isRead: false } }
          : chat,
      ),
    )
  }

  const createNewChat = async (userId) => {
    try {
      const user = availableUsers.find((u) => u.id === userId)
      const newChat = {
        id: Date.now(),
        participant: user,
        lastMessage: null,
        unreadCount: 0,
      }

      setChats((prev) => [newChat, ...prev])
      setSelectedChat(newChat)
      setShowNewChatModal(false)
    } catch (error) {
      console.error("Error creating chat:", error)
    }
  }

  const formatTime = (timestamp) => {
    const now = new Date()
    const messageDate = new Date(timestamp)
    const diffInHours = (now - messageDate) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return messageDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (diffInHours < 24) {
      return messageDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (diffInHours < 48) {
      return "Yesterday"
    } else if (diffInHours < 168) {
      return messageDate.toLocaleDateString([], { weekday: "long" })
    } else {
      return messageDate.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const openImageViewer = (imageUrl, caption = "") => {
    setViewerImage({ url: imageUrl, caption })
    setShowImageViewer(true)
  }

  const filteredChats = chats.filter((chat) => chat.participant.name.toLowerCase().includes(searchTerm.toLowerCase()))

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)] bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-50">
      {/* Chat List Sidebar */}
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Chats</h1>
            <button
              onClick={() => setShowNewChatModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-full hover:shadow-lg transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map((chat) => (
            <motion.div
              key={chat.id}
              whileHover={{ backgroundColor: "#f9fafb" }}
              onClick={() => setSelectedChat(chat)}
              className={`p-4 cursor-pointer border-b border-gray-100 ${
                selectedChat?.id === chat.id ? "bg-purple-50 border-l-4 border-l-purple-600" : ""
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={chat.participant.avatar || "/placeholder.svg"}
                    alt={chat.participant.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {chat.participant.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800 truncate">{chat.participant.name}</h3>
                    <span className="text-xs text-gray-500">
                      {chat.lastMessage && formatTime(chat.lastMessage.timestamp)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">
                      {chat.lastMessage?.content || "Start a conversation..."}
                    </p>
                    {chat.unreadCount > 0 && (
                      <span className="bg-purple-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={selectedChat.participant.avatar || "/placeholder.svg"}
                    alt={selectedChat.participant.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="font-semibold text-gray-800">{selectedChat.participant.name}</h2>
                    <p className="text-sm text-gray-500">{selectedChat.participant.online ? "Online" : "Offline"}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                    <VideoIcon className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.senderId === 1 ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md ${
                        message.senderId === 1
                          ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                          : "bg-white border border-gray-200"
                      } rounded-lg shadow-sm overflow-hidden`}
                    >
                      {message.type === "text" && (
                        <div className="p-3">
                          <p className="text-sm">{message.content}</p>
                        </div>
                      )}

                      {message.type === "image" && (
                        <div className="relative">
                          <div className="relative">
                            <img
                              src={message.content || "/placeholder.svg"}
                              alt="Shared image"
                              className="w-full h-auto max-h-80 object-cover cursor-pointer hover:opacity-90 transition-opacity rounded-lg"
                              onClick={() => openImageViewer(message.content, message.caption)}
                              onLoad={(e) => {
                                console.log("Message image loaded successfully")
                                e.target.style.display = "block"
                                // Hide loading placeholder
                                const placeholder = e.target.parentNode.querySelector(".image-placeholder")
                                if (placeholder) placeholder.style.display = "none"
                              }}
                              onError={(e) => {
                                console.error(
                                  "Message image failed to load:",
                                  message.content?.substring(0, 100) + "...",
                                )
                                e.target.style.display = "none"
                                // Show error placeholder
                                const placeholder = e.target.parentNode.querySelector(".image-placeholder")
                                if (placeholder) {
                                  placeholder.style.display = "flex"
                                  placeholder.innerHTML = `
                                    <div class="text-center text-gray-500">
                                      <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                      </svg>
                                      <p class="text-sm">Click to view image</p>
                                    </div>
                                  `
                                }
                              }}
                              style={{ display: "none" }}
                            />
                            {/* Loading/Error placeholder */}
                            <div className="image-placeholder w-full h-32 bg-gray-200 flex items-center justify-center cursor-pointer rounded-lg">
                              <div className="text-center text-gray-500">
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400 mx-auto mb-2"></div>
                                <p className="text-sm">Loading image...</p>
                              </div>
                            </div>
                          </div>
                          {message.caption && (
                            <div className="p-3">
                              <p className="text-sm">{message.caption}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {message.type === "video" && (
                        <div className="relative">
                          <video
                            src={message.content}
                            controls
                            className="w-full h-auto max-h-80 object-cover"
                            onError={(e) => {
                              console.error("Video failed to load:", message.content)
                              e.target.style.display = "none"
                              if (e.target.nextSibling) {
                                e.target.nextSibling.style.display = "flex"
                              }
                            }}
                          />
                          <div
                            className="hidden w-full h-32 bg-gray-200 items-center justify-center"
                            style={{ display: "none" }}
                          >
                            <div className="text-center text-gray-500">
                              <VideoIcon className="w-8 h-8 mx-auto mb-2" />
                              <p className="text-sm">Video not available</p>
                            </div>
                          </div>
                          {message.caption && (
                            <div className="p-3">
                              <p className="text-sm">{message.caption}</p>
                            </div>
                          )}
                        </div>
                      )}

                      <div
                        className={`px-3 pb-2 flex items-center justify-between text-xs ${
                          message.senderId === 1 ? "text-purple-100" : "text-gray-500"
                        }`}
                      >
                        <span>{formatTime(message.timestamp)}</span>
                        {message.senderId === 1 && (
                          <div className="flex items-center space-x-1">
                            {message.isRead ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Paperclip className="w-5 h-5" />
                </button>

                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-full hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,.jpg,.jpeg,.png,.gif,.bmp,.webp,.svg"
                onChange={handleFileUpload}
                className="hidden"
                multiple={false}
              />
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a chat from the sidebar to start messaging</p>
            </div>
          </div>
        )}
      </div>

      {/* Image Viewer Modal */}
      <AnimatePresence>
        {showImageViewer && viewerImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50"
            onClick={() => setShowImageViewer(false)}
          >
            <div className="relative max-w-full max-h-full p-4">
              <button
                onClick={() => setShowImageViewer(false)}
                className="absolute top-4 right-4 text-white hover:bg-white/10 rounded-full p-2 transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <img
                src={viewerImage.url || "/placeholder.svg"}
                alt="Full size view"
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />

              {viewerImage.caption && (
                <div className="absolute bottom-4 left-4 right-4 bg-black/50 text-white p-4 rounded-lg">
                  <p className="text-sm text-center">{viewerImage.caption}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Media Preview Modal (for uploading) */}
      <AnimatePresence>
        {showMediaPreview && previewMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50"
          >
            <div className="w-full h-full flex flex-col max-w-4xl mx-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-4 text-white">
                <button
                  onClick={() => {
                    setShowMediaPreview(false)
                    setPreviewMedia(null)
                    setMediaCaption("")
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-white/70">{previewMedia.name}</span>
                </div>
              </div>

              {/* Media Preview */}
              <div className="flex-1 flex items-center justify-center p-4">
                {previewMedia.type === "image" ? (
                  <div className="relative max-w-full max-h-full flex items-center justify-center">
                    <img
                      src={previewMedia.url || "/placeholder.svg"}
                      alt="Preview"
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      style={{
                        maxHeight: "calc(100vh - 200px)",
                        maxWidth: "calc(100vw - 32px)",
                          opacity: "0",
                        transition: "opacity 0.3s ease-in-out",
                      }}
                      onLoad={(e) => {
                        console.log("Preview image loaded successfully")
                        e.target.style.opacity = "1"
                      }}
                      onError={(e) => {
                        console.error("Preview image failed to load")
                        console.error("Image src:", previewMedia.url?.substring(0, 100) + "...")
                      }}
                    
                    />
                    {/* Loading indicator */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                    </div>
                  </div>
                ) : (
                  <div className="relative max-w-full max-h-full">
                    <video
                      src={previewMedia.url}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      style={{
                        maxHeight: "calc(100vh - 200px)",
                        maxWidth: "calc(100vw - 32px)",
                      }}
                      controls
                      onLoadedData={() => console.log("Preview video loaded successfully")}
                      onError={(e) => {
                        console.error("Preview video failed to load")
                        console.error("Video src:", previewMedia.url?.substring(0, 100) + "...")
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Caption and Send */}
              <div className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10">
                <div className="flex items-center space-x-3 max-w-4xl mx-auto">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={mediaCaption}
                      onChange={(e) => setMediaCaption(e.target.value)}
                      placeholder="Add a caption..."
                      className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/70 border border-white/20 rounded-full focus:ring-2 focus:ring-white/30 focus:border-transparent backdrop-blur-sm"
                    />
                  </div>
                  <button
                    onClick={sendMediaMessage}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-full hover:shadow-lg transition-all duration-200 flex-shrink-0"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* New Chat Modal */}
      <AnimatePresence>
        {showNewChatModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowNewChatModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg p-6 w-96 max-h-96 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">New Chat</h3>
                <button onClick={() => setShowNewChatModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                {availableUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => createNewChat(user.id)}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                  >
                    <img
                      src={user.avatar || "/placeholder.svg"}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-medium text-gray-800">{user.name}</h4>
                      <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ChatComponent
