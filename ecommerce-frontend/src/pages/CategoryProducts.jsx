import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const allProducts = {
  Electronics: [
    { id: 1, title: "Smartphone", price: 299, image: "/products/phone.jpg" },
    { id: 2, title: "Laptop", price: 799, image: "/products/laptop.jpg" },
  ],
  Fashion: [
    { id: 3, title: "T-Shirt", price: 20, image: "/products/shirt.jpg" },
    { id: 4, title: "Sneakers", price: 50, image: "/products/shoes.jpg" },
  ],
  Groceries: [
    { id: 5, title: "Rice 5kg", price: 12, image: "/products/rice.jpg" },
    { id: 6, title: "Cooking Oil", price: 8, image: "/products/oil.jpg" },
  ],
  "Home Appliances": [
    { id: 7, title: "Microwave Oven", price: 150, image: "/products/micro.jpg" },
    { id: 8, title: "Iron", price: 35, image: "/products/iron.jpg" },
  ],
};

export default function CategoryProducts() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart(); // ❤️ cart system

  const products = allProducts[name] || [];

  const handleAddToCart = (product) => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    addToCart(product); // <-- add to cart
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">{name}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {products.map((p) => (
          <div key={p.id} className="shadow-lg rounded-lg overflow-hidden">
            <img src={p.image} className="w-full h-48 object-cover" />

            <div className="p-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-gray-600">Rs {p.price}</p>

              <button
                className="mt-2 w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={() => handleAddToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
