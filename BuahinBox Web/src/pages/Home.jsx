import React from "react";
import HeroSection from "../components/home/HeroSection";
import CategoryCards from "../components/home/CategoryCards";
import FeaturesSection from "../components/home/FeaturesSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CategoryCards />
      <FeaturesSection />
    </div>
  );
}