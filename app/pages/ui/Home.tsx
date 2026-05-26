"use client";
import React from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import Image from "next/image";
import SocialMediaButton, {
  socialMediaLinks,
} from "@/app/components/button/SocialMediaButton";
import HomeImages from "@/public/assets/images/jhondoe-home.png";

export default function Home() {
  return (
    <section
      className="flex mt-20 lg:mt-[95px] min-h-[75vh] mb-[71px] lg:min-h-[80vh]"
      id="home"
    >
      <div className="container mx-auto z-10">
        <figure className="flex flex-col gap-y-8 gap-x-12 lg:flex-row lg:items-center">
          <article className="flex-1 text-start items-start font-secondary pb-5 mr-10 lg:text-left">
            <motion.figcaption
              variants={useFadeIn("right", 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.7 }}
            >
              <h6 className="text-[12px] mt-5 mb-3 lg:text-[15px] lg:mt-3 lg:mb-4">
                My Profile
              </h6>
              <h3 className="text-[17px] mb-3 font-medium lg:text-[22px]">
                Hello, It&apos;s Me
              </h3>
              <h1 className="text-[45px] lg:text-[75px] mb-6 lg:mb-12 italic font-bold leading-[0.8]">
                Jhon Doe
              </h1>
              <h2 className="mb-3 text-[20px] lg:text-[25px] font-secondary font-semibold leading-[1]">
                <span className="mr-2"> I&apos;m a</span>
                <TypeAnimation
                  sequence={[
                    "Fullstack Developer",
                    2000,
                    "Game Developer",
                    2000,
                    "3D Modeler",
                    2000,
                    "Mobile Developer",
                    2000,
                    "UI/UX Design",
                    2000,
                  ]}
                  speed={50}
                  className="text-red"
                  wrapper="span"
                  repeat={Infinity}
                />
              </h2>
              <p className="mb-8 text-[14px] leading-6 lg:leading-8 lg:text-[17px] m-auto lg:ml-0 lg:mr-12">
                Welcome to this website, I am a student of the Informatics
                Engineering program, at one of the universities in Indonesia,
                and I am also a member of the creative technology team, Example
                Studio.
              </p>
            </motion.figcaption>
            <div className="flex gap-x-6 items-center mx-auto pt-5 lg:pt-0 lg:mx-0">
              <Link to="about" smooth spy offset={10}>
                <motion.button
                  className="btn btn-sm lg:btn-lg"
                  variants={useFadeIn("up", 0.5)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.7 }}
                >
                  Read More...
                </motion.button>
              </Link>
              <Link to="project" smooth spy offset={10}>
                <motion.button
                  className="text-gradient text-[13px] lg:btn-link"
                  variants={useFadeIn("down", 0.5)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.7 }}
                >
                  My Project
                </motion.button>
              </Link>
            </div>
            {/* Social Media */}
            <div className="flex pt-28 text-[16px] lg:text-[18px] lg:mb-0 gap-x-3 lg:gap-x-5 mx-auto lg:mx-0 lg:pt-28">
              {socialMediaLinks.map(
                ({ href, icon, animation, delay }, index) => (
                  <SocialMediaButton
                    key={index}
                    href={href}
                    icon={icon}
                    animation={animation}
                    delay={delay}
                  />
                ),
              )}
            </div>
          </article>
          <motion.div
            className="flex-1 max-w-[1024px] lg:flex lg:max-w-[512px]"
            variants={useFadeIn("left", 0.5)}
            initial="hidden"
            whileInView="show"
          >
            <Image
              src={HomeImages}
              alt="Jhon Doe Images"
              title="Jhon Doe Images"
            />
          </motion.div>
        </figure>
      </div>
    </section>
  );
}
