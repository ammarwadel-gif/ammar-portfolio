"use client";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

const handleDownloadCV = () => {
  const link = document.createElement("a");
  link.href = "/files/Ammar-CV.pdf";
  link.download = "Ammar-CV.pdf";
  link.click();
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero onDownloadCV={handleDownloadCV} />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
    </main>
  );
}