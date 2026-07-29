import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const reviews = [
  {
    name: "John Carter",
    title: "Excellent Quality!",
    text: "The product arrived quickly and exceeded my expectations. Highly recommended!",
    rating: 5,
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Sarah Ali",
    title: "Amazing Experience",
    text: "One of the best online stores. Customer service is helpful and delivery is fast.",
    rating: 4,
    image: "https://i.pravatar.cc/100?img=5",
  },
  {
    name: "Ahmed Khan",
    title: "Great Value!",
    text: "Top-quality products at great prices. Very satisfied!",
    rating: 5,
    image: "https://i.pravatar.cc/100?img=8",
  },
  {
    name: "Emily Clark",
    title: "Loved It!",
    text: "Beautiful packaging and fast delivery. Will shop again for sure!",
    rating: 5,
    image: "https://i.pravatar.cc/100?img=12",
  },
];

export default function Testimonials() {
  return (
    <section className="px-10 md:px-20 py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-14">
        What Our Customers Say
      </h2>

      {/* Navigation Buttons Outside */}
      <div className="relative w-full">
        <button className="custom-prev absolute -left-10 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center text-2xl hover:bg-gray-200 z-20">
          ❮
        </button>

        <button className="custom-next absolute -right-10 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center text-2xl hover:bg-gray-200 z-20">
          ❯
        </button>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {reviews.map((r, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white p-8 rounded-xl shadow-lg border hover:shadow-xl duration-300 h-full flex flex-col">
                {/* Reviewer Info */}
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={r.image}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-lg">{r.name}</h3>
                    <p className="text-green-600 text-sm font-medium">
                      ✔ Verified Purchase
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex mb-3">
                  {Array.from({ length: r.rating }).map((_, index) => (
                    <span key={index} className="text-yellow-500 text-xl">
                      ★
                    </span>
                  ))}
                  {Array.from({ length: 5 - r.rating }).map((_, index) => (
                    <span key={index} className="text-gray-300 text-xl">
                      ★
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h4 className="font-semibold text-lg mb-2">{r.title}</h4>

                {/* Review Text */}
                <p className="text-gray-600 leading-relaxed">{r.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
