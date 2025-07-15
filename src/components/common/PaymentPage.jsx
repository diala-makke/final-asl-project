"use client"

import { useState, useEffect, useContext } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X, ChevronRight, Mail, Globe } from "lucide-react"
import PaymentDetailsForm from "./PaymentDetailForm"
import { paymentAPI } from "../../api"
import { AuthContext } from "../../context/AuthContext"

const PaymentPage = ({
  amount = 119.88,
  levelId,
  productName = "Lingvano ASL Premium yearly",
  isYearly = true,
  vat = 0.0,
  onClose,
  onPaymentSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState("payment") // Skip directly to payment step
  const [paymentStatus, setPaymentStatus] = useState(null) // 'success', 'error', null
  const { user, loading } = useContext(AuthContext)

  if (!levelId || !amount) {
    return <div className="text-center text-red-500 p-6">Invalid level or amount. Please go back and try again.</div>
  }

 const handlePaymentSubmit = async () => {
  setPaymentStatus(null)
  try {
    const response = await paymentAPI.pay(levelId) // ✅ Don't send extra data

    if (response.data?.url) {
      window.location.href = response.data.url
    } else {
      throw new Error("Unexpected response from server.")
    }
  } catch (error) {
    console.error("Payment error:", error)
    setPaymentStatus("error")
  }
}


  useEffect(() => {
    if (!loading && !user) {
      alert("You must be logged in to continue.")
      onClose?.() // optional: auto-close modal
    }
  }, [user, loading])

  const dueToday = amount
  const dueDate = new Date()
  dueDate.setFullYear(dueDate.getFullYear() + 1) // For yearly subscription
  const dueOnDate = dueDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  const renderPaymentStep = () => (
    <motion.div
      key="payment-step"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="flex-1 p-6 md:p-8"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Payment</h3>
   <PaymentDetailsForm
  onSubmit={handlePaymentSubmit}
  paymentStatus={paymentStatus}
  userEmail={user?.email}
  userName={user?.name}
  selectedLevel={{ id: levelId, name: productName }}
  amountToPay={amount}
/>

    </motion.div>
  )

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10 p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close payment"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Order Summary Section */}
        <div className="w-full md:w-2/5 bg-gray-50 p-6 md:p-8 border-r border-gray-100 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Order summary</h2>
            <div className="flex items-center mb-6">
              <img
                src="/placeholder.svg?height=64&width=64"
                alt="Product Logo"
                className="w-16 h-16 rounded-xl mr-4 shadow-sm"
              />
              <div>
                <p className="text-xl font-bold text-gray-800">${amount.toFixed(2)}</p>
                {isYearly && <p className="text-sm text-gray-500">then ${amount.toFixed(2)} yearly</p>}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{productName}</h3>
            </div>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="font-semibold">${amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>VAT</span>
                <span className="font-semibold">${vat.toFixed(2)}</span>
              </div>
              <button className="text-purple-600 text-sm font-medium hover:underline">Add discount</button>
              <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                <span className="font-semibold text-lg">Due today</span>
                <span className="font-bold text-lg">${dueToday.toFixed(2)}</span>
              </div>
              {isYearly && (
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Due on {dueOnDate}</span>
                  <span>${amount.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 text-xs text-gray-500 border-t border-gray-200 pt-4">
            <p>
              This order process is conducted by our online reseller & Merchant of Record, Paddle.com, who also handles
              order-related inquiries and returns. Your data will be shared with Lingvano GmbH for product fulfillment.
            </p>
            <p className="mt-2">Paddle.com Market Ltd, Judd House, 18-29 Mora Street, London EC1V 8BT</p>
            <div className="flex justify-between items-center mt-4">
              <a href="#" className="text-purple-600 hover:underline">
                Terms & Conditions
              </a>
              <a href="#" className="text-purple-600 hover:underline">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        {/* Payment Details Section */}
        <div className="w-full md:w-3/5 flex flex-col">
          <div className="flex items-center justify-center p-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 text-sm font-medium">
              <span className="px-3 py-1 rounded-full text-gray-500">
                Your details
              </span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                Payment
              </span>
            </div>
          </div>
          <AnimatePresence mode="wait">
            {renderPaymentStep()}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

export default PaymentPage