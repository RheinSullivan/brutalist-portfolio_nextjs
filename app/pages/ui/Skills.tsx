"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import Image from "next/image";
import SecondWeb from "@/public/assets/images/project/web-second.png";
import JhonDoe from "@/public/assets/images/jhondoe-skills.png";
import MyWebsite from "@/public/assets/images/sourcecode.png";
import NextJS from "@/public/assets/stack/nextjs-text.svg";
import NestJS from "@/public/assets/stack/nestjs.svg";
import TailwindCSS from "@/public/assets/stack/tailwindcss.svg";

interface StackItem {
  id: number;
  name: string;
  logo: string;
}

interface StackData {
  programmingLanguages: StackItem[];
  libraryFrameworks: StackItem[];
}

export default function Skills() {
  const [stack, setStack] = useState<StackData>({
    programmingLanguages: [],
    libraryFrameworks: [],
  });

  useEffect(() => {
    async function fetchData() {
      // NextJs API
      const response = await fetch(`/api/stack`);
      // NestJs API
      // const response = await fetch(`${process.env.API}/api/stack`);
      const data: StackData = await response.json();
      setStack(data);
    }
    fetchData();
  }, []);

  return (
    <section
      className="section min-h-[75vh] mb-[60px] flex-col py-28"
      id="skills"
    >
      <div className="container mx-auto">
        {/* Grid Card */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          <motion.div
            className="col-span-1"
            variants={useFadeIn("right", 0.4)}
            initial="hidden"
            whileInView={"show"}
          >
            <div className="card_skills">
              <div className="overflow-hidden p-4 lg:p-6">
                <h2 className="text-xl font-semibold text-center italic mb-8 lg:text-2xl">
                  Tech <span className="text-red">Stack</span>
                </h2>
                {/* Programming Languages */}
                <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                  <ul
                    className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-scroll-right"
                    aria-hidden="true"
                  >
                    {stack.programmingLanguages
                      .concat(stack.programmingLanguages)
                      .map((item, index) => (
                        <li key={index}>
                          <div className="relative p-3 rounded-xl border-2 border-dashed border-teal-400">
                            <Image
                              className="relative z-10 transition duration-300 hover:scale-125"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                            <Image
                              className="absolute top-3 blur-md transition duration-300"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                          </div>
                        </li>
                      ))}
                  </ul>
                  <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-scroll-right">
                    {stack.programmingLanguages
                      .concat(stack.programmingLanguages)
                      .map((item, index) => (
                        <li key={index}>
                          <div className="relative p-3 rounded-xl border-2 border-dashed border-teal-400">
                            <Image
                              className="relative z-10 transition duration-300 hover:scale-125"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                            <Image
                              className="absolute top-3 blur-md transition duration-300"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                          </div>
                        </li>
                      ))}
                  </ul>
                </div>
                {/* Library & Frameworks */}
                <div className="mt-8 w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                  <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-scroll-left">
                    {stack.libraryFrameworks
                      .concat(stack.libraryFrameworks)
                      .map((item, index) => (
                        <li key={index}>
                          <div className="relative p-3 rounded-xl border-2 border-dashed border-teal-400">
                            <Image
                              className="relative z-10 transition duration-300 hover:scale-125"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                            <Image
                              className="absolute top-3 blur-md transition duration-300"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                          </div>
                        </li>
                      ))}
                  </ul>
                  <ul
                    className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-scroll-left"
                    aria-hidden="true"
                  >
                    {stack.libraryFrameworks
                      .concat(stack.libraryFrameworks)
                      .map((item, index) => (
                        <li key={index}>
                          <div className="relative p-3 rounded-xl border-2 border-dashed border-teal-400">
                            <Image
                              className="relative z-10 transition duration-300 hover:scale-125"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                            <Image
                              className="absolute top-3 blur-md transition duration-300"
                              src={item.logo}
                              alt={item.name}
                              width={40}
                              height={40}
                            />
                          </div>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="col-span-1 lg:col-span-1 card_skills group"
            variants={useFadeIn("down", 0.4)}
            initial="hidden"
            whileInView={"show"}
          >
            <div className="p-4 lg:p-6">
              <h2 className="text-xl lg:text-2xl font-semibold group-hover:translate-x-4 transition duration-300">
                My second portfolio website, open source
              </h2>
              <div className="rounded-md h-48 translate-y-8 overflow-hidden">
                <a href="https://example.com/">
                  <Image
                    src={SecondWeb}
                    alt="Second Website"
                    className="w-full scale-105 transition duration-300 object-cover group-hover:scale-100"
                    title="My second portfolio website, open source"
                  />
                </a>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="lg:row-span-2 card_skills"
            variants={useFadeIn("left", 0.4)}
            initial="hidden"
            whileInView={"show"}
          >
            <div className="flex flex-col gap-5 justify-between h-full overflow-hidden">
              <div className="p-4 lg:p-6">
                <h2 className="text-xl lg:text-2xl font-semibold text-center text-red">
                  Warning!
                </h2>
                <p className="mt-5 underline decoration-dashed underline-offset-8 decoration-teal-600 text-sm md:text-lg leading-loose tracking-wide">
                  The stack that is displayed next to, does not mean that I am a
                  professional, I am still in the learning stage, and I am still
                  a beginner in all fields that are on this website information,
                  thanks.
                </p>
              </div>
              <div className="overflow-hidden rounded-xl group bottom-0">
                <Image
                  src={JhonDoe}
                  className="object-cover transition duration-300 group-hover:scale-105"
                  alt="Jhon Doe"
                  title="Jhon Doe"
                />
              </div>
            </div>
          </motion.div>
          <motion.div
            className="group card_skills lg:col-span-2"
            variants={useFadeIn("up", 0.4)}
            initial="hidden"
            whileInView={"show"}
          >
            <div className="relative overflow-hidden flex flex-col justify-around h-full lg:flex-row gap-10 md:gap-0">
              <div className="flex flex-col justify-center items-start max-w-80 h-full md:h-auto p-8 md:p-4 group-hover:translate-x-4 transition duration-300">
                <h3 className="text-red tracking-[0.2em] text-sm font-semibold mb-1">
                  MY FRAMEWORK
                </h3>
                <h2 className="text-xl lg:text-2xl font-semibold text-white">
                  This website is developed using technology
                </h2>
                <div className="flex justify-center items-center mt-5 gap-5">
                  <a href="https://nextjs.org/">
                    <Image
                      src={NextJS}
                      alt="Next.js Logo"
                      className="transition duration-300 hover:scale-110"
                      height={100}
                      width={100}
                    />
                  </a>
                  <a href="https://nestjs.com/">
                    <Image
                      src={NestJS}
                      alt="Nest.js Logo"
                      className="transition duration-300 hover:scale-110"
                      height={50}
                      width={50}
                    />
                  </a>
                  <a href="https://tailwindcss.com/">
                    <Image
                      src={TailwindCSS}
                      alt="tailwindcss Logo"
                      className="transition duration-300 hover:scale-110"
                      height={60}
                      width={60}
                    />
                  </a>
                </div>
              </div>
              <div className="-mt-10 md:mt-0 lg:translate-y-8 self-end md:-translate-x-4 rounded-md">
                <Image
                  className="w-[360px] md:w-[420px] group-hover:-translate-y-4 transition duration-300"
                  src={MyWebsite}
                  alt="Webiste"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
