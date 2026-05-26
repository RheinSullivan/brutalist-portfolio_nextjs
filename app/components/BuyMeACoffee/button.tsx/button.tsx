import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function BuyMeACoffeeButton() {
  return (
    <button className="flex">
      <motion.a
        href="https://buymeacoffee.com/jhondoe"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full inline-flex items-center bg-yellow-500 hover:bg-coffee fixed right-6 bottom-24 md:right-8 md:bottom-17 z-50 transition duration-250 transform scale-100"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
      >
        <Image
          src="https://cdn.buymeacoffee.com/widget/assets/coffee%20cup.svg"
          alt="Buy Me a Coffee Icons"
          title="Buy me a coffee button"
          className="size-7 md:size-10"
          height={500}
          width={500}
        />
      </motion.a>
    </button>
  );
}
