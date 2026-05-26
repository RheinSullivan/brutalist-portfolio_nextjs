"use client";
import React from "react";
import Header from "./ui/Header";
import Navbar from "./ui/Navbar";
import Home from "./ui/Home";
import About from "./ui/About";
import Skills from "./ui/Skills";
import Footer from "./ui/Footer";
import Projects from "./ui/Projects";
import Feedback from "./ui/Feedback";
import Contact from "./ui/Contact";
import BuyMeACoffeeButton from "../components/BuyMeACoffee/button.tsx/button";
import { Toaster } from "react-hot-toast";

export default function LandingPages() {
  return (
    <main className="bg-no-repeat z-10 overflow-hidden">
      {/* Toaster Notification */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 6000,
          style: {
            background: "#0e132766",
            zIndex: 9999,
          },
          success: {
            duration: 4000,
            className: "toast-success",
            style: {
              border: "2px solid green",
              boxShadow:
                "0 1px 3px 0 rgb(0, 255, 0), 0 1px 3px 0 rgb(0, 255, 0)",
              color: "#00ff00",
            },
          },
          error: {
            className: "toast-error",
            duration: 4000,
            style: {
              border: "2px solid red",
              boxShadow:
                "0 1px 3px 0 rgb(255, 0, 0), 0 1px 3px 0 rgb(255, 0, 0)",
              color: "#ff0000",
            },
          },
        }}
      />
      {/* Header Website */}
      <Header />
      {/* Navbar Website */}
      <Navbar />
      {/* Hero Section */}
      <Home />
      {/* About Section */}
      <About />
      {/* Skills Section */}
      <Skills />
      {/* Project Section */}
      <Projects />
      {/* Feedback Section */}
      <Feedback />
      {/* Contact Section */}
      <Contact />
      {/* Footer Section */}
      <Footer />
      {/* Buy Me a Coffee Section */}
      <BuyMeACoffeeButton />
    </main>
  );
}
