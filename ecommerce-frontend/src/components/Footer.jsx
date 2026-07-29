import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="px-10 md:px-20 grid md:grid-cols-3 gap-10">

        {/* Logo + Info */}
        <div>
          <h2 className="text-xl font-bold mb-3">ShopEasy</h2>
          <p>Your trusted online shopping destination.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="hover:text-white transition duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-white transition duration-200"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-white transition duration-200"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-white transition duration-200"
              >
                About
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p>Email: support@shopeasy.com</p>
          <p>Phone: +92 3060886809</p>
        </div>

      </div>

      <p className="text-center text-gray-400 mt-8 text-sm">
        © 2025 ShopEasy. All rights reserved.
      </p>
    </footer>
  );
}
