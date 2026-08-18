import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Users,
  Activity,
  Clock,
  CarFront,
  CheckCircle2,
  AlertCircle,
  Compass,
  Server,
  Send,
  Radio,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import axios from "axios";
import BusMap from "../components/BusMap";

export default function Dashboard() {
  const { user } = useAuth();
  const [isFetchingData, setIsFetchingData] = useState(true);
  const [formStatus, setFormStatus] = useState("idle");
  const [liveBuses, setLiveBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);

  // Fetch initial fleet data and establish socket connection
  useEffect(() => {
    const fetchFleet = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:5000/api/admin/fleet",
        );
        setLiveBuses(response.data);
      } catch (error) {
        console.error("Failed to fetch fleet data:", error);
        setLiveBuses([
          {
            busNumber: "AP39VD3942",
            route: "VIJAYAWADA - KANKIPADU",
            driverName: "V.NAGESWARA RAO",
            status: "OFFLINE",
            currentLocation: { lat: 0, lng: 0 },
          },
          {
            busNumber: "AP39UH1758",
            route: "VIJAYAWADA - SING NAGAR",
            driverName: "S.VIJAYA PRASAD",
            status: "OFFLINE",
            currentLocation: { lat: 0, lng: 0 },
          },
          {
            busNumber: "AP39VD3941",
            route: "VIJAYAWADA - GOLLAPUDI , VARADHI",
            driverName: "P.SESHAGIRI",
            status: "OFFLINE",
            currentLocation: { lat: 0, lng: 0 },
          },
        ]);
      } finally {
        setIsFetchingData(false);
      }
    };

    fetchFleet();

    const socket = io("http://127.0.0.1:5000", {
      transports: ["websocket"],
    });

    socket.on("bus_location_changed", (data) => {
      setLiveBuses((prevBuses) =>
        prevBuses.map((bus) =>
          bus.busNumber === data.busNumber
            ? {
                ...bus,
                status: "ON_ROUTE",
                currentLocation: { lat: data.lat, lng: data.lng },
              }
            : bus,
        ),
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
      e.target.reset();
    }, 1000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const activeCount = liveBuses.filter((b) => b.status === "ON_ROUTE").length;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[1400px] mx-auto px-6 py-8 md:py-12"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="mb-8 md:mb-10 w-full">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2 transition-colors duration-300">
          VignanTMS Student Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base lg:text-lg transition-colors duration-300 max-w-3xl break-words">
          Welcome back{user ? `, ${user.name}` : ""} ({user?.identifier}).
          Real-time tracking grid is active.
        </p>
      </motion.div>

      {/* Top Metrics Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
      >
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-colors duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 flex items-center justify-center">
              <CarFront className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <span className="text-xs font-medium px-2.5 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />{" "}
              Live
            </span>
          </div>
          <div>
            {isFetchingData ? (
              <div className="h-9 w-16 bg-zinc-200 dark:bg-zinc-800 rounded-xl animate-pulse mb-1"></div>
            ) : (
              <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1">
                {activeCount}
              </h3>
            )}
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Active Buses on Route
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-colors duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1">
              21
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total Fleet Routes
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-colors duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1">
              GPS
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Real-Time Streaming
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-colors duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1">
              100%
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              WebSocket Uptime
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Content Area: Live Fleet Status Table */}
      <motion.div
        variants={itemVariants}
        className="mb-10 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm transition-colors duration-300"
      >
        <div className="p-6 md:p-8 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center transition-colors duration-300">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Live Fleet Telemetry
            </h2>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 text-xs font-semibold">
              <Radio className="w-3 h-3 animate-pulse" /> Live Sync
            </span>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Updates automatically via Socket.io
          </span>
        </div>

        <div className="overflow-x-auto p-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-zinc-100 dark:border-zinc-800/60 transition-colors duration-300">
                <th className="p-4 font-semibold">Bus Number</th>
                <th className="p-4 font-semibold">Route</th>
                <th className="p-4 font-semibold">Driver Name</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">
                  Live Map / Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
              {isFetchingData
                ? [1, 2, 3, 4].map((index) => (
                    <tr key={index}>
                      <td className="p-4">
                        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse"></div>
                      </td>
                      <td className="p-4">
                        <div className="h-4 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse"></div>
                      </td>
                      <td className="p-4">
                        <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse"></div>
                      </td>
                      <td className="p-4">
                        <div className="h-6 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse"></div>
                      </td>
                      <td className="p-4 flex justify-end">
                        <div className="h-8 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-xl animate-pulse mt-1"></div>
                      </td>
                    </tr>
                  ))
                : liveBuses.map((bus) => (
                    <tr
                      key={bus.busNumber}
                      className="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/20 transition-colors duration-200"
                    >
                      <td className="p-4 font-mono text-sm font-bold text-slate-900 dark:text-slate-200">
                        {bus.busNumber}
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {bus.route}
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {bus.driverName}
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            bus.status === "ON_ROUTE"
                              ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400 animate-pulse"
                              : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                          }`}
                        >
                          {bus.status === "ON_ROUTE" ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5" />
                          )}
                          {bus.status === "ON_ROUTE" ? "On Route" : "Offline"}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {bus.status === "ON_ROUTE" &&
                        bus.currentLocation?.lat !== 0 ? (
                          <button
                            onClick={() => setSelectedBus(bus)}
                            className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold transition-all shadow-sm cursor-pointer"
                          >
                            View Map
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400 font-mono">
                            Awaiting Signal
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Symmetrical Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm flex flex-col justify-between transition-colors duration-300"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Quick Route Inquiry
              </h3>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400">
                Dispatcher Portal
              </span>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Select Bus ID
                </label>
                <select className="w-full px-4 py-3 bg-zinc-50 dark:bg-slate-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50">
                  {liveBuses.map((b) => (
                    <option key={b.busNumber}>
                      {b.busNumber} ({b.route})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Broadcast Message
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Delay expected due to gate traffic..."
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-slate-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 placeholder:text-zinc-400"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full mt-2 relative overflow-hidden px-6 py-3.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {formStatus === "submitting"
                    ? "Broadcasting..."
                    : formStatus === "success"
                      ? "Broadcast Sent Successfully!"
                      : "Dispatch Route Update"}
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </form>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="space-y-6 flex flex-col justify-between"
        >
          <div className="bg-gradient-to-br from-teal-600 to-cyan-700 rounded-3xl p-8 text-white shadow-xl shadow-teal-900/10 flex flex-col justify-between flex-1 mb-6">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-2">
                Need a different route?
              </h3>
              <p className="text-teal-100 text-sm leading-relaxed mb-6">
                Access the dynamic routing engine to find the fastest path
                across campus right now.
              </p>
            </div>
            <button className="w-full py-3.5 bg-white text-teal-700 rounded-xl font-semibold hover:bg-teal-50 transition-colors cursor-pointer shadow-md">
              Open Wayfinder
            </button>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm transition-colors duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <Server className="w-5 h-5 text-slate-700 dark:text-slate-300" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                System Logistics
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Node.js Server
                </span>
                <span className="text-sm font-semibold text-green-600 dark:text-green-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>{" "}
                  Online
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Socket.io WebSockets
                </span>
                <span className="text-sm font-semibold text-green-600 dark:text-green-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>{" "}
                  Active
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Map Modal */}
      <AnimatePresence>
        {selectedBus && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedBus(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 w-full max-w-3xl rounded-3xl p-6 shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                    Live Tracking: {selectedBus.busNumber}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedBus.route} • Driver: {selectedBus.driverName}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedBus(null)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Render Leaflet BusMap */}
              <div className="w-full rounded-2xl overflow-hidden shadow-inner">
                <BusMap bus={selectedBus} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}