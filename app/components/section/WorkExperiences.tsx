"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const data = [
  {
    company: "Venturium System Indonesia",
    role: "Java Developer",
    address:
      "Jl. Ciremai Raya No. 1, Sunyaragi, Kec. Kesambi, Kota Example City, Jawa Barat 45132",
    year: "2025 - Present",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    skills:
      "Java Message Service Enterprise JavaBeans Java Database Connectivity",
  },
  {
    company: "Venturium System Indonesia",
    role: "Java Developer",
    address:
      "Jl. Ciremai Raya No. 1, Sunyaragi, Kec. Kesambi, Kota Example City, Jawa Barat 45132",
    year: "2024 - 2025",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    skills:
      "Java Message Service Enterprise JavaBeans Java Database Connectivity",
  },
  {
    company: "Venturium System Indonesia",
    role: "Java Developer",
    address:
      "Jl. Ciremai Raya No. 1, Sunyaragi, Kec. Kesambi, Kota Example City, Jawa Barat 45132",
    year: "2023 - 2024",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    skills:
      "Java Message Service Enterprise JavaBeans Java Database Connectivity",
  },
];

export default function WorkExperiences() {
  return (
    <div className="flex flex-col p-4 space-y-3 rounded-md border border-red bg-secondary/50 backdrop-blur-sm">
      <h3 className="text-xs border-b border-red font-bold uppercase pb-2">
        <span className="text-red">Work</span> Experience
      </h3>
      <Swiper
        direction={"vertical"}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="h-[100px]"
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <div className="flex flex-col gap-[2px]">
                  <span title={item.address}>{item.company}</span>
                  <span className="text-[8px] opacity-60">{item.role}</span>
                </div>
                <span>{item.year}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span>{item.desc}</span>
                <span className="text-[8px]">Skills: {item.skills}</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
