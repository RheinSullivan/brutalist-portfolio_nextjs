"use client";
import { useEffect, useState } from "react";
import LandingPages from "./pages/LandingPages";
import ParticlesComponent from "./components/Tsparticles/Particles";

export default function App() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    import("ldrs").then(({ cardio }) => {
      cardio.register();
      const loader = document.createElement("l-cardio");
      Object.assign(loader, {
        size: "120",
        stroke: "6",
        speed: "3",
        color: "red",
      });
      document.getElementById("loading")?.appendChild(loader);
    });

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 6000);
  }, []);

  return (
    <main>
      {loading ? (
        <div className="flex flex-col justify-center items-center bg-background h-[100vh]">
          <div id="loading" />
        </div>
      ) : (
        <div className="bg-no-repeat z-10 overflow-hidden">
          <ParticlesComponent id="particles" />
          <LandingPages />
        </div>
      )}
    </main>
  );
}
