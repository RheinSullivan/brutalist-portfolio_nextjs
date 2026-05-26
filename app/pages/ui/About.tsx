import React from "react";
import AboutImages from "@/public/assets/images/jhondoe-about.png";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import Image from "next/image";
import { Link } from "react-scroll";
import Infinite from "./Infinite";

export default function About() {
  return (
    <section
      className="section bg-secondary/70 backdrop-blur-[3px] flex-col"
      id="about"
    >
      <div className="container mx-auto">
        <figure className="flex flex-col-reverse lg:flex-row gap-20">
          <motion.div
            className="max-w-[1024px] lg:max-w-[512px] md: mx-auto lg:mx-0"
            variants={useFadeIn("right", 0.5)}
            initial="hidden"
            whileInView={"show"}
          >
            <Image
              src={AboutImages}
              alt="Jhon Doe Images"
              title="Jhon Doe Images"
            />
          </motion.div>
          <motion.figcaption
            className="flex flex-col items-start lg:text-left"
            variants={useFadeIn("left", 0.5)}
            initial="hidden"
            whileInView={"show"}
          >
            <div className="flex flex-col">
              <h2 className="text-4xl pt-0 lg:pt-36 lg:text-5xl font-semibold lg:font-extrabold italic mb-10 mt-12 lg:mt-0 relative before:absolute before:opacity-40 before:-top-[2rem] before:hidden before:lg:block">
                About <span className="text-red">Me</span>
              </h2>
              <h3 className="mb-3 font-semibold text-[24px] lg:text-[33px] lg:font-bold italic">
                Jhon Doe
              </h3>
              <p className="mb-14 text-[14px] leading-6 lg:leading-1 lg:text-base">
                My real name is Jhon Doe, and Jhon Doe is my
                stage name or the name I usually use in the gaming world. Other
                than that, my hobbies include playing guitar, playing virtual
                drumming on the Real Drum app, Parkour, BMX, watching anime, and
                many things I do including sleeping, hehe. Want to know my
                portfolio?
                <br />
                Click the button below, it will automatically move to my
                Portfolio!
              </p>
            </div>
            <button className="btn btn-lg flex items-center transition-all">
              <Link to="project" smooth={true} spy={true}>
                My Portfolio
              </Link>
            </button>
          </motion.figcaption>
        </figure>
      </div>
      <div className="block w-full">
        <Infinite />
      </div>
    </section>
  );
}
