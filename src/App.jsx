import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WondersOfNature from "./components/WondersOfNature";
import ChoosingUs from "./components/ChoosingUs";
import VacationPerfect from "./components/VacationPerfect";
import ExploreNature from "./components/ExploreNature";
import About from "./components/About";
import Blogs from "./components/Blogs";
import BookNow from "./components/BookNow";
import ContactForm from "./components/ContactForm";
import { Compass, Github, Instagram, Twitter } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("Adventure");

  // Keep track of active section on scroll to highlight nav items naturally
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180; // offset for navbar height and breathing room

      const sections = [
        { name: "Adventure", id: "hero" },
        { name: "About", id: "about-page" },
        { name: "Blogs", id: "blogs-page" },
        { name: "Book Now", id: "book-now-page" }
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section.name);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTabChange = (item) => {
    setActiveTab(item);
    if (item === "Adventure") {
      scrollToSection("hero");
    } else if (item === "About") {
      scrollToSection("about-page");
    } else if (item === "Blogs") {
      scrollToSection("blogs-page");
    } else if (item === "Book Now") {
      scrollToSection("book-now-page");
    }
  };

  return (
    <div className="min-h-screen bg-adv-dark text-adv-ink" id="app-root-container">
      {/* Header/NavBar with active state control */}
      <Header activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* Core Applet Content Pages - Sequential Flow */}
      <main id="main-content-flow">
        {/* Intro Adventure Sections */}
        <div id="hero">
          <Hero />
        </div>
        <WondersOfNature />
        <ChoosingUs />
        <VacationPerfect />
        <ExploreNature />

        {/* Story, Legacy & Milestones */}
        <About />
        
        {/* Journals & Field logs */}
        <Blogs />
        
        {/* Registration & Calculations Base */}
        <BookNow />

        {/* Premium stewards contact form right before footer */}
        <ContactForm />
      </main>

      {/* Premium Footer matching the layout boundaries */}
      <footer className="border-t border-adv-ink/10 bg-adv-muted py-12 px-6 md:px-12 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-adv-gold/10 border border-adv-gold/30 flex items-center justify-center">
              <Compass className="w-4 h-4 text-adv-gold animate-spin-slow" />
            </div>
            <span className="text-sm font-sans text-adv-ink-muted">
              © 2026 Adventure Inc. All rights reserved.
            </span>
          </div>

          {/* Tag links - update tab state and smoothly scroll to the section */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-adv-ink-muted font-medium">
            <button onClick={() => handleTabChange("Adventure")} className="hover:text-adv-gold transition-colors cursor-pointer">Home</button>
            <button onClick={() => handleTabChange("About")} className="hover:text-adv-gold transition-colors cursor-pointer">About Us</button>
            <button onClick={() => handleTabChange("Blogs")} className="hover:text-adv-gold transition-colors cursor-pointer">Trail Blogs</button>
            <button onClick={() => handleTabChange("Book Now")} className="hover:text-adv-gold transition-colors cursor-pointer">Reserve Trip</button>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 rounded-full border border-adv-ink/15 bg-adv-card text-adv-ink-muted flex items-center justify-center hover:border-adv-gold hover:text-adv-gold transition-colors cursor-pointer shadow-sm" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full border border-adv-ink/15 bg-adv-card text-adv-ink-muted flex items-center justify-center hover:border-adv-gold hover:text-adv-gold transition-colors cursor-pointer shadow-sm" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full border border-adv-ink/15 bg-adv-card text-adv-ink-muted flex items-center justify-center hover:border-adv-gold hover:text-adv-gold transition-colors cursor-pointer shadow-sm" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
