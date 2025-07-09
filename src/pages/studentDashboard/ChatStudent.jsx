import ChatComponent from "../../components/common/ChatComponent"
import NavbarStudent from "../../components/studentComponent/NavbarStudent"

const ChatStudent = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarStudent />
      <div className="pt-16">
        <ChatComponent userType="student" />
      </div>
    </div>
  )
}

export default ChatStudent
