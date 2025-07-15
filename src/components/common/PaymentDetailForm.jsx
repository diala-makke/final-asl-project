"use client"

import { useState,useEffect } from "react"
import { CreditCard, Loader2, CheckCircle, XCircle, DollarSign, Package } from "lucide-react"

const PaymentDetailsForm = ({ onSubmit, paymentStatus, userEmail, selectedLevel, amountToPay, userName }) => {
    const [selectedMethod, setSelectedMethod] = useState("card")
    const [cardDetails, setCardDetails] = useState({
        cardNumber: "",
        nameOnCard: "",
        expiryDate: "",
        cvv: "",
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (userName) {
      setCardDetails((prev) => ({ ...prev, nameOnCard: userName }))
    }
  }, [userName])


     const handleCardChange = (e) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === "cardNumber") {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ')
    }

    if (name === "expiryDate") {
      formattedValue = value.replace(/\D/g, '')
      if (formattedValue.length > 2) {
        formattedValue = formattedValue.substring(0, 2) + '/' + formattedValue.substring(2, 6)
      }
    }

    setCardDetails((prev) => ({ ...prev, [name]: formattedValue }))
  }

   const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!cardDetails.cardNumber || !cardDetails.nameOnCard || !cardDetails.expiryDate || !cardDetails.cvv) {
      alert("Please fill in all card details.")
      setIsSubmitting(false)
      return
    }

    await onSubmit({
      method: selectedMethod,
      details: cardDetails,
      levelId: selectedLevel?.id,
      amount: amountToPay
    })

    setIsSubmitting(false)
  }

    return (
        <div className="flex flex-col bg-white rounded-xl shadow-lg border border-gray-100 w-full max-w-md mx-auto overflow-hidden">
            {/* Compact Header */}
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
                {/* Payment Method Selection - Compact */}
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
                    {/* <button
                        type="button"
                        onClick={() => setSelectedMethod("paypal")}
                        className={`w-full flex items-center justify-center py-2 px-3 rounded-lg border-2 text-sm ${
                            selectedMethod === "paypal"
                                ? "border-blue-600 bg-blue-50 text-blue-800"
                                : "border-gray-200 hover:border-blue-400 text-gray-700"
                        }`}
                    >
                        <PaypalIcon className="h-4 w-4 mr-2" />
                        <span>PayPal</span>
                    </button> */}
                </div>

                {/* Card Payment Form - Compact */}
                {selectedMethod === "card" && (
                    <form onSubmit={handleSubmit} className="space-y-3">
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
                                    className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm"
                                    placeholder="XXXX XXXX XXXX XXXX"
                                    maxLength="19"
                                    required
                                />
                                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                                    <span className="text-xs text-gray-400">VISA</span>
                                    <span className="text-xs text-gray-400">MC</span>
                                </div>
                            </div>
                        </div>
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
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm"
                                placeholder="John Doe"
                                required
                            />
                        </div>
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
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm"
                                    placeholder="MM/YYYY"
                                    maxLength="8"
                                    required
                                />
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
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-800 text-sm"
                                        placeholder="123"
                                        maxLength="4"
                                        required
                                    />
                                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">?</span>
                                </div>
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-lg font-medium text-sm shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center mt-4"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                "Pay Now"
                            )}
                        </button>
                        {paymentStatus === "success" && (
                            <div className="mt-3 p-2 bg-green-100 text-green-800 rounded-lg flex items-center justify-center text-xs">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Payment successful!
                            </div>
                        )}
                        {paymentStatus === "error" && (
                            <div className="mt-3 p-2 bg-red-100 text-red-800 rounded-lg flex items-center justify-center text-xs">
                                <XCircle className="h-4 w-4 mr-1" />
                                Payment failed
                            </div>
                        )}
                    </form>
                )}

                {/* PayPal Payment - Compact */}
                {/* {selectedMethod === "paypal" && (
                    <div className="text-center py-4">
                        <PaypalIcon className="h-12 w-12 mx-auto text-blue-600 mb-2" />
                        <p className="text-gray-700 text-sm mb-4">You'll be redirected to PayPal</p>
                        <button
                            onClick={handleSubmit}
                            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium text-sm shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Redirecting...
                                </>
                            ) : (
                                "Pay with PayPal"
                            )}
                        </button>
                        {paymentStatus === "success" && (
                            <div className="mt-3 p-2 bg-green-100 text-green-800 rounded-lg flex items-center justify-center text-xs">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Success! Redirecting...
                            </div>
                        )}
                        {paymentStatus === "error" && (
                            <div className="mt-3 p-2 bg-red-100 text-red-800 rounded-lg flex items-center justify-center text-xs">
                                <XCircle className="h-4 w-4 mr-1" />
                                PayPal payment failed
                            </div>
                        )}
                    </div>
                )} */}
            </div>
            
            {/* Compact Footer */}
            <div className="p-2 border-t border-gray-100 text-center text-xs text-gray-500 bg-gray-50">
               <p>Signed in as: <span className="font-medium text-gray-700">{userEmail || "Guest"}</span></p>
            </div>
        </div>
    )
}

export default PaymentDetailsForm   