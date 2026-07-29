import React from "react";

import { Link } from "react-router-dom";

export default function CategoryCard({ title, image }) {
  return (
    <Link to={`/category/${title}`}>
      <div className="rounded-xl shadow-lg hover:scale-105 transition cursor-pointer overflow-hidden">
        <div className="w-full h-40 sm:h-44 md:h-48 lg:h-52">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-center p-3 font-semibold">{title}</h3>
      </div>
    </Link>
  );
}
