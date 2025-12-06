// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero/Hero";
import FeaturedCollections from "../components/Featured/FeaturedCollections";
import Testimonials from "../components/Testimonials/Testimonials";
import Newsletter from "../components/Newsletter/Newsletter";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <Testimonials />
      <Newsletter />
    </>
  );
}
