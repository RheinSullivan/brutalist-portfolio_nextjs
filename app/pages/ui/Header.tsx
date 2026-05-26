"use client";
import React, { useEffect, useState } from "react";
import Icon from "@/public/assets/images/logo_header.png";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Header() {
  const navigate = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${scrolled ? "bg-secondary/70 backdrop-blur" : "bg-transparent"} py-1 fixed w-full z-20`}
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <motion.button
            onClick={() => navigate.push("/")}
            initial="hidden"
            variants={useFadeIn("right", 0.5)}
            whileInView="show"
          >
            <Image
              src={Icon}
              alt="Jhon Doe logo header"
              className="w-[180px] lg:w-[200px]"
              title="Jhon Doe logo"
            />
          </motion.button>
          <Link to="contact" smooth={true} duration={500}>
            <motion.button
              className="btn btn-sm lg:btn-header"
              initial="hidden"
              variants={useFadeIn("left", 0.5)}
              whileInView="show"
            >
              Contact Me
            </motion.button>
          </Link>
        </div>
      </div>
    </header>
  );
}
