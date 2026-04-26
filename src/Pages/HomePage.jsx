import { useEffect, useRef, useState } from "react";
import About from "../component/About";
import Contact from "../component/Contact";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import Portfolio from "../component/Portfolio";
import TechStack from "../component/TechStack";
import StatsBanner from "../component/StatsBanner";
import InternshipSection from "../component/InternshipSection";
import ContactForm from "../component/ContactForm";

const sectionThemes = [
  { id: "home", theme: "home" },
  { id: "about", theme: "about" },
  { id: "techstack", theme: "skills" },
  { id: "projects", theme: "projects" },
  { id: "experience", theme: "experience" },
  { id: "contact", theme: "contact" },
  { id: "connect", theme: "connect" },
];

const HomePage = () => {
  const shellRef = useRef(null);
  const [scrollTheme, setScrollTheme] = useState("home");

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -60px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId = 0;

    const updateScrollScene = () => {
      frameId = 0;

      const shell = shellRef.current;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollableDistance = Math.max(documentHeight - window.innerHeight, 1);
      const progress = Math.min(window.scrollY / scrollableDistance, 1);
      const anchor = window.scrollY + window.innerHeight * 0.42;

      shell?.style.setProperty("--scroll-progress", progress.toFixed(4));
      shell?.style.setProperty(
        "--scroll-shift",
        `${(progress * 48 - 24).toFixed(2)}vw`
      );

      const activeTheme = sectionThemes.reduce((currentTheme, item) => {
        const section = document.getElementById(item.id);
        return section && section.offsetTop <= anchor ? item.theme : currentTheme;
      }, "home");

      setScrollTheme((currentTheme) =>
        currentTheme === activeTheme ? currentTheme : activeTheme
      );
    };

    const requestUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateScrollScene);
      }
    };

    updateScrollScene();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div
      ref={shellRef}
      className="site-shell min-h-screen text-slate-100"
      data-scroll-theme={scrollTheme}
    >
      <Navbar />
      <main>
        <Header />
        <About />
        <TechStack />
        <Portfolio />
        <InternshipSection />
        <StatsBanner />
        <ContactForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
