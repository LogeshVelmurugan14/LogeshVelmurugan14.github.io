"use client";
import SmoothScroll from "./SmoothScroll";
import Anim from "./Anim";
import Cursor from "./Cursor";
import AccentToggle from "./AccentToggle";
import PageWipe from "./PageWipe";
import Header from "./Header";
import Hero from "./Hero";
import Stats from "./Stats";
import Currently from "./Currently";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import CodeAndCV from "./CodeAndCV";
import Showcase from "./Showcase";
import Build from "./Build";
import Packages from "./Packages";
import Journey from "./Journey";
import Testimonials from "./Testimonials";
import Notes from "./Notes";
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
        <Currently />
        <About />
        <Education />
        <Skills />
        <CodeAndCV />
        <Showcase />
        <Build />
        <Packages />
        <Journey />
        <Testimonials />
        <Notes />
        <Closing />
      </main>
      <Footer />
      <ContactModal />
      <PageWipe />
      <AccentToggle />
      <Cursor />
      <Anim />
    </>
  );
}
