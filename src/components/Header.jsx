import { Link, useLocation } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiArrowUpRight, FiBriefcase, FiChevronDown, FiHome, FiSearch } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import Button from "./forms/Button";
import { toast } from "react-toastify";
import { authService } from "@/service/authService";
import { resetUser } from "@/redux/slices/authSlice";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useActiveMenu, useClickAway } from "@/hooks";

const menuItems = [
  { url: "/", text: "Home" },
  { url: "/projects", text: "Projects" },
  { url: "/aboutus", text: "About Us" },
  { url: "/contactus", text: "Contact Us" },
];

const propertyLinks = [
  {
    url: "/residential",
    text: "Residential Properties",
    subtext: "Homes, bungalows & NA plots",
    icon: FiHome,
  },
  {
    url: "/commercial",
    text: "Commercial Properties",
    subtext: "Shops, offices & showrooms",
    icon: FiBriefcase,
  },
  {
    url: "/search",
    text: "All Properties",
    subtext: "Filter by BHK, area & price",
    icon: FiSearch,
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef(null);
  const hoverOpenedAtRef = useRef(0);
  const location = useLocation();
  const { user, loggedIn } = useSelector((state) => state.auth);
  const activeMenu = useActiveMenu();

  const leftMenuItems = menuItems.slice(0, 2);
  const rightMenuItems = menuItems.slice(2);

  const dispatch = useDispatch();

  useClickAway(dropdownRef, () => setPropertiesOpen(false));

  useEffect(() => {
    setMenuOpen(false);
    setPropertiesOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    let rafId = 0;

    const updateScrolledState = () => {
      setIsScrolled((prev) => {
        const next = window.scrollY > 10;
        return prev === next ? prev : next;
      });
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) {
        return;
      }
      rafId = window.requestAnimationFrame(updateScrolledState);
    };

    updateScrolledState();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleLogout = async () => {
    toast.promise(authService.logout(), {
      pending: "Please wait...",
      success: {
        render: ({ data }) => {
          dispatch(resetUser());
          return data?.message || "Logged out!";
        },
      },
      error: {
        render() {
          dispatch(resetUser());
          return "An error occurred while logging out!";
        },
      },
    });
    setMenuOpen(false);
  };

  const isPropertiesActive =
    activeMenu === "/residential" ||
    activeMenu === "/commercial" ||
    activeMenu.startsWith("/property/");

  const navLinkClass = (isActive) =>
    clsx(
      "relative inline-flex cursor-pointer items-center whitespace-nowrap px-1 py-2 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200",
      isActive
        ? "font-semibold text-[#263624] after:absolute after:bottom-0 after:left-1 after:right-1 after:h-[2px] after:rounded-full after:bg-[#718352]"
        : "text-[#586254] hover:text-[#263624] after:absolute after:bottom-0 after:left-1 after:h-[2px] after:w-0 after:rounded-full after:bg-[#718352] after:transition-all after:duration-200 hover:after:w-[calc(100%-0.5rem)]"
    );

  return (
    <header className="sticky top-0 z-[60] w-full px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
      {/* Mobile Header */}
      <div
        className={clsx(
          "mx-auto flex w-full max-w-7xl items-center justify-between border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 md:hidden",
          isScrolled
            ? "rounded-2xl border-[#dfe3d5] bg-white/95 shadow-lg shadow-[#243020]/10"
            : "rounded-2xl border-[#e6e8df] bg-white/90 shadow-md shadow-[#243020]/5"
        )}
      >
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <img
            src="/Logo.png"
            alt="Shree Jalaram Estate Agency"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/search"
            aria-label="Search properties"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e7df] bg-[#f7f6f1] text-[#354632] transition hover:bg-[#eef2e6]"
          >
            <FiSearch className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e7df] text-[#354632] transition hover:bg-[#f4f5ef]"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <HiX className="text-2xl" /> : <HiMenuAlt3 className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Desktop Split Header */}
      <div
        className={clsx(
          "mx-auto hidden w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center border px-7 py-2.5 backdrop-blur-xl transition-all duration-300 md:grid lg:px-10",
          isScrolled
            ? "rounded-2xl border-[#dfe3d5] bg-white/95 shadow-xl shadow-[#243020]/10"
            : "rounded-2xl border-[#e6e8df] bg-white/90 shadow-lg shadow-[#243020]/6"
        )}
      >
        <nav className="flex items-center gap-7" aria-label="Primary left navigation">
          {leftMenuItems.map((menu) => (
            <Link key={menu.url} to={menu.url} className={navLinkClass(activeMenu === menu.url)}>
              {menu.text}
            </Link>
          ))}

          {/* Properties Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => {
              hoverOpenedAtRef.current = Date.now();
              setPropertiesOpen(true);
            }}
            onMouseLeave={() => {
              hoverOpenedAtRef.current = 0;
              setPropertiesOpen(false);
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (Date.now() - hoverOpenedAtRef.current < 450) {
                  setPropertiesOpen(true);
                  return;
                }
                setPropertiesOpen((prev) => !prev);
              }}
              aria-expanded={propertiesOpen}
              aria-haspopup="menu"
              className={clsx(navLinkClass(isPropertiesActive), "gap-1")}
            >
              <span>Properties</span>
              <FiChevronDown
                className={clsx(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  propertiesOpen ? "rotate-180" : ""
                )}
              />
            </button>

            {propertiesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full z-[70] pt-2"
              >
                <div className="w-72 rounded-2xl border border-[#e6e8df] bg-white p-2 shadow-2xl shadow-[#263624]/15">
                  {propertyLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.url}
                        to={item.url}
                        role="menuitem"
                        onClick={() => setPropertiesOpen(false)}
                        className={clsx(
                          "flex items-start gap-3 rounded-xl px-3.5 py-2.5 transition",
                          activeMenu === item.url
                            ? "bg-[#eef2e6] text-[#263624]"
                            : "text-[#3f4b3c] hover:bg-[#f7f6f1] hover:text-[#263624]"
                        )}
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef2e6] text-[#354632]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold leading-snug text-[#263624]">
                            {item.text}
                          </p>
                          <p className="text-xs text-[#687064]">{item.subtext}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        <Link to="/" className="justify-self-center px-3 transition hover:opacity-90">
          <img
            src="/Logo.png"
            alt="Shree Jalaram Estate Agency"
            className="h-11 w-auto object-contain lg:h-12"
          />
        </Link>

        <nav className="flex items-center justify-end gap-7" aria-label="Primary right navigation">
          {rightMenuItems.map((menu) => (
            <Link key={menu.url} to={menu.url} className={navLinkClass(activeMenu === menu.url)}>
              {menu.text}
            </Link>
          ))}

          {!loggedIn ? (
            <Link
              to="/search"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#354632] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#354632]/20 transition hover:-translate-y-0.5 hover:bg-[#263624]"
            >
              <FiSearch className="h-3.5 w-3.5 text-[#c7d99a]" />
              Start Search
            </Link>
          ) : null}

          {loggedIn && user ? (
            <div className="flex items-center gap-2">
              <Button onClick={handleLogout} variant="icon" size="icon" title="Logout">
                <ImExit className="text-red-500" />
              </Button>
            </div>
          ) : null}
        </nav>
      </div>

      {/* Mobile Sidebar Menu */}
      <div
        aria-hidden={!menuOpen}
        className={clsx(
          "fixed left-0 top-0 z-50 h-full w-72 transform border-r border-[#e6e8df] bg-[#fbfaf7] shadow-2xl transition-transform duration-300 ease-in-out md:hidden",
          menuOpen ? "translate-x-0 pointer-events-auto" : "-translate-x-full pointer-events-none"
        )}
      >
        <div className="flex h-full flex-col p-6">
          <div className="mb-6 flex items-center justify-between border-b border-[#eceee5] pb-4">
            <Link
              to="/"
              className="flex items-center gap-3"
              onClick={() => setMenuOpen(false)}
            >
              <img src="/Logo.png" alt="Shree Jalaram Estate Agency Logo" className="h-10 w-auto object-contain" />
              <div>
                <h2 className="text-sm font-bold text-[#263624]">Shree Jalaram</h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#718352]">
                  Estate Agency
                </p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-[#eef0e6] hover:text-[#263624]"
              aria-label="Close menu"
            >
              <HiX className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-1">
            {[
              ...menuItems,
              { url: "/residential", text: "Residential" },
              { url: "/commercial", text: "Commercial" },
              { url: "/reviews", text: "Client Reviews" },
            ].map((menu) => (
              <Link
                key={menu.url}
                to={menu.url}
                className={clsx(
                  "flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition",
                  activeMenu === menu.url
                    ? "bg-[#e9eee0] font-semibold text-[#263624]"
                    : "text-slate-700 hover:bg-[#f1f3eb] hover:text-[#263624]"
                )}
                onClick={() => setMenuOpen(false)}
              >
                <span>{menu.text}</span>
                <FiArrowUpRight className="h-3.5 w-3.5 opacity-45" />
              </Link>
            ))}
          </div>

          {!loggedIn ? (
            <Link
              to="/search"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#354632] px-4 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#263624]"
              onClick={() => setMenuOpen(false)}
            >
              <FiSearch className="h-4 w-4 text-[#c7d99a]" />
              Start Property Search
            </Link>
          ) : null}

          <div className="mt-auto border-t border-[#eceee5] pt-5">
            {loggedIn && user ? (
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">{user.fullName}</span>
                <Button
                  onClick={handleLogout}
                  variant="icon"
                  size="icon"
                  title="Logout"
                >
                  <ImExit className="text-red-500" />
                </Button>
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-[#6b7466]">
                Serving Surat since 2007 with RERA-verified residential & commercial advisory.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Overlay when sidebar is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[2px] md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
