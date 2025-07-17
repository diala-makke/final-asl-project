"use client"

import { useEffect, useState, useContext } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import PaymentPage from "../components/common/PaymentPage"
import { levelAPI } from "../api"


const Payment = () => {
const { user, loading } = useContext(AuthContext)
  const [showPaymentModal, setShowPaymentModal] = useState(true)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [levelDetails, setLevelDetails] = useState(null)
  const [isLoadingLevel, setIsLoadingLevel] = useState(true)
  const [error, setError] = useState(null)

 const levelId = parseInt(searchParams.get("level")) || null

  useEffect(() => {
    const fetchLevelDetails = async () => {
      if (!levelId) return
      
      try {
        setIsLoadingLevel(true)
        const response = await levelAPI.getById(levelId)
        setLevelDetails(response.data)
        setError(null)
      } catch (err) {
        console.error("Failed to fetch level details:", err)
        setError("Failed to load level information")
        navigate("/student/dashboard")
      } finally {
        setIsLoadingLevel(false)
      }
    }

    if (user && levelId) {
      fetchLevelDetails()
    }
  }, [user, levelId, navigate])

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

  if (loading || !user || !levelId || isLoadingLevel || !levelDetails) {
  return (
    <div className="min-h-screen flex items-center justify-center text-gray-500">
      Loading payment details...
    </div>
  )
}

if (!levelDetails?.price) {
  return (
    <div className="text-center text-red-500">
      Invalid level data. Please contact support.
    </div>
  )
}



  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {showPaymentModal ? (
        <PaymentPage
          levelId={levelId}
        amount={parseFloat(levelDetails?.price ?? 0)} 
          productName={`Level ${levelId} - LSL Connect Premium`}
          isYearly={false}
           userEmail={user?.email} 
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
