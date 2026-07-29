import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import SaleBanner from "../components/SaleBanner"; 
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <SaleBanner />
      <Testimonials />
      <Footer />
    </>
  );
}
