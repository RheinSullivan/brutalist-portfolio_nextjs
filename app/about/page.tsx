import Image from "next/image";
import React from "react";
import {
  FaGithub,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import { SiThreads } from "react-icons/si";
import WorkExperiences from "../components/section/WorkExperiences";
import Educations from "../components/section/Educations";
import Courses from "../components/section/Courses";
import Languages from "../components/section/Languages";
import GithubCommit from "../components/section/GithubCommit";
import Link from "next/link";

const socials = [
  { icon: <FaGithub />, link: "" },
  { icon: <FaInstagram />, link: "" },
  { icon: <FaTiktok />, link: "" },
  { icon: <FaYoutube />, link: "" },
  { icon: <FaLinkedin />, link: "" },
  { icon: <FaTwitter />, link: "" },
  { icon: <SiThreads />, link: "" },
];

export default function AboutPages() {
  return (
    <section className="flex flex-col mt-20 lg:mt-[95px] min-h-[75vh] mb-[71px] lg:min-h-[80vh]">
      <div className="container mx-auto z-10">
        <div className="flex flex-col gap-y-8 gap-x-12 lg:flex-row lg:items-start">
          <aside className="w-full lg:w-[32%] flex flex-col space-y-5 border rounded-md border-red p-8 bg-secondary/50 backdrop-blur-sm">
            <div className="whitespace-pre text-center py-4">
              <Image
                src="/assets/images/jhondoe-skills.png"
                alt="Jhon Doe About Images"
                width={750}
                height={750}
              />
            </div>
            <figcaption className="space-y-2 text-center border-t border-red pt-4">
              <h2 className="text-xl font-bold">
                <em>Jhon Doe</em> B.Eng
              </h2>
              <p className="text-xs opacity-60">Software Engineer</p>
            </figcaption>
            <div className="flex items-center justify-center px-5">
              <button className="btn btn-sm lg:btn-lg">Download CV</button>
            </div>
            <div className="flex items-center justify-center gap-x-2 px-5 text-xs border-t border-red pt-4">
              {socials.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className="p-1 rounded-full border border-red bg-gray-300 text-red hover:scale-110 transition-transform duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <div className="space-y-1 text-xs">
              <div>Frontend: Next.js & Tailwindcss</div>
              <div>Backend: Nest.js & Zod</div>
              <div>Database: Mongoose</div>
            </div>
          </aside>
          <div className="w-full lg:w-[68%] flex flex-col space-y-5 text-justify">
            <div className="flex items-center gap-3 border-b border-red font-bold text-2xl uppercase pb-2">
              <span>About</span>
              <span className="text-red">Me</span>
            </div>
            <blockquote className="flex flex-col gap-2">
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua Ut
                enim ad minim veniam quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur Excepteur sint occaecat
                cupidatat non proident sunt in culpa qui officia deserunt mollit
                anim id est laborum
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum
                dolores hic dolor at! Quae quis, distinctio corporis sint sequi
                quas ipsa numquam consequatur aspernatur facere eligendi error
                incidunt magni porro.
              </p>
            </blockquote>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WorkExperiences />
              <Educations />
            </div>
            <GithubCommit />
            <div className="flex items-center gap-x-2 text-xs border-t border-red pt-4">
              <Link href="/skill" className="btn py-2 px-5 text-sm font-normal">
                My Skills
              </Link>
              <Link
                href="/contact"
                className="text-gradient text-sm lg:btn-link font-normal"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center my-10 flex-col">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-6">
            <Courses />
            <Languages />
          </div>
        </div>
      </div>
    </section>
  );
}
