import { motion } from "framer-motion";
import { Zap, Clock, Map } from "lucide-react";

export default function FeatureGrid({ itemVariants }) {
  return (
    <motion.div
      variants={itemVariants}
      className="w-full text-left pb-16"
      role="region"
      aria-label="Application Features"
    >
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-slate-900 dark:text-white transition-colors duration-300">
          Powerful Core Features
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-lg transition-colors duration-300">
          Everything you need to map routes and track data in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* Card 1 */}
        <div className="md:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between group hover:border-zinc-300 dark:hover:bg-zinc-800/80 transition-all shadow-sm min-h-[240px]">
          <div>
            <div className="w-12 h-12 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">
              Live Real-Time Tracking
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
              Connect instantly via Socket.io to monitor vehicle locations
              without delay across the campus grid.
            </p>
          </div>
          <div className="w-full h-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-4"></div>
        </div>

        {/* Card 2 */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between group hover:border-zinc-300 dark:hover:bg-zinc-800/80 transition-all shadow-sm min-h-[240px]">
          <div>
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">
              Departure Schedules
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Sync directly with academic timetables so you never miss a transit
              window.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between group hover:border-zinc-300 dark:hover:bg-zinc-800/80 transition-all shadow-sm min-h-[240px]">
          <div>
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4">
              <Map className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">
              Intelligent Routing
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Dynamic wayfinding optimized for the fastest campus traversal.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="md:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between group hover:border-zinc-300 dark:hover:bg-zinc-800/80 transition-all shadow-sm min-h-[240px]">
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">
              Accessible by Design
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
              Built natively with WAI-ARIA standards and keyboard navigation
              support to ensure inclusive usage for all users.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}