import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Service from "@/service/service";

const api = new Service();

const defaultContactInfo = {
  email: "shreejalarmestateagency@gmail.com",
  phone: "+91 98980 82218",
  address: "117, Mahalaxmi Square, Near L.P Savani Circle, Adajan, Surat 395009",
  facebook: "",
  instagram: "",
  whatsapp: "https://wa.me/919898082218",
  youtube: "",
};

export default function Footer() {
  const [contactInfo, setContactInfo] = useState(defaultContactInfo);

  useEffect(() => {
    let isMounted = true;

    const loadContactInfo = async () => {
      try {
        const response = await api.get("/content/contact");
        const data = response?.data || response || {};

        if (!isMounted) {
          return;
        }

        setContactInfo({
          ...defaultContactInfo,
          ...data,
        });
      } catch {
        if (isMounted) {
          setContactInfo(defaultContactInfo);
        }
      }
    };

    loadContactInfo();

    return () => {
      isMounted = false;
    };
  }, []);

  const safePhoneHref = `tel:${String(contactInfo.phone || "").replace(/\s+/g, "")}`;
  const safeMailHref = `mailto:${String(contactInfo.email || "")}`;

  return (
    <footer className="bg-gray-800 py-14 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_0.8fr_1fr] lg:gap-12">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/Logo.png"
                alt="Logo"
                className="h-auto w-14 object-contain sm:w-16"
              />
              <h3 className="text-2xl font-bold text-white/95">
                Shree Jalaram Estate Agency
              </h3>
            </Link>

            <p className="mt-4 max-w-xl text-xl leading-relaxed text-gray-300">
              Your trusted partner for premium properties, verified plots, and
              investment-ready opportunities in Surat.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={contactInfo.facebook || "#"}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-blue-600"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
              <a
                href={contactInfo.instagram || "#"}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-pink-600"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href={contactInfo.whatsapp || "https://wa.me/919898082218"}
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-green-500"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
              <a
                href={contactInfo.youtube || "#"}
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-red-600"
              >
                <FaYoutube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="mb-4 text-3xl font-semibold text-white/95">Quick Links</h5>
            <ul className="space-y-3 text-xl">
              <li>
                <Link to="/" className="text-gray-300 transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/aboutus" className="text-gray-300 transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-300 transition hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-gray-300 transition hover:text-white">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/residential" className="text-gray-300 transition hover:text-white">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/contactus" className="text-gray-300 transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mb-4 text-3xl font-semibold text-white/95">Contact Us</h5>
            <address className="space-y-3 text-xl not-italic text-gray-300">
              <p className="flex items-start gap-2">
                <FiMapPin className="mt-1 h-5 w-5 text-gray-200" />
                {contactInfo.address}
              </p>
              <a href={safePhoneHref} className="flex items-center gap-2 transition hover:text-white">
                <FiPhone className="h-5 w-5 text-gray-200" />
                {contactInfo.phone}
              </a>
              <a
                href={safeMailHref}
                className="flex items-center gap-2 break-all transition hover:text-white"
              >
                <FiMail className="h-5 w-5 text-gray-200" />
                {contactInfo.email}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-gray-700 pt-6 text-gray-300 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg">
            &copy; {new Date().getFullYear()} Shree Jalaram Estate Agency. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5 text-lg">
            <a href="#" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
            <a href="#" className="transition hover:text-white">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
