import { Link } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import Button from "./forms/Button";
import { toast } from "react-toastify";
import { authService } from "@/service/authService";
import { resetUser } from "@/redux/slices/authSlice";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { useActiveMenu } from "@/hooks";

const menuItems = [
  { url: "/", text: "Home" },
  { url: "/projects", text: "Projects" },
  { url: "/aboutus", text: "About Us" },
  { url: "/contactus", text: "Contact Us" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { user, loggedIn } = useSelector((state) => state.auth);

  const activeMenu = useActiveMenu();

  const leftMenuItems = menuItems.slice(0, 2);
  const rightMenuItems = menuItems.slice(2);

  const dispatch = useDispatch();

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

          return data?.message || "Logout!";
        },
      },
      error: {
        render({ data }) {
          dispatch(resetUser());

          return "An error occurred while logout!";
        },
      },
    });
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={clsx(
          "mx-auto flex w-full max-w-7xl items-center justify-between border px-4 py-3 shadow-lg shadow-slate-900/8 backdrop-blur-xl transition-all duration-300 md:hidden",
          isScrolled
            ? "rounded-2xl border-white/70 bg-white/95"
            : "rounded-2xl border-white/50 bg-white/85"
        )}
      >
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <img
            src="/Logo.png"
            alt="Logo"
            className="h-auto w-16 object-contain"
          />
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <HiX className="text-3xl" />
          ) : (
            <HiMenuAlt3 className="text-3xl" />
          )}
        </button>
      </div>

      <div
        className={clsx(
          "mx-auto hidden w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center border px-7 py-4 shadow-xl shadow-slate-900/8 backdrop-blur-xl transition-all duration-300 md:grid lg:px-10",
          isScrolled
            ? "rounded-[28px] border-white/70 bg-white/95"
            : "rounded-[28px] border-white/50 bg-white/85"
        )}
      >
        <nav className="flex items-center gap-8">
          {leftMenuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.url}
              className={clsx(
                "relative pb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-800 transition hover:text-primary",
                activeMenu === menu.url
                  ? "text-slate-950 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-7 after:rounded-full after:bg-primary"
                  : ""
              )}
            >
              {menu.text}
            </Link>
          ))}
        </nav>

        <Link to="/" className="justify-self-center">
          <img
            src="/Logo.png"
            alt="Shree Jalaram E-State"
            className="h-14 w-auto object-contain"
          />
        </Link>

        <nav className="flex items-center justify-end gap-8">
          {rightMenuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.url}
              className={clsx(
                "relative pb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-800 transition hover:text-primary",
                activeMenu === menu.url
                  ? "text-slate-950 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-7 after:rounded-full after:bg-primary"
                  : ""
              )}
            >
              {menu.text}
            </Link>
          ))}

          {!loggedIn ? (
            <Link
              to="/search"
              className="rounded-full border border-primary bg-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-primary/25 transition hover:bg-secondary hover:border-secondary"
            >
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
        className={clsx(
          "fixed left-0 top-0 z-50 h-full w-72 transform bg-white shadow-xl transition-transform duration-300 ease-in-out",
          menuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col p-6">
          <Link
            to="/"
            className="mb-6 flex items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <img src="/Logo.png" alt="Logo" className="w-10 h-auto" />
            <div>
              <h2 className="text-base font-bold text-slate-900">Shree Jalaram</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-primary">E-State</p>
            </div>
          </Link>

          {menuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.url}
              className={clsx(
                "rounded-xl px-3 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition",
                activeMenu === menu.url
                  ? "bg-lime-50 text-primary"
                  : "text-slate-700 hover:bg-slate-50 hover:text-primary"
              )}
              onClick={() => setMenuOpen(false)}
            >
              {menu.text}
            </Link>
          ))}

          {!loggedIn ? (
            <Link
              to="/search"
              className="mt-4 rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
              onClick={() => setMenuOpen(false)}
            >
              Start Property Search
            </Link>
          ) : null}

          <div className="mt-auto border-t pt-6">
            {loggedIn && user ? (
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  {user.fullName}
                </span>
                <Button
                  onClick={handleLogout}
                  variant="icon"
                  size="icon"
                  title="Logout"
                >
                  <ImExit className="text-red-500" />
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Overlay when sidebar is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px]"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
