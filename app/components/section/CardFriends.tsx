"use client";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { SiLinkedin } from "react-icons/si";
import { FaImagePortrait } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { Friends } from "@/app/data/Friends";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { useFadeIn } from "@/app/components/FramerMotion/Variants";
import "swiper/css";
import "swiper/css/pagination";

export default function CardFriends() {
  return (
    <motion.section
      className="grid place-items-center w-full"
      variants={useFadeIn("up", 0.5)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.7 }}
    >
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
        pagination={{
          clickable: true,
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay]}
        className="p-10 w-full"
      >
        {Friends.map((friend, index) => (
          <SwiperSlide key={index}>
            <figure className="bg-secondary/70 backdrop-blur-[3px] rounded-2xl shadow-lg overflow-hidden transition duration-300 hover:rotate-0">
              <blockquote className="p-8">
                <div
                  className={`flex justify-between mb-6 ${friend.svgColors}`}
                >
                  <svg width="45" height="36" className="fill-current">
                    <path d="M13.415.001C6.07 5.185.887 13.681.887 23.041c0 7.632 4.608 12.096 9.936 12.096 5.04 0 8.784-4.032 8.784-8.784 0-4.752-3.312-8.208-7.632-8.208-.864 0-2.016.144-2.304.288.72-4.896 5.328-10.656 9.936-13.536L13.415.001zm24.768 0c-7.2 5.184-12.384 13.68-12.384 23.04 0 7.632 4.608 12.096 9.936 12.096 4.896 0 8.784-4.032 8.784-8.784 0-4.752-3.456-8.208-7.776-8.208-.864 0-1.872.144-2.16.288.72-4.896 5.184-10.656 9.792-13.536L38.183.001z"></path>
                  </svg>
                  <div className="flex flex-row items-center gap-4">
                    <a
                      href={friend.socialLinks.instagram}
                      className={friend.iconColors}
                    >
                      <AiFillInstagram />
                    </a>
                    <a
                      href={friend.socialLinks.github}
                      className={friend.iconColors}
                    >
                      <FaGithub />
                    </a>
                    <a
                      href={friend.socialLinks.linkedin}
                      className={friend.iconColors}
                    >
                      <SiLinkedin />
                    </a>
                  </div>
                </div>
                <p className="text-lg">{friend.description}</p>
              </blockquote>
              <div
                className={`flex justify-between items-center px-10 py-5 bg-gradient-to-tr ${friend.bgColors}`}
              >
                <div className="flex items-center gap-5">
                  <div className="rounded-full border-4 w-14 h-13 border-gray-300">
                    <Image
                      src={friend.image || "/assets/svg/noavatar.svg"}
                      alt={friend.alt}
                      height={400}
                      width={400}
                      className="rounded-full"
                    />
                  </div>
                  <figcaption className="text-white">
                    <h3 className="font-bold">{friend.name}</h3>
                    <p className="opacity-70">{friend.role}</p>
                  </figcaption>
                </div>
                <a
                  href={friend.socialLinks.portfolio}
                  className="text-white/50 hover:text-white/80 transition-all duration-300 text-3xl"
                >
                  <FaImagePortrait />
                </a>
              </div>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.section>
  );
}
