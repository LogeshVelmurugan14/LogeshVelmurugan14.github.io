"use client";
import SmoothScroll from "./SmoothScroll";
import Anim from "./Anim";
import Header from "./Header";
import Hero from "./Hero";
import Stats from "./Stats";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Showcase from "./Showcase";
import Build from "./Build";
import Journey from "./Journey";
import Closing from "./Closing";
import Footer from "./Footer";
import ContactModal from "./ContactModal";

export default function Portfolio() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Education />
        <Skills />
        <Showcase />
        <Build />
        <Journey />
        <Closing />
      </main>
      <Footer />
      <ContactModal />
      <Anim />
    </>
  );
}
