import React, { useState, useEffect, useRef } from "react";

function Navbar() {
  const [active, setActive] = useState("home");

const homeRef = useRef<HTMLElement>(null);
const aboutRef = useRef<HTMLElement>(null);
const projectsRef = useRef<HTMLElement>(null);
const contactRef = useRef<HTMLElement>(null);


  const sections = [
    { id: "home", ref: homeRef },
    { id: "about", ref: aboutRef },
    { id: "projects", ref: projectsRef },
    { id: "service", ref: contactRef },
     { id: "service", ref: contactRef },
  ];

  const handleScroll = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    for (let section of sections) {
      const el = section.ref.current;
      if (el) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < bottom) {
          setActive(section.id);
        }
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = sections.map((s) => ({ id: s.id, label: s.id.charAt(0).toUpperCase() + s.id.slice(1) }));

  return (
    <>
      <nav className=" bg-white-900 dark:bg-black border rounded-full font-serif text-gray-600 p-4 flex justify-center space-x-6 z-50">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`hover:text-yellow-700 ${active === link.id ? "text-yellow-700 font-bold" : ""}`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      
    </>
  );
}

export default Navbar;
