"use client";

const Navbar = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const links = ["About", "Skills", "Experience", "Projects", "Certifications", "Achievements", "Contact"];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <button onClick={() => scrollTo("hero")} className="text-2xl font-bold text-gradient">
          Ammar
        </button>
        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;