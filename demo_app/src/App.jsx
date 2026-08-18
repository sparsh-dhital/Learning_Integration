import { useState, useEffect, Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { ShieldAlert, Lock, X, KeyRound } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

// Context & Providers
import { AuthProvider, useAuth } from "./context/AuthContext";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureGrid from "./components/FeatureGrid";
import ContactSection from "./components/ContactSection";
import NotFound from "./components/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLoader from "./components/AppLoader";
import CustomCursor from "./components/CustomCursor";
import SmoothScroll from "./components/SmoothScroll";

// Pages
import Login from "./pages/Login";

// Lazy Loaded Pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const DriverConsole = lazy(() => import("./pages/DriverConsole"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

// Hidden Admin Shortcut Gateway Component (Ctrl + Shift + A)
function AdminGateway() {
  const [isOpen, setIsOpen] = useState(false);
  const [passkey, setPasskey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === "A") {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleUnlock = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/admin/verify-passkey",
        { passkey },
      );
      if (response.data.success) {
        localStorage.setItem("admin_token", response.data.token);
        toast.success("Admin gateway unlocked successfully");
        setIsOpen(false);
        navigate("/admin-panel");
      }
    } catch (err) {
      toast.error("Access denied: Incorrect master passkey");
    } finally {
      setIsLoading(false);
      setPasskey("");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 w-full max-w-md rounded-3xl p-8 shadow-2xl relative text-slate-900 dark:text-white transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-slate-900 dark:hover:text-white rounded-full bg-zinc-100 dark:bg-zinc-800/50 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6 text-red-500" />
            </div>

            <h3 className="text-xl font-bold tracking-tight mb-2">
              Restricted Admin Gateway
            </h3>
            <p className="text-sm text-slate-500 dark:text-zinc-400 mb-6">
              Enter your secure master passkey to unlock administrative
              telemetry controls.
            </p>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 dark:text-zinc-500" />
                <input
                  type="password"
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="Enter master passkey..."
                  autoFocus
                  required
                  className="w-full pl-12 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 placeholder:text-zinc-400 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                {isLoading ? "Verifying Hash..." : "Authorize Access"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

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
    <main className="relative z-10 w-full max-w-[1400px] mx-auto px-6 flex flex-col">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col"
      >
        <Hero itemVariants={itemVariants} />
        <FeatureGrid itemVariants={itemVariants} />
        <ContactSection itemVariants={itemVariants} />
      </motion.div>
    </main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const { user } = useAuth();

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

        {/* Safe optional chaining implemented for role routing */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate
                to={user?.role === "DRIVER" ? "/driver-console" : "/dashboard"}
                replace
              />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Login />
              </motion.div>
            )
          }
        />

        {/* Secure Student Route */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT", "ADMIN"]} />}>
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<AppLoader isLoading={true} />}>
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

        {/* Secure Driver Route */}
        <Route element={<ProtectedRoute allowedRoles={["DRIVER", "ADMIN"]} />}>
          <Route
            path="/driver-console"
            element={
              <Suspense fallback={<AppLoader isLoading={true} />}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <DriverConsole />
                </motion.div>
              </Suspense>
            }
          />
        </Route>

        {/* Secure Admin Dashboard Route */}
        <Route
          path="/admin-panel"
          element={
            <Suspense fallback={<AppLoader isLoading={true} />}>
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <AdminDashboard />
              </motion.div>
            </Suspense>
          }
        />

        {/* Catch-all 404 Route */}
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
    <AuthProvider>
      <Router>
        <AdminGateway />
        <AppLoader isLoading={isAppLoading} />
        <CustomCursor />

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#18181b",
              color: "#fff",
              borderRadius: "12px",
              border: "1px solid #27272a",
            },
          }}
        />

        <SmoothScroll>
          <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-white font-sans overflow-x-hidden transition-colors duration-300 flex flex-col">
            <Navbar />
            {!isAppLoading && (
              <div className="flex-1 flex flex-col">
                <AnimatedRoutes />
                <footer className="h-24 border-t border-zinc-200 dark:border-zinc-800/50 mt-auto flex items-center justify-center text-zinc-500 dark:text-zinc-600 text-sm relative z-10 transition-colors duration-300">
                  VignanTMS Project © 2026.
                </footer>
              </div>
            )}
          </div>
        </SmoothScroll>
      </Router>
    </AuthProvider>
  );
}