import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

import  FlashSale  from "../components/FlashSale"; // your product array

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = flashProducts.find((p) => p.id === Number(id));

  if (!product) return <h1 className="text-xl p-10">Product Not Found</h1>;

  return (
    <div className="px-10 py-20 grid md:grid-cols-2 gap-10">
      <img
        src={product.image}
        className="rounded-xl shadow-lg w-full h-96 object-cover"
      />

      <div>
        <h2 className="text-4xl font-bold mb-4">{product.title}</h2>

        <p className="text-3xl text-red-600 font-semibold">
          $ {product.price}
        </p>

        <p className="line-through text-gray-500 mb-4">
          $ {product.oldPrice}
        </p>

        <p className="text-gray-700 text-lg mb-6">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maxime,
          eveniet repellat? Dolor inventore ullam voluptate.
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
