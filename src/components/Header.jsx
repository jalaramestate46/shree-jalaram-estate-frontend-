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
        render() {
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
          "mx-auto flex w-full max-w-7xl items-center justify-between border px-4 py-3 shadow-lg shadow-[#243020]/8 backdrop-blur-xl transition-all duration-300 md:hidden",
          isScrolled
            ? "rounded-2xl border-[#e6e8df] bg-white/95"
            : "rounded-2xl border-[#e8e9e2] bg-white/90"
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
          className="rounded-xl border border-[#e5e7df] p-2 text-[#354632] transition hover:bg-[#f4f5ef]"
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
          "mx-auto hidden w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center border px-7 py-3.5 shadow-xl shadow-[#243020]/8 backdrop-blur-xl transition-all duration-300 md:grid lg:px-10",
          isScrolled
            ? "rounded-2xl border-[#e6e8df] bg-white/95"
            : "rounded-2xl border-[#e8e9e2] bg-white/90"
        )}
      >
        <nav className="flex items-center gap-8">
          {leftMenuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.url}
              className={clsx(
                "relative pb-2 text-[13px] font-medium text-[#555d50] transition hover:text-[#354632]",
                activeMenu === menu.url
                  ? "text-[#354632] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-6 after:rounded-full after:bg-[#718352]"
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
            className="h-12 w-auto object-contain"
          />
        </Link>

        <nav className="flex items-center justify-end gap-8">
          {rightMenuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.url}
              className={clsx(
                "relative pb-2 text-[13px] font-medium text-[#555d50] transition hover:text-[#354632]",
                activeMenu === menu.url
                  ? "text-[#354632] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-6 after:rounded-full after:bg-[#718352]"
                  : ""
              )}
            >
              {menu.text}
            </Link>
          ))}

          {!loggedIn ? (
            <Link
              to="/search"
              className="rounded-full border border-[#354632] bg-[#354632] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#263624] hover:bg-[#263624]"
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
          "fixed left-0 top-0 z-50 h-full w-72 transform bg-[#fbfbf8] shadow-xl transition-transform duration-300 ease-in-out",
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
              <p className="text-xs uppercase tracking-[0.2em] text-[#718352]">E-State</p>
            </div>
          </Link>

          {menuItems.map((menu, i) => (
            <Link
              key={i}
              to={menu.url}
              className={clsx(
                "rounded-xl px-3 py-3 text-sm font-medium transition",
                activeMenu === menu.url
                  ? "bg-[#edf0e7] text-[#354632]"
                  : "text-slate-700 hover:bg-[#f2f3ed] hover:text-[#354632]"
              )}
              onClick={() => setMenuOpen(false)}
            >
              {menu.text}
            </Link>
          ))}

          {!loggedIn ? (
            <Link
              to="/search"
              className="mt-4 rounded-xl bg-[#354632] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#263624]"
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
