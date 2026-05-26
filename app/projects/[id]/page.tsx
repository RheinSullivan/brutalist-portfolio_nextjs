"use client";

import { useParams } from "next/navigation";
import { projectData } from "../../data/projectData";
import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart, FaRegEye } from "react-icons/fa";

export default function ProjectDetail() {
  const params = useParams();
  const id = Number(params.id);
  const project = projectData.find((p) => p.id === id);

  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(project?.likes || 0);
  const [scrollOpacity, setScrollOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY =
        window.pageYOffset || document.documentElement.scrollTop;
      setScrollOpacity(Math.min(scrollY / 300, 1));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!project) return null;

  return (
    <div className="relative flex flex-col grow bg-[#020617] text-white">
      <main className="grow">
        <article>
          <div className="h-[200px]" />

          <div
            className="fixed inset-x-0 top-0 h-[800px] bg-cover bg-center"
            style={{ backgroundImage: `url(${project.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent" />
            <div className="absolute inset-0 opacity-60 bg-gradient-to-t from-[#020617] to-[#0f172a]" />
          </div>

          <div
            className="fixed inset-x-0 top-0 h-full backdrop-blur-2xl"
            style={{ opacity: scrollOpacity }}
          />

          <div className="relative container mx-auto">
            <header className="mt-5 max-w-prose">
              <span className="text-sm text-gray-400">Artikel</span>

              <h1 className="mt-2 text-4xl font-extrabold">
                {project.title}
              </h1>

              <div className="mt-2 flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  {project.views}
                  <FaRegEye />
                </span>

                <span className="flex items-center gap-1">
                  {likes}
                  <FaHeart />
                </span>

                <button
                  onClick={() => {
                    setLiked(!liked);
                    setLikes(liked ? likes - 1 : likes + 1);
                  }}
                  className="border border-purple-400 text-purple-400 px-2 py-[2px] rounded-md flex items-center gap-1"
                >
                  {liked ? <FaHeart /> : <FaRegHeart />}
                  <span>{liked ? "Liked" : "Like"}</span>
                </button>
              </div>

              <div className="mt-3">
                <span className="bg-purple-600/40 text-xs px-2 py-1 rounded-md border border-purple-500">
                  Sistem informasi
                </span>
              </div>

              <div className="flex mt-5">
                <img
                  src="https://i.pravatar.cc/100"
                  className="h-20 w-20 rounded-full mr-4"
                />

                <div>
                  <div className="text-xs text-gray-400 uppercase">
                    Penulis
                  </div>
                  <div className="font-semibold">
                    Jhon Doe
                  </div>
                  <div className="text-sm text-gray-400">
                    Software Engineer yang fokus pada pengembangan web modern dan sistem interaktif
                  </div>
                </div>
              </div>

              <details className="mt-6 bg-purple-600 rounded-md overflow-hidden">
                <summary className="cursor-pointer px-4 py-2 font-semibold">
                  Sistem Informasi - Artikel ini adalah salah satu series nya
                </summary>

                {project.subArticles.map((item) => (
                  <div
                    key={item.id}
                    className="px-4 py-2 bg-[#020617]/80 border-t border-purple-500/30"
                  >
                    {item.title}
                  </div>
                ))}
              </details>
            </header>

            <section className="flex flex-col max-w-full mt-10 lg:flex-row">
              <div className="order-first lg:ml-auto lg:order-last lg:max-w-xs lg:pl-8">
                <div className="sticky top-[140px]">
                  <div className="min-w-[220px] py-2 border-l border-gray-700 pl-5">
                    {project.subArticles.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block py-1 text-sm text-gray-400 hover:text-white"
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="min-w-0 max-w-prose">
                {project.subArticles.map((item) => (
                  <div key={item.id} id={item.id} className="mb-10">
                    <h2 className="text-2xl font-bold mb-2">
                      {item.title}
                    </h2>
                    <p className="text-gray-400">
                      {project.content}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}