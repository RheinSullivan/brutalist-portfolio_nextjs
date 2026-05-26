import CardFriends from "@/app/components/section/CardFriends";
import React from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";

export default function Feedback() {
  return (
    <section
      className="section flex-col justify-center w-full h-full"
      id="feedback"
    >
      <div className="container mx-auto space-y-10">
        <motion.div
          className="flex flex-col justify-center pb-10"
          variants={useFadeIn("down", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.7 }}
        >
          <span className="block w-[70px] h-1 bg-white" />
          <h1 className="text-2xl pt-10 pb-3 font-bold text-red uppercase md:text-4xl">
            Collaboration
          </h1>
          <p>Collaborate to create innovation and build the future together.</p>
        </motion.div>
        {/* Card */}
        <CardFriends />
      </div>
    </section>
  );
}
