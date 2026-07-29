import React, { useState } from "react";
import { CheckCircle, Clock, Package, Truck, Home } from "lucide-react";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = () => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const foundOrder = orders.find((o) => o.id.toString() === orderId.trim());

    if (!foundOrder) {
      setOrder(null);
      setError("❌ No order found with this ID.");
      return;
    }

    setError("");
    setOrder(foundOrder);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-24">
      <h1 className="text-3xl font-bold text-center mb-8">Track Your Order</h1>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Enter your Order ID"
          className="w-full border rounded-lg p-3 mb-4"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />

        <button
          onClick={handleTrack}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Track Order
        </button>

        {error && <p className="text-red-600 text-center mt-3">{error}</p>}
      </div>

      {/* Order Details */}
      {order && <OrderDetails order={order} />}
    </div>
  );
}

/* ---------------------
   ORDER DETAILS SECTION
----------------------- */
function OrderDetails({ order }) {
  const steps = [
    { id: 1, label: "Order Placed", icon: Clock },
    { id: 2, label: "Packed", icon: Package },
    { id: 3, label: "Shipped", icon: Truck },
    { id: 4, label: "Out for Delivery", icon: Truck },
    { id: 5, label: "Delivered", icon: Home },
  ];

  // For demo: Mark first 3 steps as completed
  const currentStep = 3; // Change this later if dynamic

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg border">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-blue-600">Order #{order.id}</h2>
        <p className="text-gray-700">Placed on: {order.date}</p>

        <p className="mt-2 text-green-700 font-semibold">
          Estimated Delivery: <span className="font-bold">3–5 days</span>
        </p>

        <p className="text-gray-600">
          Tracking Number: <strong>TRK-{order.id}</strong>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2 rounded-full mb-10 relative">
        <div
          className="bg-green-600 h-2 rounded-full transition-all"
          style={{ width: `${(currentStep / 5) * 100}%` }}
        ></div>
      </div>

      {/* Timeline Steps */}
      <div className="grid grid-cols-5 text-center mb-10">
        {steps.map((step, index) => {
          const ActiveIcon = step.icon;
          const isCompleted = index + 1 <= currentStep;

          return (
            <div key={step.id} className="flex flex-col items-center">
              <ActiveIcon
                size={40}
                className={isCompleted ? "text-green-600" : "text-gray-400"}
              />
              <p
                className={
                  isCompleted
                    ? "text-green-600 font-semibold mt-2"
                    : "text-gray-500 mt-2"
                }
              >
                {step.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Order Items */}
      <h3 className="text-xl font-semibold mb-4">Items in This Order</h3>
      <div className="space-y-4">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b pb-3"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                className="w-20 h-20 rounded-lg shadow object-cover"
              />
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-gray-600">Qty: {item.qty}</p>
              </div>
            </div>

            <p className="font-semibold">Rs {item.price * item.qty}</p>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="text-right mt-6">
        <h3 className="text-2xl font-bold">Total: Rs {order.total.toFixed(0)}</h3>
      </div>
    </div>
  );
}
