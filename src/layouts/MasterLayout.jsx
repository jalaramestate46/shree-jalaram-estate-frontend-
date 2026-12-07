import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useEffect } from "react";
import WhatsAppFloat from "../components/WhatsAppFloat";
import BackToTop from "../components/BackToTop";
import SeoManager from "../components/SeoManager";

export default function MasterLayout() {
  const location = useLocation();
  const path = location.pathname;
  const hash = location.hash;
  const isAboutPage = path === "/aboutus";

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, "");
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
      return () => clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [path, hash]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f7f6f1]">
      <SeoManager />
      <Header />
      <div className="relative block w-full flex-1">
        <Outlet />
      </div>
      <WhatsAppFloat className={isAboutPage ? "bottom-6" : ""} />
      <BackToTop />
      <Footer />
    </div>
  );
}
