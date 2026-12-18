import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

const ScrollTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[88px] right-6 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-opacity ${show ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <FiArrowUp />
    </button>
  );
};

export default ScrollTop;
