import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import "swiper/css";
import "swiper/css/pagination";

interface Project {
  id: string;
  list: string;
  stackFE: string;
  stackStyling: string;
  name: string;
  image: string;
  title: string;
  demoLink: string;
  scLinks: string;
}

interface CardProjectProps {
  activeTab: string;
}

export default function CardProject({ activeTab }: CardProjectProps) {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // NextJs API
        const response = await fetch("/api/projects");
        // NestJs API
        // const response = await fetch(`${process.env.API}/api/project`);
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(
    (project) => activeTab === "all" || project.id === activeTab,
  );

  return (
    <motion.section
      className="w-full p-5"
      variants={useFadeIn("up", 0.1)}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: false, amount: 0.7 }}
    >
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay]}
        className="w-full"
      >
        {filteredProjects.map((project, index) => (
          <SwiperSlide key={project.id + index}>
            <div className="relative flex justify-center">
              <div className="w-[23.5rem] h-[23.5rem] rounded-[1.25rem] border-[0.5rem] border-gray-600 overflow-hidden relative group">
                <Image
                  src={project.image}
                  alt={project.title}
                  title={project.title}
                  className="w-full h-full object-cover object-center transition duration-300 ease-in-out group-hover:scale-110"
                  width={400}
                  height={400}
                />
              </div>
              <div className="absolute right-0 bottom-0 w-[12.5rem] h-[3.75rem] flex items-center justify-center bg-secondary border-t-[0.5rem] border-l-[0.5rem] border-gray-600 rounded-tl-[1rem] p-[0.3rem]">
                <a
                  href={project.scLinks}
                  title="To view the source code, please click here!"
                  className="bg-gray-600 p-[0.3rem] px-[0.625rem] w-[95%] flex flex-row gap-x-3 justify-center items-center rounded-md hover:bg-gray-200"
                >
                  <Image
                    src={project.stackFE}
                    alt="Stack Logo"
                    height={25}
                    width={25}
                  />
                  <Image
                    src={project.stackStyling}
                    alt="Stack Logo"
                    height={25}
                    width={25}
                  />
                </a>
              </div>
              <div className="absolute top-0 left-0 w-[12.5rem] h-[3.75rem] flex justify-center items-center bg-secondary border-b-[0.5rem] border-r-[0.5rem] border-gray-600 rounded-br-[1rem] p-[0.3rem]">
                <a
                  href={project.demoLink}
                  title="To view a demo, please click this!"
                  className="bg-gray-600 text-gray-200 p-[0.3rem] px-[0.625rem] w-[95%] flex justify-center items-center rounded-md hover:bg-gray-200 hover:text-background transition-all duration-300"
                >
                  <h2 className="font-semibold text-base">
                    {project.name.length > 16
                      ? project.name.substring(0, 16) + "..."
                      : project.name}
                  </h2>
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.section>
  );
}
