import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus } from "lucide-react";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
      <div className="min-h-screen bg-gray-100 px-4 py-10 pt-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-xl text-gray-600">Your cart is empty 🛒</h2>
          <button
            onClick={() => navigate("/")}
            className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* LEFT: CART ITEMS */}
          <div className="md:col-span-2 bg-white rounded-xl shadow p-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b py-5 hover:bg-gray-50 transition"
              >
                {/* Image + Text */}
                <div className="flex items-center gap-5">
                  <img
                    src={item.image}
                    className="w-24 h-24 rounded-lg object-cover shadow-sm"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <p className="text-gray-600">Rs {item.price}</p>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4">
                  <button
                    className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                    onClick={() => decreaseQty(item.id)}
                  >
                    <Minus size={18} />
                  </button>

                  <span className="font-bold text-lg">{item.qty}</span>

                  <button
                    className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                    onClick={() => increaseQty(item.id)}
                  >
                    <Plus size={18} />
                  </button>

                  {/* Remove */}
                  <button
                    className="bg-red-500 p-2 text-white rounded hover:bg-red-600"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
            >
              Clear Cart
            </button>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="bg-white rounded-xl shadow p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Price Summary</h2>

            <p className="flex justify-between text-lg">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </p>

            <p className="flex justify-between text-xl font-bold border-t pt-4 mt-4">
              <span>Total Price</span>
              <span>Rs {total}</span>
            </p>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 text-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
