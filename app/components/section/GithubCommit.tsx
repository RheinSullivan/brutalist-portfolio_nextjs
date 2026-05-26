"use client";
import Image from "next/image";
import React from "react";

export default function GithubCommit() {
  return (
    <div className="flex flex-col p-4 space-y-3 rounded-md border border-red bg-secondary/50 backdrop-blur-sm">
      <h3 className="text-xs border-b border-red font-bold uppercase pb-2">
        Github Stats
      </h3>
      <div className="w-full overflow-x-auto">
        <Image
          src="https://ghchart.rshah.org/ff0000/JhonDoe"
          alt="GitHub Contributions"
          width={1000}
          height={200}
          className="w-full min-w-[700px]"
          unoptimized
        />
      </div>
    </div>
  );
}
