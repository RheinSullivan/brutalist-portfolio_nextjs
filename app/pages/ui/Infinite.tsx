import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";

interface InfiniteItem {
  name: string;
  link: string;
}

export default function Infinite() {
  const [infiniteHorizon, setInfiniteHorizon] = useState<InfiniteItem[]>([]);

  useEffect(() => {
    const fetchinfiniteHorizon = async () => {
      try {
        // NextJs API
        const response = await fetch(`/api/infinite`);
        // NestJs API
        // const response = await fetch(`${process.env.API}/api/infinite`);
        const data = await response.json();
        setInfiniteHorizon(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchinfiniteHorizon();
  }, []);

  return (
    <motion.section
      className="overflow-hidden pt-10 md:py-8"
      variants={useFadeIn("up", 0.5)}
      initial="hidden"
      whileInView={"show"}
      viewport={{ once: false, amount: 0.7 }}
    >
      <div className="relative flex flex-col items-center justify-center overflow-hidden py-3 bg-gradient-to-br from-red to-gray-900 md:-rotate-1">
        <div className="group flex flex-row overflow-hidden p-2 gap-[1rem] duration-300">
          {infiniteHorizon.map((item, index) => (
            <div
              key={index}
              className="flex flex-row shrink-0 justify-around gap-[1rem] space-x-[1rem] animate-marquee items-center"
            >
              <span className="px-4 font-bold text-white">
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  {item.name}
                </a>
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#fff"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-sparkle"
              >
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
              </svg>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
