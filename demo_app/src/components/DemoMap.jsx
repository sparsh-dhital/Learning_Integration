import { motion } from "framer-motion";
import { Navigation2, MapPin } from "lucide-react";
import BorderBeam from "./BorderBeam";

export default function DemoMap() {
  return (
    <div className="w-full h-100 md:h-125 bg-slate-100 dark:bg-slate-950 border border-zinc-300 dark:border-zinc-800 rounded-2xl relative overflow-hidden flex items-center justify-center shadow-2xl shadow-teal-900/10 dark:shadow-teal-950/40 transition-colors duration-300">
      <BorderBeam duration={8} borderWidth={2} />

      {/* Background Grid - Inverts in light mode to stay visible */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 invert dark:invert-0 dark:opacity-40 bg-center transition-all duration-300" />

      {/* Central Campus Marker & Radar Pulse */}
      <div className="absolute flex items-center justify-center">
        <MapPin className="w-6 h-6 text-slate-500 dark:text-slate-400 z-10" />
        <motion.div
          animate={{ scale: [1, 3, 6], opacity: [0.5, 0.2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
          className="absolute w-16 h-16 border border-teal-500 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 5, 10], opacity: [0.3, 0.1, 0] }}
          transition={{
            duration: 4,
            delay: 1,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute w-16 h-16 border border-teal-500 rounded-full"
        />
      </div>

      {/* Simulated Bus 1 */}
      <motion.div
        animate={{ x: [-200, -100, 50, 180], y: [150, 80, 20, -100] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute flex items-center gap-2 z-20"
      >
        <div className="relative flex items-center justify-center w-8 h-8 bg-white dark:bg-zinc-900 border border-teal-500 dark:border-teal-400 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.3)] dark:shadow-[0_0_15px_rgba(45,212,191,0.5)] transition-colors duration-300">
          <Navigation2 className="w-4 h-4 text-teal-600 dark:text-teal-400 rotate-45" />
        </div>
        <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur text-xs px-2 py-1 rounded text-teal-700 dark:text-teal-300 border border-zinc-200 dark:border-zinc-800 font-mono shadow-sm dark:shadow-none transition-colors duration-300">
          Route A
        </div>
      </motion.div>

      {/* Simulated Bus 2 */}
      <motion.div
        animate={{ x: [150, 50, -50, -180], y: [-150, -50, 80, 120] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute flex items-center gap-2 z-20"
      >
        <div className="relative flex items-center justify-center w-8 h-8 bg-white dark:bg-zinc-900 border border-purple-500 dark:border-purple-400 rounded-full shadow-[0_0_15px_rgba(192,132,252,0.3)] dark:shadow-[0_0_15px_rgba(192,132,252,0.5)] transition-colors duration-300">
          <Navigation2 className="w-4 h-4 text-purple-600 dark:text-purple-400 -rotate-125" />
        </div>
        <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur text-xs px-2 py-1 rounded text-purple-700 dark:text-purple-300 border border-zinc-200 dark:border-zinc-800 font-mono shadow-sm dark:shadow-none transition-colors duration-300">
          Route B
        </div>
      </motion.div>

      {/* Status Overlay */}
      <div className="absolute top-4 left-4 flex gap-3">
        <span className="px-3 py-1.5 bg-green-100 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-700 dark:text-green-400 text-xs rounded-full flex items-center gap-2 font-medium transition-colors duration-300">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Socket.io Connected
        </span>
      </div>
    </div>
  );
}
