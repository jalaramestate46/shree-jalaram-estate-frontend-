import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 400);

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-24 right-6 z-[90] inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#354632] text-white shadow-lg shadow-[#263624]/25 transition hover:-translate-y-1 hover:bg-[#263624] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9aaa7d] focus-visible:ring-offset-2"
    >
      <FiArrowUp className="h-5 w-5" />
    </button>
  );
}
