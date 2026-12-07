import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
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

  const socialItems = [
    { label: "Facebook", href: contactInfo.facebook, icon: FaFacebook },
    { label: "Instagram", href: contactInfo.instagram, icon: FaInstagram },
    {
      label: "WhatsApp",
      href: contactInfo.whatsapp || "https://wa.me/919898082218",
      icon: FaWhatsapp,
    },
    { label: "YouTube", href: contactInfo.youtube, icon: FaYoutube },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#1e2c1d] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#4e6742]/20 blur-[90px]"
      />

      <div className="page-container relative z-10 py-14 sm:py-16">
        {/* Advisory Quick-Strip */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c7d99a]">
              Personalized Advisory · Since 2007
            </p>
            <h4 className="mt-1.5 font-serif text-2xl font-medium text-white sm:text-3xl">
              Planning a property visit or investment in Surat?
            </h4>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contactus"
              className="inline-flex items-center gap-2 rounded-full bg-[#a6c85c] px-5 py-2.5 text-sm font-semibold text-[#182419] transition hover:bg-[#b8d773]"
            >
              Book a Consultation
              <FiArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/search"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
            >
              Browse Properties
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.35fr_0.75fr_0.75fr_1.15fr] lg:gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-3.5">
              <span className="inline-flex rounded-xl bg-white/95 px-2.5 py-1.5 shadow-sm">
                <img
                  src="/Logo.png"
                  alt="Shree Jalaram Estate Agency"
                  className="h-10 w-auto object-contain sm:h-11"
                />
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-white">
                  Shree Jalaram Estate Agency
                </h3>
                <p className="text-xs font-medium tracking-wide text-[#c7d99a]">
                  Surat&apos;s Trusted Real Estate Advisors
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
              Delivering RERA-verified residential developments, NA-approved
              plots, and high-growth commercial investments across Surat since
              2007.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/85 transition hover:-translate-y-0.5 hover:border-[#a6c85c]/50 hover:bg-[#a6c85c] hover:text-[#182419]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={item.label}
                    title={`${item.label} coming soon`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/35"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
          </div>

          <div>
            <h5 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7d99a]">
              Company
            </h5>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-white/70 transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/aboutus" className="text-white/70 transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-white/70 transition hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-white/70 transition hover:text-white">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link to="/contactus" className="text-white/70 transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7d99a]">
              Properties
            </h5>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/residential" className="text-white/70 transition hover:text-white">
                  Residential Homes
                </Link>
              </li>
              <li>
                <Link to="/commercial" className="text-white/70 transition hover:text-white">
                  Commercial Spaces
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-white/70 transition hover:text-white">
                  Advanced Search
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-white/70 transition hover:text-white">
                  Ongoing Developments
                </Link>
              </li>
              <li>
                <Link to="/aboutus#progress-report" className="text-white/70 transition hover:text-white">
                  2015&ndash;2026 Progress Report
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7d99a]">
              Visit &amp; Connect
            </h5>
            <address className="space-y-3.5 text-sm leading-6 not-italic text-white/75">
              <p className="flex items-start gap-2.5">
                <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-[#c7d99a]" />
                <span>{contactInfo.address}</span>
              </p>
              <a
                href={safePhoneHref}
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <FiPhone className="h-4 w-4 shrink-0 text-[#c7d99a]" />
                <span>{contactInfo.phone}</span>
              </a>
              <a
                href={safeMailHref}
                className="flex items-center gap-2.5 break-all transition hover:text-white"
              >
                <FiMail className="h-4 w-4 shrink-0 text-[#c7d99a]" />
                <span>{contactInfo.email}</span>
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} Shree Jalaram Estate Agency. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs sm:text-sm">
            <Link to="/aboutus" className="transition hover:text-white">
              RERA Advisory
            </Link>
            <Link to="/reviews" className="transition hover:text-white">
              Testimonials
            </Link>
            <Link to="/contactus" className="transition hover:text-white">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
