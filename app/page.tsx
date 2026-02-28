"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import HomeHero from "@/components/HomeHero";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen">
        <HomeHero />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
