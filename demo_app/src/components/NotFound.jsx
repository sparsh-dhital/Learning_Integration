import { motion } from "framer-motion";
import { MapPinOff, ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <main
      className="min-h-[80vh] flex items-center justify-center p-6 relative overflow-hidden"
      aria-labelledby="error-title"
    >
      <motion.div
        className="relative z-10 w-full max-w-2xl text-center flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="w-24 h-24 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl flex items-center justify-center mb-8 shadow-xl dark:shadow-2xl dark:shadow-teal-950/20 transition-colors duration-300"
          aria-hidden="true"
        >
          <MapPinOff className="w-12 h-12 text-teal-600 dark:text-teal-500" />
        </motion.div>

        <motion.h1
          variants={itemVariants}
          id="error-title"
          className="text-7xl md:text-9xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-linear-to-b from-slate-900 to-slate-400 dark:from-white dark:to-slate-500 transition-colors duration-300"
        >
          404
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-slate-900 dark:text-slate-200 transition-colors duration-300"
        >
          Route Not Found
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-slate-600 dark:text-slate-400 text-lg max-w-md mx-auto mb-12 transition-colors duration-300"
        >
          It looks like this bus stop doesn't exist or the campus route you're
          looking for has been moved.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          {/* Standardized Secondary Button */}
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto px-8 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-slate-900 dark:text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </button>

          {/* Standardized Primary Magnetic Button */}
          <button
            onClick={() => navigate("/")}
            className="relative overflow-hidden w-full sm:w-auto px-8 py-3 bg-teal-600 rounded-xl font-semibold text-white transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer border border-teal-500/50 hover:border-teal-400"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Home className="w-4 h-4" />
              Return to Map
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </motion.div>
      </motion.div>
    </main>
  );
}
