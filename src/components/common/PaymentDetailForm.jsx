"use client"

import { useState, useEffect } from "react"
import { CreditCard, Loader2, CheckCircle, XCircle, DollarSign, Package, Mail } from "lucide-react"

const PaymentDetailsForm = ({ 
  onSubmit, 
  paymentStatus, 
  userEmail, 
  selectedLevel, 
  amountToPay, 
  userName 
}) => {
  const [selectedMethod, setSelectedMethod] = useState("card")
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    nameOnCard: "",
    expiryDate: "",
    cvv: "",
  })
  const [email, setEmail] = useState(userEmail || "")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  

  useEffect(() => {
    if (userName) {
      setCardDetails(prev => ({ ...prev, nameOnCard: userName }))
    }
    if (userEmail) {
      setEmail(userEmail)
    }
  }, [userName, userEmail])

  const validateForm = () => {
    const newErrors = {}
    
    if (!cardDetails.cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
      newErrors.cardNumber = "Please enter a valid 16-digit card number"
    }
    
    if (!cardDetails.nameOnCard.trim()) {
      newErrors.nameOnCard = "Name on card is required"
    }
    
    // Updated expiry date validation for MM/YYYY format
    if (!cardDetails.expiryDate.match(/^(0[1-9]|1[0-2])\/(20\d{2}|2[1-9]\d)$/)) {
      newErrors.expiryDate = "Please enter a valid MM/YYYY format"
    } else {
      // Additional validation to check if the card is expired
      const [month, year] = cardDetails.expiryDate.split('/').map(Number)
      const currentDate = new Date()
      const currentYear = currentDate.getFullYear()
      const currentMonth = currentDate.getMonth() + 1 // JavaScript months are 0-11
      
      if (year < currentYear || (year === currentYear && month < currentMonth)) {
        newErrors.expiryDate = "Card has expired"
      }
    }
    
    if (!cardDetails.cvv.match(/^\d{3,4}$/)) {
      newErrors.cvv = "Please enter a valid CVV"
    }
    
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Please enter a valid email address"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCardChange = (e) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/(\d{4})(?=\d)/g, '$1 ')
        .substring(0, 19)
    }

    if (name === "expiryDate") {
      // Updated expiry date formatting for MM/YYYY
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/^(\d{2})(\d{0,4})/, (match, p1, p2) => {
          if (p2) return `${p1}/${p2}`
          return p1
        })
        .substring(0, 7) // MM/YYYY is 7 characters (2/4)
    }

    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, '').substring(0, 4)
    }

    setCardDetails(prev => ({ ...prev, [name]: formattedValue }))
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: null }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    try {
      await onSubmit({
        ...cardDetails,
        email,
        amount: amountToPay,
        levelId: selectedLevel?.id
      })
    } catch (error) {
      console.error("Payment error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col bg-white rounded-xl shadow-lg border border-gray-100 w-full max-w-md mx-auto overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-500 text-white p-4 text-center">
        <h2 className="text-xl font-bold">Complete Payment</h2>
        <div className="flex justify-center space-x-4 mt-2">
          {selectedLevel && (
            <div className="flex items-center bg-white/20 rounded-full px-3 py-1 text-xs font-medium text-white">
              <Package className="h-3 w-3 mr-1" />
              <span>{selectedLevel.name}</span>
            </div>
          )}
          <div className="flex items-center bg-white/20 rounded-full px-3 py-1 text-xs font-medium text-white">
            <DollarSign className="h-3 w-3 mr-1" />
            <span>${amountToPay ? amountToPay.toFixed(2) : '0.00'}</span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 flex-1">
        {/* Payment Method Selection */}
        <div className="mb-4 space-y-2">
          <button
            type="button"
            onClick={() => setSelectedMethod("card")}
            className={`w-full flex items-center justify-center py-2 px-3 rounded-lg border-2 text-sm ${
              selectedMethod === "card"
                ? "border-purple-600 bg-purple-50 text-purple-800"
                : "border-gray-200 hover:border-purple-400 text-gray-700"
            }`}
          >
            <CreditCard className="h-4 w-4 mr-2" />
            <span>Credit Card</span>
          </button>
          <div className="relative flex items-center justify-center my-1">
            <span className="absolute bg-white px-2 text-gray-500 text-[10px] uppercase">Or</span>
            <div className="w-full border-t border-gray-200"></div>
          </div>
          {/* Add other payment methods here if needed */}
        </div>

        {/* Card Payment Form */}
        {selectedMethod === "card" && (
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">
                Email for receipt
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={handleEmailChange}
                  className={`w-full pl-8 pr-3 py-2 border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm`}
                  placeholder="your@email.com"
                  required
                />
                <Mail className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Card Number */}
            <div>
              <label htmlFor="cardNumber" className="block text-xs font-medium text-gray-700 mb-1">
                Card number
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={cardDetails.cardNumber}
                  onChange={handleCardChange}
                  className={`w-full pl-3 pr-12 py-2 border ${
                    errors.cardNumber ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm`}
                  placeholder="XXXX XXXX XXXX XXXX"
                  maxLength="19"
                  required
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                  <span className="text-xs text-gray-400">VISA</span>
                  <span className="text-xs text-gray-400">MC</span>
                </div>
              </div>
              {errors.cardNumber && (
                <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>
              )}
            </div>

            {/* Name on Card */}
            <div>
              <label htmlFor="nameOnCard" className="block text-xs font-medium text-gray-700 mb-1">
                Name on card
              </label>
              <input
                type="text"
                id="nameOnCard"
                name="nameOnCard"
                value={cardDetails.nameOnCard}
                onChange={handleCardChange}
                className={`w-full px-3 py-2 border ${
                  errors.nameOnCard ? "border-red-500" : "border-gray-300"
                } rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm`}
                placeholder="John Doe"
                required
              />
              {errors.nameOnCard && (
                <p className="mt-1 text-xs text-red-500">{errors.nameOnCard}</p>
              )}
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="expiryDate" className="block text-xs font-medium text-gray-700 mb-1">
                  Expiry date
                </label>
                <input
                  type="text"
                  id="expiryDate"
                  name="expiryDate"
                  value={cardDetails.expiryDate}
                  onChange={handleCardChange}
                  className={`w-full px-3 py-2 border ${
                    errors.expiryDate ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm`}
                  placeholder="MM/YYYY"
                  maxLength="7"
                  required
                />
                {errors.expiryDate && (
                  <p className="mt-1 text-xs text-red-500">{errors.expiryDate}</p>
                )}
              </div>
              <div>
                <label htmlFor="cvv" className="block text-xs font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={cardDetails.cvv}
                    onChange={handleCardChange}
                    className={`w-full px-3 py-2 border ${
                      errors.cvv ? "border-red-500" : "border-gray-300"
                    } rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm`}
                    placeholder="123"
                    maxLength="4"
                    required
                  />
                  <span 
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 cursor-help"
                    title="3 or 4 digit security code on back of card"
                  >
                    ?
                  </span>
                </div>
                {errors.cvv && (
                  <p className="mt-1 text-xs text-red-500">{errors.cvv}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-lg font-medium text-sm shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center mt-4 disabled:opacity-70"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>Pay ${amountToPay?.toFixed(2)} Now</>
              )}
            </button>

            {/* Payment Status Messages */}
            {paymentStatus === "success" && (
              <div className="mt-3 p-2 bg-green-100 text-green-800 rounded-lg flex items-center justify-center text-xs">
                <CheckCircle className="h-4 w-4 mr-1" />
                Payment successful!
              </div>
            )}
            {paymentStatus === "error" && (
              <div className="mt-3 p-2 bg-red-100 text-red-800 rounded-lg flex items-center justify-center text-xs">
                <XCircle className="h-4 w-4 mr-1" />
                Payment failed. Please try again.
              </div>
            )}
          </form>
        )}
      </div>
      
      {/* Footer */}
      <div className="p-2 border-t border-gray-100 text-center text-xs text-gray-500 bg-gray-50">
        <p>All transactions are secure and encrypted</p>
        <div className="flex items-center justify-center space-x-2 mt-1">
          <img 
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visa/visa-original.svg" 
            alt="Visa" 
            className="h-4" 
          />
          <img 
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mastercard/mastercard-original.svg" 
            alt="Mastercard" 
            className="h-4" 
          />
          <img 
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" 
            alt="Apple Pay" 
            className="h-4" 
          />
        </div>
      </div>
    </div>
  )
}

export default PaymentDetailsForm