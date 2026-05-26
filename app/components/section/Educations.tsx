"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const data = [
  {
    campus: "Example University",
    major: "Bachelor of Informatics Engineering",
    year: "2021 - 2025",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
  },
  {
    campus: "Example University",
    major: "Bachelor of Informatics Engineering",
    year: "2020 - 2021",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
  },
  {
    campus: "Example University",
    major: "Bachelor of Informatics Engineering",
    year: "2019 - 2020",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
  },
];

export default function Educations() {
  return (
    <div className="flex flex-col p-4 space-y-3 rounded-md border border-red bg-secondary/50 backdrop-blur-sm">
      <h3 className="text-xs border-b border-red font-bold uppercase pb-2">
        My <span className="text-red">Education</span>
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
                  <span>{item.campus}</span>
                  <span className="text-[8px] opacity-60">{item.major}</span>
                </div>
                <span>{item.year}</span>
              </div>
              <div>{item.desc}</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
