import React from "react";
import CategoryCard from "./CategoryCard";

export default function Categories() {
  const categories = [
    { title: "Electronics", image: "/categories/electronics.jpg" },
    { title: "Fashion", image: "/categories/fashion.jpg" },
    { title: "Groceries", image: "/categories/groceries.jpg" },
    { title: "Home Appliances", image: "/categories/home.jpg" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-center text-3xl font-bold mb-10">SHOP BY CATEGORY</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 px-4">
        {categories.map((cat, index) => (
          <CategoryCard key={index} title={cat.title} image={cat.image} />
        ))}
      </div>
    </div>
  );
}
