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
    const isAboutPage = path === "/aboutus";

    useEffect(() => {

        window.scrollTo({
            top: 0,
            behavior: "auto"
        })

    }, [path]);

    return (
        <div className="block w-full min-h-screen">
            <SeoManager />
            <Header />
            <div className="block relative w-full">
                <Outlet />
            </div>
            <WhatsAppFloat className={isAboutPage ? "bottom-6" : ""} />
            <BackToTop />
            <Footer />
        </div>
    )
}
