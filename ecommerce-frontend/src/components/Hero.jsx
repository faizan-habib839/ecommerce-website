import React from "react";

function Hero() {
  return (
    <section className="w-full h-[60vh] bg-gray-900 text-white flex flex-col justify-center items-start pl-20">
      <h1 className="text-5xl font-bold mb-4">Welcome to ShopEasy</h1>
      <p className="text-xl mb-6">Find the best products at unbeatable prices!</p>
      <button className="text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-lg">
        Shop Now
      </button>
    </section>
  );
}

export default Hero;
