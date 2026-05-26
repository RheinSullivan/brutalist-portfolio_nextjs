import React, { useState } from "react";
import { tabList } from "@/app/data/TabList";
import CardProject from "../section/CardProject";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";

export default function TabProject() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const handleTabClick = (id: string) => {
    setActiveTab(id);
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <motion.div
        className="flex w-[90%] md:w-[55%] py-5 bg-background border border-gray-500 rounded-md mt-12 mb-8"
        variants={useFadeIn("down", 0.1)}
        initial="hidden"
        whileInView={"show"}
        viewport={{ once: false, amount: 0.7 }}
      >
        <div className="flex flex-row px-5 gap-3 md:gap-5 md:justify-center items-center md:max-md:flex-wrap w-full overflow-x-auto">
          {tabList.map((tab) => (
            <button
              key={tab.id}
              className={`relative rounded-md px-4 py-2 transition-all whitespace-pre duration-300 border ${activeTab === tab.id ? "bg-red text-secondary" : "bg-secondary border-red text-white"}`}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </motion.div>
      <CardProject activeTab={activeTab} />
    </div>
  );
}
