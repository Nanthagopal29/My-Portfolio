import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Github, Menu, X, ArrowUpRight } from "lucide-react";
import { RESUME_DATA } from "../constants";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF9F6]/88 backdrop-blur-xl border-b border-stone-200/80 shadow-[0_1px_12px_rgba(17,19,21,0.04)]"
          : "bg-[#FAF9F6]/70 backdrop-blur-md border-b border-stone-200/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18 items-center">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#111315] text-[#FAF9F6] flex items-center justify-center font-serif italic text-lg tracking-tight shadow-xs group-hover:bg-[#1E3A8A] transition-colors duration-300">
              NG
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-[#111315] leading-none">
                {RESUME_DATA.name}
              </span>
              <span className="text-[11px] font-mono text-stone-500 tracking-wide mt-0.5">
                Full Stack Dev
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-white/80 border border-stone-200/80 rounded-full px-1.5 py-1 shadow-[0_1px_4px_rgba(17,19,21,0.03)]"
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-[#FAF9F6]"
                      : "text-stone-600 hover:text-[#111315]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#111315] rounded-full -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-stone-600 hover:text-[#111315] hover:bg-stone-100 rounded-xl border border-transparent hover:border-stone-200/80 transition-all"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111315] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-xl hover:bg-[#1E3A8A] transition-colors duration-300 shadow-xs"
            >
              <span>Let's Talk</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-stone-700 hover:text-[#111315] transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-700 hover:text-[#111315] hover:bg-stone-100 border border-stone-200/60 transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#FAF9F6] border-b border-stone-200"
          >
            <div className="px-4 pt-3 pb-6 space-y-1.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#111315] text-[#FAF9F6]"
                        : "text-stone-700 hover:bg-stone-100 hover:text-[#111315]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                  </NavLink>
                );
              })}
              <div className="pt-3 border-t border-stone-200/80 mt-2">
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#1E3A8A] text-white text-sm font-semibold rounded-xl"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
