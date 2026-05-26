"use client";
import React from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import {
  FaGithub,
  FaYoutube,
  FaBloggerB,
  FaTiktok,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { SiThreads } from "react-icons/si";

export const socialMediaLinks: SocialMediaButtonProps[] = [
  {
    href: "https://github.com/jhondoe",
    icon: <FaGithub />,
    animation: "down",
    delay: 0.2,
  },
  {
    href: "https://www.youtube.com/@jhondoe",
    icon: <FaYoutube />,
    animation: "up",
    delay: 0.4,
  },
  {
    href: "https://www.instagram.com/jhondoe/",
    icon: <BiLogoInstagramAlt />,
    animation: "down",
    delay: 0.6,
  },
  {
    href: "https://www.tiktok.com/@jhondoe",
    icon: <FaTiktok />,
    animation: "down",
    delay: 1.0,
  },
  {
    href: "https://www.linkedin.com/in/jhondoe30",
    icon: <FaLinkedinIn />,
    animation: "up",
    delay: 1.2,
  },
  {
    href: "https://jhondoe30.blogspot.com/",
    icon: <FaBloggerB />,
    animation: "down",
    delay: 1.4,
  },
  {
    href: "https://twitter.com/jhondoe",
    icon: <FaTwitter />,
    animation: "up",
    delay: 1.6,
  },
  {
    href: "https://www.threads.net/@jhondoe",
    icon: <SiThreads />,
    animation: "down",
    delay: 1.6,
  },
];

interface SocialMediaButtonProps {
  href: string;
  icon: React.ReactNode;
  animation: "up" | "down";
  delay: number;
}

export default function SocialMediaButton({
  href,
  icon,
  animation,
  delay,
}: SocialMediaButtonProps) {
  return (
    <motion.a
      href={href}
      variants={useFadeIn(animation, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.7 }}
      className="text-red hover:text-gray-200"
    >
      {icon}
    </motion.a>
  );
}
