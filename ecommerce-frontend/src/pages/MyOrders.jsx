import React from "react";
import { Link } from "react-router-dom";


export default function MyOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
     <div className="min-h-screen bg-gray-100 px-4 py-10 pt-24">
      <h1 className="text-3xl font-bold mb-6 text-center">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-xl text-gray-700">No orders found 📦</h2>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white shadow-md p-6 rounded-xl border hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  Order ID: <span className="text-blue-600">#{order.id}</span>
                </h2>
                <p className="text-gray-600">{order.date}</p>
              </div>

              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-3"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="text-gray-600">Qty: {item.qty}</p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">
                      Rs {item.price * item.qty}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-right">
                <h3 className="text-xl font-bold">
                  Total: Rs {order.total.toFixed(0)}
                </h3>
              </div>
              <Link to={`/track-order/${order._id}`}>
                 <button className="btn btn-primary">Track Order</button>
              </Link>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
