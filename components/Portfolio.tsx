"use client";
import { useEffect, useState } from "react";
import SceneLayer from "./SceneLayer";
import SmoothScroll from "./SmoothScroll";
import Director from "./Director";
import Loader from "./Loader";
import Nav from "./Nav";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import { sceneState } from "@/lib/state";

export default function Portfolio() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      sceneState.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <SceneLayer started={ready} />
      <div className="grain" aria-hidden />
      <SmoothScroll />
      <Director />
      <Loader onDone={() => setReady(true)} />
      <Nav />
      <main id="main" className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
