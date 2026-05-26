import { NextResponse } from "next/server";

const stack = {
  programmingLanguages: [
    { id: 1, name: "HTML 5", logo: "/assets/stack/html5.svg" },
    { id: 2, name: "CSS", logo: "/assets/stack/css3.svg" },
    { id: 3, name: "JavaScript", logo: "/assets/stack/javascript.svg" },
    { id: 4, name: "TypeScript", logo: "/assets/stack/typescript.svg" },
    { id: 5, name: "Python", logo: "/assets/stack/python.svg" },
    { id: 6, name: "PHP", logo: "/assets/stack/php.svg" },
    { id: 7, name: "Dart", logo: "/assets/stack/dart.svg" },
  ],
  libraryFrameworks: [
    { id: 1, name: "ReactJS", logo: "/assets/stack/reactjs.svg" },
    { id: 2, name: "VueJS", logo: "/assets/stack/vuejs.svg" },
    { id: 3, name: "ViteJS", logo: "/assets/stack/vitejs.svg" },
    { id: 4, name: "NextJS", logo: "/assets/stack/nextjs.svg" },
    { id: 5, name: "ExpressJS", logo: "/assets/stack/expressjs.svg" },
    { id: 6, name: "TailwindCSS", logo: "/assets/stack/tailwindcss.svg" },
    { id: 7, name: "Flutter", logo: "/assets/stack/flutter.svg" },
    { id: 8, name: "Laravel", logo: "/assets/stack/laravel.svg" },
  ],
};

export async function GET() {
  return NextResponse.json(stack);
}
