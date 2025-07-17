"use client"

import { CheckCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

const PaymentSuccess = () => {
  const navigate = useNavigate()

  useEffect(() => {
    // Scroll to top when loaded
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <CheckCircle className="text-green-500 w-12 h-12 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your access to the level has been unlocked.
        </p>
        <button
          onClick={() => navigate("/student/levels")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
        >
          Go to My Levels
        </button>
      </div>
    </div>
  )
}

export default PaymentSuccess
