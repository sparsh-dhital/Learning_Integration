import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, Bus, ShieldCheck, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  const isActive = (path) => location.pathname === path;

  // Handle dynamic login/logout action
  const handleAuthAction = () => {
    if (user) {
      logout();
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/70 dark:bg-[#030712]/75 border-b border-zinc-200/80 dark:border-zinc-800/60 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
            <Bus className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
            Vignan<span className="text-teal-600 dark:text-teal-400">TMS</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
          <Link
            to="/"
            className={`hover:text-teal-600 dark:hover:text-teal-400 transition-colors ${isActive("/") ? "text-teal-600 dark:text-teal-400 font-semibold" : ""}`}
          >
            Live Map
          </Link>
          <a
            href="#schedules"
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            Schedules
          </a>
          <a
            href="#routes"
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            Routes
          </a>
          <a
            href="#contact"
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Right Action Area */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            className="relative w-11 h-11 rounded-2xl flex items-center justify-center bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 shadow-sm hover:border-teal-500/50 dark:hover:border-teal-500/50 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer group overflow-hidden"
            aria-label="Toggle Theme"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isDarkMode ? "dark" : "light"}
                initial={{ y: -15, opacity: 0, rotate: -90 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 15, opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
                className="relative z-10"
              >
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-teal-400 drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.button>

          <button
            onClick={handleAuthAction}
            className={`relative overflow-hidden px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer group border ${
              user
                ? "bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/20 shadow-none"
                : "bg-teal-600 hover:bg-teal-500 text-white border-teal-500/50 shadow-teal-500/20"
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              {user ? (
                <LogOut className="w-4 h-4" />
              ) : (
                <ShieldCheck className="w-4 h-4" />
              )}
              {user ? "Sign Out" : "Login"}
            </span>
            {!user && (
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
          </button>
        </div>

        {/* Mobile Menu & Theme Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.92 }}
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 text-slate-700 dark:text-slate-200 shadow-sm"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? (
              <Moon className="w-4 h-4 text-teal-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
          </motion.button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-[#030712]/95 backdrop-blur-2xl px-6 py-6 space-y-4"
          >
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block font-medium text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Live Map
            </Link>
            <a
              href="#schedules"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block font-medium text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Schedules
            </a>
            <a
              href="#routes"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block font-medium text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Routes
            </a>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block font-medium text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Contact
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleAuthAction();
              }}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md ${
                user
                  ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                  : "bg-teal-600 text-white shadow-teal-500/20"
              }`}
            >
              {user ? (
                <LogOut className="w-4 h-4" />
              ) : (
                <ShieldCheck className="w-4 h-4" />
              )}
              {user ? "Sign Out" : "Login"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}