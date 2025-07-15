"use client"

import { useEffect, useState, useContext } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import PaymentPage from "../components/common/PaymentPage"

const Payment = () => {
  const { user, loading } = useContext(AuthContext)
  const [showPaymentModal, setShowPaymentModal] = useState(true)
const [searchParams] = useSearchParams()
  const navigate = useNavigate()

 const levelId = parseInt(searchParams.get("level")) || null

  useEffect(() => {
    // Redirect if not logged in or level ID is missing
    if (!loading && (!user || !levelId)) {
      alert("You're not authorized or missing level ID.")
      navigate("/student/dashboard") // or home
    }
  }, [user, loading, levelId, navigate])

  useEffect(() => {
  if (!loading && !user) {
    alert("You must be logged in to continue.");
    navigate("/login"); // redirect to a real login page
  }
}, [user, loading]);


  const handlePaymentSuccess = () => {
    alert("Payment was successful! Thank you for your purchase.")
    setShowPaymentModal(false)
    navigate("/student/levels") // Or anywhere you want
  }

  const handleClosePayment = () => {
    setShowPaymentModal(false)
    navigate("/student/levels")
  }

  if (loading || !user || !levelId) return null

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {showPaymentModal ? (
        <PaymentPage
          levelId={levelId}
          amount={119.88} // Optional: you can fetch level info by ID later
          productName={`Level ${levelId} - LSL Connect Premium`}
          isYearly={false}
          userEmail={user.email}
          onClose={handleClosePayment}
          onPaymentSuccess={handlePaymentSuccess}
        />
      ) : (
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Payment Flow Completed</h2>
          <p className="text-gray-600 mb-6">You can now close this page or navigate back to your dashboard.</p>
          <button
            onClick={() => setShowPaymentModal(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Open Payment Again
          </button>
        </div>
      )}
    </div>
  )
}

export default Payment
