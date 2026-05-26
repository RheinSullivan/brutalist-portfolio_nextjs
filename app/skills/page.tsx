"use client";
import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiMail } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { SiNextdotjs } from "react-icons/si";
import { RiArrowRightUpLine } from "react-icons/ri";
import {
  SiExpress,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiCplusplus,
  SiFigma,
  SiVite,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiGithub,
} from "react-icons/si";
import GeneralExpertise from "../components/section/GeneralExpertise";
import StackSkills from "../components/section/StackSkills";

const skills = [
  { icon: SiExpress, color: "#ffffff", label: "Express" },
  { icon: SiMongodb, color: "#4CAF50", label: "MongoDB" },
  { icon: SiNodedotjs, color: "#68A063", label: "Node.js" },
  { icon: SiReact, color: "#61DAFB", label: "React" },
  { icon: SiCplusplus, color: "#659AD2", label: "C++" },
  { icon: SiFigma, color: "#F24E1E", label: "Figma" },
  { icon: SiVite, color: "#646CFF", label: "Vite" },
  { icon: SiHtml5, color: "#E44D26", label: "HTML5" },
  { icon: SiCss3, color: "#264DE4", label: "CSS3" },
  { icon: SiJavascript, color: "#F7DF1E", label: "JS" },
  { icon: SiGithub, color: "#ffffff", label: "GitHub" },
  { icon: SiNextdotjs, color: "#ffffff", label: "OpenAI" },
];

const generalSkills = [
  {
    title: "Turu",
    description: "Able to think creatively in solving problems",
  },
];

const expertiseSkills = [
  {
    title: "Developer Ngantukan",
    description:
      "Proficient in building responsive and interactive web interfaces",
  },
];

const marqueeItems = Array(8).fill("NEW PROJECT");

function ArrowBtn({ href }: { href: string }) {
  return (
    <Link href={href} className="skills-arrow-btn">
      <RiArrowRightUpLine size={20} strokeWidth={1.5} />
    </Link>
  );
}

export default function SkillsPage() {
  return (
    <section className="mt-20 lg:mt-[95px] min-h-[75vh] mb-[71px] lg:min-h-[80vh]">
      <div className="container mx-auto z-10">
        <div className="skills-bento-top">
          {/* Skills Info */}
          <div className="row-span-2 border border-red rounded-2xl p-7 flex flex-col justify-between bg-secondary/50 backdrop-blur-sm">
            <div>
              <p className="skills-muted-text text-sm mb-2">
                A Software Developer
              </p>
              <h1 className="text-4xl font-extrabold mb-4">
                <span>This</span> My
                <br />
                Skills
              </h1>
              <p className="skills-muted-text text-[13px] leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt
                ipsa voluptas exercitationem dolore atque laborum cum molestiae,
                pariatur possimus qui?
              </p>
            </div>
            <div className="flex justify-end">
              <ArrowBtn href="/abouts" />
            </div>
          </div>

          <div className="rounded-2xl py-5 md:py-0 border border-red flex items-center justify-center bg-secondary/50 backdrop-blur-sm">
            <a href="https://github.com" target="_blank">
              <FiGithub size={52} strokeWidth={1.4} />
            </a>
          </div>

          <div className="rounded-2xl py-5 md:py-0 border border-red flex items-center justify-center bg-secondary/50 backdrop-blur-sm">
            <a href="mailto:email@example.com">
              <FiMail size={52} strokeWidth={1.4} />
            </a>
          </div>

          {/* General & Expertise Skills */}
          <GeneralExpertise
            generalSkills={generalSkills}
            expertiseSkills={expertiseSkills}
          />

          <div className="rounded-2xl py-5 md:py-0 border border-red flex items-center justify-center bg-secondary/50 backdrop-blur-sm">
            <a href="https://linkedin.com" target="_blank">
              <FaLinkedinIn size={48} />
            </a>
          </div>

          <div className="rounded-2xl py-5 md:py-0 border border-red flex items-center justify-center bg-secondary/50 backdrop-blur-sm">
            <a href="https://instagram.com" target="_blank">
              <GrInstagram size={44} className="opacity-80" />
            </a>
          </div>
        </div>

        {/* Stack Skills */}
        <div className="skills-bento-bottom">
          <StackSkills skills={skills} />
          <div className="rounded-2xl border border-red p-5 overflow-hidden flex flex-col justify-between bg-secondary/50 backdrop-blur-sm">
            <div className="overflow-hidden mb-4">
              <div className="skills-marquee-track flex gap-6 whitespace-nowrap">
                {marqueeItems.concat(marqueeItems).map((text, index) => (
                  <span
                    key={index}
                    className="skills-marquee-text text-2xl font-black tracking-widest"
                  >
                    {text}
                  </span>
                ))}
              </div>
            </div>
            {/* Projects */}
            <div className="flex gap-4 mb-5">
              {[
                {
                  src: "/assets/images/project-meditation-1.png",
                  alt: "New Project 1",
                },
                {
                  src: "/assets/images/project-meditation-2.png",
                  alt: "New Project 2",
                },
              ].map(({ src, alt }) => (
                <div
                  key={src}
                  className="flex-1 h-36 rounded-xl overflow-hidden relative"
                >
                  <Image src={src} alt={alt} fill className="object-cover" />
                </div>
              ))}
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="skills-muted-text text-xs">Showcase</p>
                <p className="text-2xl font-bold">Projects</p>
              </div>
              <ArrowBtn href="/projects/id" />
            </div>
          </div>
          {/* 3D Models */}
          <div className="rounded-2xl border border-red p-5 flex flex-col justify-between bg-secondary/50 backdrop-blur-sm">
            <div className="w-full h-40 rounded-xl mb-5 relative overflow-hidden">
              <Image
                src="/assets/images/3d-art-donut.png"
                alt="3D Models Makkah"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="skills-muted-text text-xs">Hobbies</p>
                <p className="text-2xl font-bold">3D Models</p>
              </div>
              <ArrowBtn href="/projects/id" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
