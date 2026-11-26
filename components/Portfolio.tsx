"use client";
import { useEffect, useState } from "react";
import SceneLayer from "./SceneLayer";
import SmoothScroll from "./SmoothScroll";
import Director from "./Director";
import Loader from "./Loader";
import Nav from "./Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Playground from "./sections/Playground";
import Contact from "./sections/Contact";
import { sceneState } from "@/lib/state";
import { site } from "@/data/site";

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
      <SceneLayer />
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
        <Playground />
        <Contact />
      </main>
      <footer className="relative z-10 px-6 py-8 text-center text-sm text-stone border-t border-gold/10 bg-ink">
        © {new Date().getFullYear()} {site.name}. Built with Next.js, Three.js and GSAP.
      </footer>
    </>
  );
}
