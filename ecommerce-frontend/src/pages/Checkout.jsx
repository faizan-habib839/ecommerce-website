import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = () => {
    // FIXED: use form.zip instead of postalCode
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.zip
    ) {
      alert("Please fill out all fields!");
      return;
    }

    // No overwrite: use context cart directly
    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      date: new Date().toLocaleString(),
      customer: form,
    };

    const previousOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    previousOrders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(previousOrders));

    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 pt-24">

      <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {/* FORM SECTION */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>

          <div className="grid grid-cols-2 gap-4">
            <input name="name" placeholder="Full Name" className="input" onChange={handleChange} />
            <input name="email" placeholder="Email" className="input" onChange={handleChange} />
            <input name="phone" placeholder="Phone Number" className="input" onChange={handleChange} />
            <input name="city" placeholder="City" className="input" onChange={handleChange} />
            <input name="zip" placeholder="Zip Code" className="input" onChange={handleChange} />

            <textarea
              name="address"
              placeholder="Full Address"
              className="input col-span-2 h-24"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* SUMMARY SECTION */}
        <div className="bg-white p-6 rounded-xl shadow h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-3 border-b pb-2">
              <span>
                {item.title} × {item.qty}
              </span>
              <span>Rs {item.price * item.qty}</span>
            </div>
          ))}

          <h2 className="text-2xl font-bold mt-4">Total: Rs {total}</h2>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-green-600 text-white py-3 rounded-lg mt-6 hover:bg-green-700"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
