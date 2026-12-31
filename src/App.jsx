import { useRef } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import World from "./components/World.jsx";
import About from "./sections/About.jsx";
import Contact from "./sections/Contact.jsx";
import Hero from "./sections/Hero.jsx";
import Journey from "./sections/Journey.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import { useReveal } from "./lib/useReveal.js";
import { useSmoothScroll } from "./lib/useSmoothScroll.js";

export default function App() {
  const main = useRef(null);
  useSmoothScroll();
  useReveal(main);

  return (
    <>
      <World />
      <Header />
      <main ref={main}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
