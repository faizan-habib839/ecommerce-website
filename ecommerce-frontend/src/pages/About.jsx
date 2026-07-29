import React from "react";

export default function About() {
  return (
    <section className="px-10 md:px-20 py-20 bg-gray-50">
      
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 text-center">
        About <span className="text-blue-600">ShopEasy</span>
      </h1>

      <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center leading-relaxed mb-12">
        ShopEasy is your trusted online shopping destination. We’re committed to 
        delivering high-quality products, smooth shopping experiences, fast delivery, 
        and excellent customer service.
      </p>

      {/* Mission Section */}
      <div className="bg-white shadow-lg border rounded-2xl p-10 mb-16">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          Our mission is to create an online shopping platform that is affordable, 
          reliable, and user-friendly. We aim to provide premium-quality products 
          to customers with fast and secure delivery.
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-8 mb-20 text-center">
        <div className="bg-white p-8 shadow rounded-xl">
          <h3 className="text-4xl font-bold text-blue-600">10k+</h3>
          <p className="text-gray-700 mt-2 font-medium">Happy Customers</p>
        </div>
        <div className="bg-white p-8 shadow rounded-xl">
          <h3 className="text-4xl font-bold text-blue-600">5k+</h3>
          <p className="text-gray-700 mt-2 font-medium">Orders Delivered</p>
        </div>
        <div className="bg-white p-8 shadow rounded-xl">
          <h3 className="text-4xl font-bold text-blue-600">99%</h3>
          <p className="text-gray-700 mt-2 font-medium">Positive Feedback</p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-100 p-12 rounded-2xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg duration-300 text-center">
            <div className="text-4xl text-blue-600 mb-4">🚀</div>
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your products delivered quickly and safely.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg duration-300 text-center">
            <div className="text-4xl text-blue-600 mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Affordable Prices</h3>
            <p className="text-gray-600">Top quality products at unbeatable prices.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg duration-300 text-center">
            <div className="text-4xl text-blue-600 mb-4">⭐</div>
            <h3 className="text-xl font-semibold mb-2">Trusted by Thousands</h3>
            <p className="text-gray-600">We’re proud to serve thousands of satisfied customers.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
