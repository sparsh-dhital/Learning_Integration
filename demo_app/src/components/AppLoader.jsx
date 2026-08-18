import { motion, AnimatePresence } from "framer-motion";
import { BusFront } from "lucide-react";

export default function AppLoader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="app-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-999 flex flex-col items-center justify-center bg-slate-50 dark:bg-[#030712] transition-colors duration-300"
          role="status"
          aria-label="Loading application"
        >
          <div className="relative flex flex-col items-center">
            {/* The Bouncing Bus */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl dark:shadow-2xl dark:shadow-teal-900/20 mb-8 transition-colors duration-300"
            >
              <BusFront
                className="w-12 h-12 text-teal-600 dark:text-teal-400"
                aria-hidden="true"
              />
            </motion.div>

            {/* The Moving Road Animation */}
            <div className="absolute top-18.75 w-32 h-1 overflow-hidden opacity-50 z-0">
              <motion.div
                animate={{ x: [0, -64] }}
                transition={{ duration: 0.4, repeat: Infinity, ease: "linear" }}
                className="w-[200%] h-full border-b-4 border-dashed border-slate-300 dark:border-zinc-700"
              />
            </div>

            {/* Premium Progress Bar */}
            <div className="w-48 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mb-4 transition-colors duration-300">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="h-full bg-teal-600 dark:bg-teal-500 rounded-full"
              />
            </div>

            {/* Pulsing Status Text */}
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="text-sm font-medium text-slate-500 dark:text-slate-400 font-mono tracking-widest uppercase"
            >
              Routing...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
