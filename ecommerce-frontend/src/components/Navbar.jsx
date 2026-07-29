import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cart } = useCart();
  const { isLoggedIn, setIsLoggedIn } = useAuth();

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      {/* Logo */}
      <Link to="/">
        <h1 className="text-2xl font-bold text-gray-800">ShopEasy</h1>
      </Link>

      {/* Menu Links */}
      <ul className="flex gap-8 text-lg font-medium text-gray-700 items-center">
        <Link to="/" className="hover:text-blue-500">
          Home
        </Link>

        <Link to="/about" className="hover:text-blue-500">
          About
        </Link>

        <Link to="/contact" className="hover:text-blue-500">
          Contact
        </Link>

        {/* Login / Logout */}
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="hover:text-red-600 font-semibold"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="hover:text-blue-500">
            Login
          </Link>
        )}

        {/* Cart Icon */}
        <Link to="/cart" className="relative">
          <span className="text-2xl">🛒</span>

          {/* Cart Badge */}
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
              {cart.length}
            </span>
          )}
        </Link>
      </ul>
    </nav>
  );
}

export default Navbar;
