"use client";
import Image from "next/image";
import Link from "next/link";
import { FaHeart, FaRegEye } from "react-icons/fa";
import { ProjectType } from "../../../data/projectData";

export default function Card({ project }: { project: ProjectType }) {
  return (
    <div className="rounded-lg overflow-hidden relative bg-secondary backdrop-blur-sm">
      <div className="relative w-full h-[450px] group">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-transparent">
          <div className="absolute bottom-0 p-5 text-white flex flex-col w-full">
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>

            <div className="flex flex-row flex-wrap items-center text-sm gap-4">
              <span className="flex items-center gap-1.5 bg-red/40 px-2 py-[2px] rounded-full border">
                <span>{project.views}</span>
                <FaRegEye className="text-[11px]" />
              </span>
              <span className="flex items-center gap-1.5 bg-red/40 px-2 py-[2px] rounded-full border">
                <span>{project.likes}</span>
                <FaHeart className="text-[11px]" />
              </span>
            </div>

            <p className="text-[12px] text-gray-400 my-4 leading-relaxed">
              {project.description.split(" ").slice(0, 20).join(" ")}
            </p>

            <Link
              href={`/projects/${project.id}`}
              className="bg-red text-center text-white w-full py-1 rounded-full group-hover:bg-white group-hover:text-red transition"
            >
              View Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}