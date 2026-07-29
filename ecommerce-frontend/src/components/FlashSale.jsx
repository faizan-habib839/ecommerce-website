import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";



import "swiper/css";
import "swiper/css/navigation";

const flashProducts = [
  {
    id: 11,
    title: "Wireless Earbuds",
    price: 29,
    oldPrice: 59,
    image: "/products/earbuds.jpg",
  },
  {
    id: 12,
    title: "Smart Watch",
    price: 49,
    oldPrice: 99,
    image: "/products/watch.jpg",
  },
  {
    id: 13,
    title: "Bluetooth Speaker",
    price: 19,
    oldPrice: 39,
    image: "/products/speaker.jpg",
  },
  {
    id: 14,
    title: "Gaming Mouse",
    price: 14,
    oldPrice: 25,
    image: "/products/mouse.jpg",
  },
  {
    id: 15,
    title: "Keyboard RGB",
    price: 22,
    oldPrice: 40,
    image: "/products/keyboard.jpg",
  },
];

export default function FlashSale() {
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart(); // ❤️ cart system
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    addToCart(product);
  };

  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 30,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (num) => (num < 10 ? `0${num}` : num);

  return (
    <section className="px-10 md:px-20 py-16 bg-white">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">🔥 Flash Sale</h2>

        <div className="flex items-center gap-2 text-lg">
          <span className="font-semibold">Ends in:</span>
          <span className="bg-black text-white px-3 py-1 rounded">{format(timeLeft.hours)}</span>:
          <span className="bg-black text-white px-3 py-1 rounded">{format(timeLeft.minutes)}</span>:
          <span className="bg-black text-white px-3 py-1 rounded">{format(timeLeft.seconds)}</span>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        slidesPerView={1}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {flashProducts.map((p) => (
          <SwiperSlide key={p.id}>
            <div className="bg-white border p-5 rounded-xl shadow hover:shadow-lg duration-300">
              <img src={p.image} className="w-full h-40 object-cover rounded-md mb-4" />

              <h3 className="font-semibold text-lg mb-1">{p.title}</h3>

              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl font-bold text-red-600">Rs {p.price}</span>
                <span className="line-through text-gray-400 text-sm">Rs {p.oldPrice}</span>
              </div>

              <button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md mt-2"
                onClick={() => handleAddToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button className="custom-prev">❮</button>
      <button className="custom-next">❯</button>
    </section>
  );
}
