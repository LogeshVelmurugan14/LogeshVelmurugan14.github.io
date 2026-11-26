"use client";
import SmoothScroll from "./SmoothScroll";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

export default function Portfolio() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Expertise />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
