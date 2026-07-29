import React from "react";
import { Mail, User, MessageSquare, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="px-10 md:px-20 py-20 bg-gray-50">

      {/* Title */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
        <p className="text-gray-600 text-lg">
          We'd love to hear from you! Reach out with any questions or feedback.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-14">
        <div className="bg-white shadow-md p-8 rounded-xl text-center">
          <Mail className="mx-auto mb-3" size={32} />
          <h3 className="font-semibold text-lg mb-1">Email Us</h3>
          <p className="text-gray-600">support@shopeasy.com</p>
        </div>

        <div className="bg-white shadow-md p-8 rounded-xl text-center">
          <Phone className="mx-auto mb-3" size={32} />
          <h3 className="font-semibold text-lg mb-1">Call Us</h3>
          <p className="text-gray-600">+92 300 0000000</p>
        </div>

        <div className="bg-white shadow-md p-8 rounded-xl text-center">
          <MapPin className="mx-auto mb-3" size={32} />
          <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
          <p className="text-gray-600">Islamabad, Pakistan</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white shadow-lg rounded-2xl p-10 md:p-16">
        <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Your Name"
              className="pl-10 border p-3 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              placeholder="Your Email"
              className="pl-10 border p-3 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Message */}
          <div className="relative md:col-span-2">
            <MessageSquare className="absolute left-3 top-3 text-gray-400" />
            <textarea
              placeholder="Your Message"
              rows="6"
              className="pl-10 border p-3 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded w-full md:col-span-2 transition"
          >
            Send Message
          </button>

        </form>
      </div>

      {/* Optional Map */}
      <div className="mt-16">
        <iframe
          title="map"
          className="w-full h-72 rounded-xl shadow"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.581232505713!2d73.0479!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfec3b9e0f6d%3A0x9d1dfb9f4e9a3e6b!2sIslamabad!5e0!3m2!1sen!2s!4v1700000000000"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

    </section>
  );
}
