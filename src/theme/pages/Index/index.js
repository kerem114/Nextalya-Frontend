import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Community from "./components/Community";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

import "./Index.scss";

function Index() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Community />
      <CTASection />
      <Footer />
    </>
  );
}

export default Index;
