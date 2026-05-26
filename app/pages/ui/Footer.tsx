import React from "react";
import Logo from "@/public/assets/images/jhondoe-footer.png";
import JhonDoe from "@/public/assets/images/jhondoe-tab.png";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import Image from "next/image";
import { menuItems } from "@/app/data/MenuItems";
import { Link } from "react-scroll";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoWhatsapp } from "react-icons/io5";

interface LegalLinks {
  name: string;
  link: string;
}

interface MyTeams {
  name: string;
  link: string;
}

export default function Footer() {
  const legalLinks: LegalLinks[] = [
    { name: "Terms of Service", link: "#" },
    { name: "Privacy Policy", link: "#" },
    { name: "Security", link: "#" },
  ];

  const myTeams: MyTeams[] = [
    { name: "Example Team", link: "https://7togk.id/" },
    { name: "Example.js", link: "https://gaman.7togk.id/" },
    { name: "Example Studio", link: "#" },
  ];

  return (
    <footer className="flex flex-col pt-8 lg:pt-24 w-full">
      <div className="flex flex-col w-full items-center justify-center px-4 md:px-12">
        <div className="container mx-auto">
          <div className="flex flex-col justify-between items-start md:items-center gap-5 md:flex-row">
            <motion.figure
              variants={useFadeIn("right", 0.5)}
              initial="hidden"
              whileInView={"show"}
              className="flex flex-col gap-y-2"
            >
              <div className="flex gap-x-3 items-center">
                <Image
                  src={JhonDoe}
                  alt="Logo"
                  className="w-14 h-14"
                  height={1024}
                  width={1024}
                />
                <figcaption className="flex flex-col my-3">
                  <h2 className="text-2xl font-bold text-red">
                    Jhon Doe
                  </h2>
                  <p className="text-sm italic">
                    Jhon Doe
                  </p>
                </figcaption>
              </div>
              <blockquote className="flex items-baseline text-3xl font-bold">
                Born in darkness <br /> Forget by pain, rising unbroken.
              </blockquote>
              <div className="flex gap-x-4 items-center text-sm mt-10">
                <a
                  href="https://www.instagram.com/jhondoe/"
                  target="_blank"
                  className="flex gap-x-2 items-center hover:underline"
                >
                  <span className="bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-500 text-lg rounded-md p-[3px]">
                    <IoLogoInstagram />
                  </span>
                  @jhondoe
                </a>
                <a
                  href="https://wa.me/15550100"
                  target="_blank"
                  className="flex gap-x-2 items-center hover:underline"
                >
                  <span className="bg-green-500 text-lg rounded-md p-[3px]">
                    <IoLogoWhatsapp />
                  </span>
                  +1 555-0100
                </a>
              </div>
            </motion.figure>
            <motion.nav
              variants={useFadeIn("left", 0.5)}
              initial="hidden"
              whileInView={"show"}
              className="grid grid-cols-1 gap-y-8 gap-x-14 md:grid-cols-3"
            >
              <div className="flex flex-col gap-y-1 items-start">
                <h2 className="text-lg font-bold mb-3">Navigation</h2>
                {menuItems.map((menu, index) => (
                  <Link
                    key={index}
                    to={menu.id}
                    className="cursor-pointer text-gray-400 text-base flex justify-center"
                  >
                    {menu.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-y-1 items-start">
                <h2 className="text-lg font-bold mb-3">Legal</h2>
                {legalLinks.map((links, index) => (
                  <Link
                    key={index}
                    to={links.link}
                    className="cursor-pointer text-gray-400 text-base flex justify-center"
                  >
                    {links.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-y-1 items-start">
                <h2 className="text-lg font-bold mb-3">My Team</h2>
                {myTeams.map((teams, index) => (
                  <a
                    key={index}
                    href={teams.link}
                    className="cursor-pointer text-gray-400 text-base flex justify-center"
                  >
                    {teams.name}
                  </a>
                ))}
              </div>
            </motion.nav>
          </div>
        </div>
      </div>
      <div className="py-4 mt-8 lg:mt-14 w-full bg-secondary/70 backdrop-blur-[3px]">
        <div className="container mx-auto">
          <div className="flex flex-col py-3 lg:py-0 lg:flex-row items-center justify-center md:justify-between">
            {/* Logo Copyright */}
            <motion.div
              variants={useFadeIn("right", 0.5)}
              initial="hidden"
              whileInView={"show"}
              className="lg:w-[175px] lg:h-[24px] w-[160px] h-[22px]"
            >
              <Image
                src={Logo}
                alt="Copyright Jhon Doe"
                title="Copyright Jhon Doe"
              />
            </motion.div>
            {/* Title Copyright */}
            <motion.h2
              variants={useFadeIn("left", 0.5)}
              initial="hidden"
              whileInView={"show"}
              className="text-[13px] lg:text-base"
            >
              &#169; 2022 - {new Date().getFullYear()} Jhon Doe. All right
              recevied.
            </motion.h2>
          </div>
        </div>
      </div>
    </footer>
  );
}
