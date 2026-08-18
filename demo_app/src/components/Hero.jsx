import { motion } from "framer-motion";
import { Sparkles, ArrowRight, LayoutDashboard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DemoMap from "./DemoMap";
import AnimatedShinyText from "./AnimatedShinyText";
import { useAuth } from "../context/AuthContext";

export default function Hero({ itemVariants }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePrimaryAction = () => {
    if (user) {
      navigate(user.role === "DRIVER" ? "/driver-console" : "/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="w-full flex flex-col items-center pt-20 md:pt-28">
      <motion.div
        variants={itemVariants}
        className="mb-8 flex items-center justify-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
          <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <AnimatedShinyText className="text-sm font-medium">
            Real-time location data powered by Node.js
          </AnimatedShinyText>
        </div>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-[1.1] mb-6 text-center text-slate-900 dark:text-white transition-colors duration-300"
      >
        Never Miss Your Bus{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-600 dark:from-teal-400 dark:via-emerald-300 dark:to-cyan-400">
          After Class Again.
        </span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-12 text-center transition-colors duration-300"
      >
        A high-performance tracking system designed for students. Monitor
        real-time campus bus locations, view precise departure schedules, and
        map optimal routes instantly.
      </motion.p>

      {/* Dynamic Action Area */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row items-center gap-4 mb-16"
      >
        <button
          onClick={handlePrimaryAction}
          className="relative overflow-hidden w-full sm:w-auto px-8 py-3.5 bg-teal-600 rounded-xl font-semibold text-white transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer border border-teal-500/50 hover:border-teal-400"
        >
          <span className="relative z-10 flex items-center gap-2">
            {user ? (
              <>
                <LayoutDashboard className="w-5 h-5" />
                Access {user.role === "DRIVER" ? "Driver Console" : "Dashboard"}
              </>
            ) : (
              <>
                View Live Map
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        <a
          href="#schedules"
          className="w-full sm:w-auto px-8 py-3.5 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-slate-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold transition-colors flex items-center gap-2 justify-center cursor-pointer shadow-sm text-center"
        >
          Check Schedules
        </a>
      </motion.div>

      {/* Forced to exactly 100% width of the max-w-[1400px] container */}
      <motion.div
        variants={itemVariants}
        className="w-full p-3 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xl dark:shadow-teal-950/20 mb-20 transition-colors duration-300"
      >
        <DemoMap />
      </motion.div>
    </div>
  );
}