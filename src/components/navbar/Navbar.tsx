import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";

const menus = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Properties", href: "#properties" }, // tetap bisa link page lain
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll effect untuk navbar background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll listener untuk section active
  useEffect(() => {
    const sectionIds = menus
      .filter((m) => m.href.startsWith("#"))
      .map((m) => m.href.substring(1));

    const onScroll = () => {
      let current = "home"; // default
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 100; // offset supaya scroll sedikit masuk section
          if (window.scrollY >= top) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMobile = () => setMobileOpen(!mobileOpen);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-white shadow-sm" : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className={clsx(
            "font-heading font-bold text-2xl tracking-wide transition-colors",
            scrolled ? "text-primary" : "text-white"
          )}
        >
          LUXURY<span className="text-accent">.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {menus.map((menu) => {
            const id = menu.href.startsWith("#") ? menu.href.substring(1) : "";
            const isActive = id ? activeSection === id : false;

            return (
              <li key={menu.label}>
                <a
                  href={menu.href}
                  className={clsx(
                    "transition-colors relative",
                    scrolled ? "text-primary" : "text-white",
                    isActive
                      ? "font-semibold after:block after:w-full after:h-0.5 after:bg-accent after:mt-1"
                      : "hover:text-accent"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {menu.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMobile}>
            {mobileOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 bg-black/70 z-40">
          <div className="fixed top-0 right-0 w-3/4 h-full bg-white p-8 flex flex-col gap-8">
            {menus.map((menu) => {
              const id = menu.href.startsWith("#")
                ? menu.href.substring(1)
                : "";
              const isActive = id ? activeSection === id : false;

              return (
                <a
                  key={menu.label}
                  href={menu.href}
                  className={clsx(
                    "text-lg font-medium transition-colors",
                    isActive
                      ? "text-accent font-semibold"
                      : "text-gray-800 hover:text-accent"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {menu.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
