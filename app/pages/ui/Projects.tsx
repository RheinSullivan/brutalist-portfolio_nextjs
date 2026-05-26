import TabProject from "@/app/components/button/TabProject";
import React from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";

export default function Projects() {
  return (
    <section
      className="section py-26 md:py-24 flex-col justify-center w-full h-full bg-secondary/70 backdrop-blur-[3px]"
      id="projects"
    >
      <div className="container mx-auto">
        {/* Heading */}
        <motion.div
          className="flex flex-col justify-center gap-6"
          variants={useFadeIn("down", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.7 }}
        >
          <span className="block w-[70px] h-1 bg-red" />
          <h1 className="text-2xl font-bold md:text-4xl uppercase">
            My <span className="text-red">Project</span>
          </h1>
          <span className="block w-[70px] h-1 bg-white ml-24 md:ml-[170px]" />
        </motion.div>
        <TabProject />
      </div>
    </section>
  );
}
