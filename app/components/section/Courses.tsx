"use client";
import Image from "next/image";

const coursesData = [
  {
    id: 1,
    title: "Belajar Membuat Front End Web untuk Pemula",
    platform: "Dicoding",
    year: 2025,
    courseLink: "https://www.dicoding.com/certificates/JLX157QWNZ72",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
  },
  {
    id: 2,
    title: "Belajar Membuat Front End Web untuk Pemula",
    platform: "Dicoding",
    year: 2025,
    courseLink: "https://www.dicoding.com/certificates/JLX157QWNZ72",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
  },
  {
    id: 3,
    title: "Belajar Membuat Front End Web untuk Pemula",
    platform: "Dicoding",
    year: 2025,
    courseLink: "https://www.dicoding.com/certificates/JLX157QWNZ72",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
  },
];

export default function Courses() {
  return (
    <div className="flex flex-col py-5">
      <h3 className="text-2xl font-bold uppercase tracking-tight mb-6">
        Courses & Certificate
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coursesData.map((course) => (
          <div
            key={course.id}
            className="bg-secondary/50 backdrop-blur-sm rounded-md border border-red overflow-hidden"
          >
            <div className="h-48 overflow-hidden">
              <Image
                src={course.image}
                alt={course.title}
                width={400}
                height={250}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <h4 className="font-semibold text-sm line-clamp-2 mb-2">
                {course.title}
              </h4>
              <div className="flex justify-between items-center text-xs mb-4">
                <span>{course.platform}</span>
                <span>{course.year}</span>
              </div>

              <a
                href={course.courseLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center bg-red py-2 hover:bg-white hover:text-red px-4 text-white font-semibold text-sm rounded-md"
              >
                Visit Course
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
