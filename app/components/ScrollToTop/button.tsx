import { useEffect, useState } from "react";
import { animateScroll as scroll } from "react-scroll";
import { RiArrowUpDoubleLine } from "react-icons/ri";

export default function ScrollToTopBotton() {
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setShowScrollToTop(true);
      } else {
        setShowScrollToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    scroll.scrollToTop();
  };

  return (
    <>
      {showScrollToTop && (
        <button
          className="lg:fixed text-xl lg:text-3xl lg:bottom-5 lg:right-44 btn p-2 rounded-lg"
          onClick={scrollToTop}
          id="scrollToTopBtn"
        >
          <RiArrowUpDoubleLine />
        </button>
      )}
    </>
  );
}
