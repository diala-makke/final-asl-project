
import { useState, useEffect, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Search,
  ChevronDown,
  ChevronUp,
  Pin,
  Calendar,
  User,
  Tag,
  Clock,
  AlertCircle,
  Info,
  CheckCircle,
  Megaphone,
  Trash,
  Edit,
} from "lucide-react";
import { announcementAPI } from "../../api"; // Adjust path if needed
import { AuthContext } from "../../context/AuthContext";

const AnnouncementComponent = ({ userRole = "student" }) => {


const { user, token } = useContext(AuthContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [readAnnouncements, setReadAnnouncements] = useState(new Set());
  const [announcements, setAnnouncements] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const tabs = [
    { id: "all", label: "All", count: announcements.length },
  ];

  
useEffect(() => {
  if (!user || !token) {
    console.error("🚫 User not authenticated or token missing.");
  } else {
    console.log("✅ Authenticated user:", user);
  }
}, [user, token]);

useEffect(() => {
  const fetchAnnouncements = async () => {
    try {
      console.log("🔄 Fetching announcements for meeting...");
      const meetingId = 1; // replace with dynamic or remove if backend doesn't need it
      const response = await announcementAPI.getByMeeting(meetingId);
      console.log("📥 Announcements received:", response.data.announcements);
      setAnnouncements(response.data.announcements);
    } catch (err) {
      console.error("❌ Failed to fetch announcements:", err);
      if (err.response) {
        console.error("📡 Server response:", err.response.data);
      } else if (err.request) {
        console.error("📭 No response received:", err.request);
      } else {
        console.error("🔍 Request setup error:", err.message);
      }
    }
  };
  fetchAnnouncements();
}, []);



const createAnnouncement = async (message) => {
  try {
    console.log("📤 Creating announcement:", message);
    const response = await announcementAPI.create({ message });
    console.log("✅ Announcement created:", response.data.announcement);
    setAnnouncements((prev) => [...prev, response.data.announcement]);
  } catch (err) {
    console.error("❌ Error creating announcement:", err);
    if (err.response) {
      console.error("📡 Server response:", err.response.data);
    } else if (err.request) {
      console.error("📭 No response received:", err.request);
    } else {
      console.error("🔍 Error setting up request:", err.message);
    }
  }
};



const updateAnnouncement = async (id, updatedMessage) => {
  try {
    console.log(`🛠 Updating announcement ${id} with:`, updatedMessage);
    const response = await announcementAPI.update(id, {
      message: updatedMessage,
    });
    console.log("✅ Updated:", response.data.announcement);
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? response.data.announcement : a))
    );
  } catch (err) {
    console.error(`❌ Error updating announcement ${id}:`, err);
    if (err.response) {
      console.error("📡 Server response:", err.response.data);
    } else if (err.request) {
      console.error("📭 No response received:", err.request);
    } else {
      console.error("🔍 Request setup error:", err.message);
    }
  }
};


 const deleteAnnouncement = async (id) => {
  try {
    console.log(`🗑 Deleting announcement with ID: ${id}`);
    await announcementAPI.delete(id);
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    console.log("✅ Deleted announcement:", id);
  } catch (err) {
    console.error(`❌ Error deleting announcement ${id}:`, err);
    if (err.response) {
      console.error("📡 Server response:", err.response.data);
    } else if (err.request) {
      console.error("📭 No response received:", err.request);
    } else {
      console.error("🔍 Request setup error:", err.message);
    }
  }
};


  const filteredAnnouncements = announcements.filter((announcement) => {
    return announcement.message
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
  });

  const sortedAnnouncements = filteredAnnouncements.sort((a, b) => {
    return new Date(b.created_at) - new Date(a.created_at);
  });

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
      setReadAnnouncements((prev) => new Set([...prev, id]));
    }
    setExpandedCards(newExpanded);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-purple-600" /> Announcements
          </h1>
        </div>

        {userRole !== "student" && (
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? "Edit Announcement" : "Create Announcement"}
            </h2>
            <textarea
              className="w-full border rounded p-3 mb-4"
              rows={4}
              placeholder="Write your announcement message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                onClick={async () => {
                  if (!newMessage.trim()) return;
                  if (editingId) {
                    await updateAnnouncement(editingId, newMessage);
                    setEditingId(null);
                  } else {
                    await createAnnouncement(newMessage);
                  }
                  setNewMessage("");
                }}
              >
                {editingId ? "Update" : "Post"}
              </button>
              {editingId && (
                <button
                  className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                  onClick={() => {
                    setEditingId(null);
                    setNewMessage("");
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mb-6">
          <input
            type="text"
            className="w-full border px-4 py-3 rounded-xl"
            placeholder="Search announcements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <AnimatePresence>
          {sortedAnnouncements.map((announcement) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium mb-1">{announcement.message}</p>
                  <p className="text-sm text-gray-500">
                    Posted on {formatDate(announcement.created_at)}
                  </p>
                </div>
                {userRole !== "student" && (
                  <div className="flex gap-2">
                    <button
                      className="text-sm text-blue-600 hover:underline"
                      onClick={() => {
                        setEditingId(announcement.id);
                        setNewMessage(announcement.message);
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      className="text-sm text-red-600 hover:underline"
                      onClick={() => deleteAnnouncement(announcement.id)}
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnnouncementComponent;
