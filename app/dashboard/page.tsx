"use client";

import React, { useEffect, useState } from "react";

export default function Dashboard() {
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
        <div>
          <div id="loading"></div>
        </div>
      ) : (
        <div>Dashboard</div>
      )}
    </main>
  );
}
