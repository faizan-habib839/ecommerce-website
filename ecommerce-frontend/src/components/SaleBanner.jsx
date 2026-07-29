import React from "react";
import { Link } from "react-router-dom";

export default function SaleBanner() {
  return (
    <section className="bg-blue-600 text-white py-14 text-center mt-10">
      <h2 className="text-4xl font-bold mb-2">🔥 Mega Sale Today!</h2>
      <p className="text-lg mb-6">Flat 40% OFF on selected electronics.</p>

      <Link to="/flash-sale">
        <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100">
          Shop Deals
        </button>
      </Link>
    </section>
  );
}
