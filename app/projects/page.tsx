"use client";
import React from "react";
import ProjectHeader from "../components/section/project/Header";
import { projectData } from "../data/projectData";
import ProjectCard from "../components/section/project/Card";

export default function ProjectPages() {
  return (
    <div className="mt-20 lg:mt-[95px] min-h-[75vh] mb-[71px] lg:min-h-[80vh]">
      <div className="container mx-auto z-10">
        <ProjectHeader />
        <section className="mt-0 flex flex-col w-full lg:flex-row">
          <div className="min-w-0 min-h-0 max-w-prose">
            <div className="text-gray-500 !mb-8 text-lg">
              A collection of projects and collaborative projects with my
              friends, resulting from my own experiences, creativity, and ideas
              or through collaboration with my friends!
            </div>
            <hr className="text-gray-500" />
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-6 mt-10">
          {projectData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>
      </div>
    </div>
  );
}