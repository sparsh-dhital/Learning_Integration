import { useState, useEffect, Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureGrid from "./components/FeatureGrid";
import ContactForm from "./components/ContactForm";
import NotFound from "./components/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLoader from "./components/AppLoader";
import CustomCursor from "./components/CustomCursor";
import SmoothScroll from "./components/SmoothScroll";

// Lazy Loaded Pages
const Dashboard = lazy(() => import("./pages/Dashboard"));

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <main className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col items-center"
      >
        <Hero itemVariants={itemVariants} />
        <FeatureGrid itemVariants={itemVariants} />

        <motion.div
          variants={itemVariants}
          className="w-full max-w-7xl mt-4 mb-24 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          <div className="md:col-span-2">
            <ContactForm />
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm flex flex-col justify-between transition-colors duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Transit Operations
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  Schedule
                </span>
              </div>

              <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
                <div className="pb-3 border-b border-zinc-100 dark:border-zinc-800/60">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-0.5">
                    Operating Hours
                  </h4>
                  <p>
                    Mon – Fri: 07:00 AM – 09:30 PM
                    <br />
                    Sat – Sun: 08:30 AM – 06:00 PM
                  </p>
                </div>

                <div className="pb-3 border-b border-zinc-100 dark:border-zinc-800/60">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-0.5">
                    Peak Frequency
                  </h4>
                  <p>
                    Every 8–10 minutes during morning and evening rush hours
                    across loops.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-0.5">
                    Emergency Hotline
                  </h4>
                  <p className="font-mono text-teal-600 dark:text-teal-400 font-semibold">
                    +91 (Campus Security)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/60 text-[11px] text-slate-400 dark:text-slate-500 flex items-center justify-between">
              <span>VignanTMS Network</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>{" "}
                Live Sync
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Home />
            </motion.div>
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={
              <Suspense
                fallback={
                  <div className="min-h-[80vh] flex flex-col items-center justify-center">
                    <div className="w-8 h-8 border-4 border-teal-500/30 border-t-teal-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-500 font-medium animate-pulse">
                      Decrypting secure dashboard...
                    </p>
                  </div>
                }
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Dashboard />
                </motion.div>
              </Suspense>
            }
          />
        </Route>

        <Route
          path="*"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <NotFound />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AppLoader isLoading={isAppLoading} />
      <CustomCursor />

      <SmoothScroll>
        <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-white font-sans overflow-x-hidden transition-colors duration-300">
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-15 dark:opacity-100 [mask-image:linear-gradient(180deg,black,rgba(0,0,0,0))] dark:[mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-teal-500/10 dark:bg-teal-950/20 rounded-full blur-[120px]" />
          </div>

          <Navbar />

          {!isAppLoading && (
            <>
              <AnimatedRoutes />
              <footer className="h-24 border-t border-zinc-200 dark:border-zinc-800/50 mt-12 flex items-center justify-center text-zinc-500 dark:text-zinc-600 text-sm relative z-10 transition-colors duration-300">
                VignanTMS Project © 2026.
              </footer>
            </>
          )}
        </div>
      </SmoothScroll>
    </Router>
  );
}