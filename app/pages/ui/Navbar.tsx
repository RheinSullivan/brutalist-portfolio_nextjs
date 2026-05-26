"use client";
import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { menuItems } from "@/app/data/MenuItems";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.4,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    menuItems.forEach((menu) => {
      const element = document.getElementById(menu.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed -right-4 lg:right-0 px-4 top-0 h-screen w-32 flex justify-center items-center pb-0 z-50">
      <div className="container mx-auto">
        <motion.div
          className="py-7 lg:py-8 text-[30px] lg:text-3xl rounded-full bg-slate-950/40 text-gray-400 flex flex-col items-center justify-center gap-10 lg:gap-12 duration-300 lg:backdrop-blur-sm"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
        >
          {menuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.id}
              activeClass="active"
              smooth={true}
              offset={menu.offset}
              title={menu.name}
              className={`cursor-pointer flex items-center justify-center ${activeSection === menu.id ? "active" : "text-gray-400"}`}
            >
              <menu.icon />
            </Link>
          ))}
        </motion.div>
      </div>
    </nav>
  );
}
