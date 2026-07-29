import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function OrderSuccess() {
  return (
   
    <div className="min-h-screen bg-gray-100 px-4 py-10 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-lg text-center animate-fadeIn">

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <CheckCircle className="text-green-600" size={80} />
        </div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Order Confirmed!
        </h1>

        <p className="text-gray-700 text-lg mb-6 leading-relaxed">
          Thank you for your purchase. Your order has been placed successfully.
          You will receive updates on your email / phone shortly.
        </p>

        {/* Summary */}
        <div className="bg-gray-50 border rounded-xl p-5 mb-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-2">📦 Order Summary</h2>
          <p className="text-gray-700">
            Your items are being packed and will be shipped soon.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="bg-blue-600 w-full text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all"
          >
            Continue Shopping
          </Link>

          <Link
            to="/my-orders"
            className="bg-gray-200 w-full text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition-all"
          >
            View My Orders
          </Link>
        </div>

      </div>
    </div>
  );
}
