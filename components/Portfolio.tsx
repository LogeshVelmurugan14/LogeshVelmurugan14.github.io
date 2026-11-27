"use client";
import SmoothScroll from "./SmoothScroll";
import Anim from "./Anim";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Build from "./Build";
import Journey from "./Journey";
import Footer from "./Footer";
import ContactModal from "./ContactModal";

export default function Portfolio() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Build />
        <Journey />
      </main>
      <Footer />
      <ContactModal />
      <Anim />
    </>
  );
}
