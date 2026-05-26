import { NextResponse } from "next/server";

const infiniteHorizon = [
  { name: "Next.Js", link: "https://nextjs.org/" },
  { name: "Nest.Js", link: "https://nestjs.com/" },
  { name: "MongoDB", link: "https://www.mongodb.com/" },
  { name: "TailwindCSS", link: "https://tailwindcss.com/" },
  { name: "Framer Motion", link: "https://www.framer.com/motion/" },
  { name: "Swiper.Js", link: "https://swiperjs.com/" },
  { name: "TSParticles", link: "https://particles.js.org/" },
  { name: "LDRS", link: "https://loading.io/" },
  { name: "React Scroll", link: "https://www.npmjs.com/package/react-scroll" },
  { name: "React Icons", link: "https://react-icons.github.io/react-icons/" },
  { name: "React Hot Toast", link: "https://react-hot-toast.com/" },
  {
    name: "React Type Animation",
    link: "https://www.npmjs.com/package/react-type-animation",
  },
];

export async function GET() {
  return NextResponse.json(infiniteHorizon);
}
