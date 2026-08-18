import { Bus, MapPin, Navigation } from "lucide-react";

export default function DemoMap() {
  return (
    <div className="w-full h-[450px] md:h-[550px] bg-slate-200 dark:bg-slate-950 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center border border-zinc-300/60 dark:border-zinc-800/80 transition-colors duration-300">
      {/* Background Grid Pattern for Map Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-70" />

      {/* Simulated Live Route Path */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 100,400 Q 300,100 600,300 T 1100,200"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="8 8"
          className="text-teal-500/40 animate-pulse"
        />
      </svg>

      {/* Simulated Bus Pin 1 */}
      <div className="absolute top-[30%] left-[45%] flex flex-col items-center group cursor-pointer">
        <div className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-lg flex items-center gap-2 mb-2 transition-transform group-hover:scale-105">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            BUS-A1 (On Time)
          </span>
        </div>
        <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-500/30 border-2 border-white dark:border-zinc-900">
          <Bus className="w-5 h-5" />
        </div>
      </div>

      {/* Simulated Bus Pin 2 */}
      <div className="absolute bottom-[35%] right-[25%] flex flex-col items-center group cursor-pointer">
        <div className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-lg flex items-center gap-2 mb-2 transition-transform group-hover:scale-105">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            BUS-B2 (Delayed)
          </span>
        </div>
        <div className="w-10 h-10 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30 border-2 border-white dark:border-zinc-900">
          <Bus className="w-5 h-5" />
        </div>
      </div>

      {/* Campus Hub Indicator */}
      <div className="absolute bottom-6 left-6 px-4 py-3 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600 dark:text-teal-400">
          <MapPin className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
            Vignan University Hub
          </h4>
          <p className="text-[11px] text-slate-500">
            All routes syncing live via WebSockets
          </p>
        </div>
      </div>
    </div>
  );
}