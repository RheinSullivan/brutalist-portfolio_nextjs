"use client";

import React, { useMemo } from "react";
import { FaHeart, FaRegEye } from "react-icons/fa";
import { projectData } from "../../../data/projectData";

export default function ProjectHeader() {
  const { totalViews, totalLikes } = useMemo(() => {
    const totalViews = projectData.reduce(
      (acc, item) => acc + item.views,
      0
    );
    const totalLikes = projectData.reduce(
      (acc, item) => acc + item.likes,
      0
    );

    return { totalViews, totalLikes };
  }, []);

  return (
    <header>
      <h1 className="mt-5 text-4xl font-extrabold uppercase text-red">
        Projects
      </h1>

      <div className="mt-2 mb-6 text-base print:hidden">
        <div className="flex flex-wrap flex-row items-center">
          {/* Total Views */}
          <span className="flex items-center gap-1.5">
            <span>{totalViews}</span>
            <FaRegEye />
          </span>

          <span className="px-2">·</span>

          {/* Total Likes */}
          <span className="flex items-center gap-1.5">
            <span>{totalLikes}</span>
            <FaHeart />
          </span>
        </div>
      </div>
    </header>
  );
}