"use client";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

const handleDownloadCV = () => {
  const link = document.createElement("a");
  link.href = "/files/Ammar-CV.pdf";
  link.download = "Ammar-CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero onDownloadCV={handleDownloadCV} />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
    </main>
  );
}