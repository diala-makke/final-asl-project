import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/common/Navbar"
import Home from "./pages/homepages/Home"
import About from "./pages/homepages/About"
import Learn from "./pages/homepages/Learn"
import Community from "./pages/homepages/Community"
import Footer from "./components/common/Footer"
import Signup from "./pages/homepages/Signup"
import Login from "./pages/homepages/Login"

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/community" element={<Community />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
