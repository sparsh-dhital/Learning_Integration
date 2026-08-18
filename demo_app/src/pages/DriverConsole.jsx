import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Bus,
  MapPin,
  Power,
  Activity,
  AlertTriangle,
  Navigation2,
  LogOut,
  Clock,
  Send,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import toast from "react-hot-toast";

export default function DriverConsole() {
  const { user, logout } = useAuth();
  const [isTracking, setIsTracking] = useState(() => {
    return localStorage.getItem("vignan_trip_active") === "true";
  });
  const [location, setLocation] = useState({ lat: 0, lng: 0 });
  const [socketStatus, setSocketStatus] = useState("Connecting...");
  const [error, setError] = useState(null);
  const [pingCount, setPingCount] = useState(0);
  const [tripDuration, setTripDuration] = useState(0);

  const socketRef = useRef(null);
  const watchIdRef = useRef(null);
  const timerRef = useRef(null);

  // Initialize Socket Connection & Auto-resume tracking if active
  useEffect(() => {
    socketRef.current = io("http://127.0.0.1:5000", {
      transports: ["websocket"],
      reconnectionAttempts: 5,
    });

    socketRef.current.on("connect", () => {
      setSocketStatus("Connected to Network");
    });

    socketRef.current.on("disconnect", () => {
      setSocketStatus("Disconnected. Retrying...");
    });

    socketRef.current.on("connect_error", () => {
      setSocketStatus("Connection Error");
      toast.error("Failed to connect to the tracking network.");
    });

    // If user was previously tracking before a refresh, resume automatically
    if (isTracking) {
      startTracking(true);
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // Trip Duration Timer
  useEffect(() => {
    if (isTracking) {
      timerRef.current = setInterval(() => {
        setTripDuration((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
      setTripDuration(0);
    }
    return () => clearInterval(timerRef.current);
  }, [isTracking]);

  const startTracking = (isResuming = false) => {
    if (!navigator.geolocation) {
      setError("GPS is not supported by your browser or device.");
      toast.error("GPS not supported.");
      return;
    }

    setIsTracking(true);
    localStorage.setItem("vignan_trip_active", "true");
    setError(null);

    if (!isResuming) {
      toast.success("Live trip initiated successfully!");
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        setPingCount((prev) => prev + 1);

        // Stream coordinates to the Node.js backend via WebSockets
        if (socketRef.current && socketRef.current.connected) {
          socketRef.current.emit("driver_location_update", {
            busNumber: user.assignedBus,
            lat: latitude,
            lng: longitude,
          });
        }
      },
      (err) => {
        setIsTracking(false);
        localStorage.removeItem("vignan_trip_active");
        setError(
          "GPS signal lost. Please ensure location permissions are allowed.",
        );
        toast.error("GPS signal error.");
        console.error(err);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  };

  const stopTracking = () => {
    setIsTracking(false);
    localStorage.removeItem("vignan_trip_active");
    if (watchIdRef.current) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    toast("Trip paused.", { icon: "⏸️" });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[1400px] mx-auto px-6 py-8 md:py-12 min-h-[80vh] flex flex-col"
    >
      {/* Header Info */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            Driver Broadcast Console
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Logged in driver:{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              {user?.name}
            </span>{" "}
            ({user?.identifier})
          </p>
        </div>

        <button
          onClick={() => {
            if (isTracking) stopTracking();
            logout();
          }}
          className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-xl font-semibold text-sm transition-colors flex items-center gap-2 border border-red-500/20 cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </motion.div>

      {/* Driver Assignment Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex items-center gap-6">
          <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center shrink-0">
            <Bus className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Assigned Vehicle
            </p>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
              {user?.assignedBus || "Unassigned"}
            </h2>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex items-center gap-6 md:col-span-2">
          <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center shrink-0">
            <MapPin className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Assigned Route Schedule
            </p>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
              {user?.assignedRoute || "Standby"}
            </h2>
          </div>
        </div>
      </motion.div>

      {/* Telemetry Stats Bar (Appears when tracking) */}
      {isTracking && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8"
        >
          <div className="bg-teal-500/10 border border-teal-500/20 rounded-2xl p-4 flex items-center gap-4">
            <Clock className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            <div>
              <p className="text-xs font-medium text-slate-500">
                Trip Duration
              </p>
              <p className="text-lg font-bold text-slate-900 dark:text-white font-mono">
                {formatTime(tripDuration)}
              </p>
            </div>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-4 flex items-center gap-4">
            <Send className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            <div>
              <p className="text-xs font-medium text-slate-500">
                GPS Packets Sent
              </p>
              <p className="text-lg font-bold text-slate-900 dark:text-white font-mono">
                {pingCount}
              </p>
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-ping"></div>
            <div>
              <p className="text-xs font-medium text-slate-500">
                Signal Status
              </p>
              <p className="text-sm font-bold text-green-600 dark:text-green-400">
                High Accuracy GPS
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* The Master Control Interface */}
      <motion.div
        variants={itemVariants}
        className="flex-1 flex flex-col items-center justify-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm relative overflow-hidden min-h-[350px]"
      >
        {isTracking && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-96 h-96 bg-teal-500 rounded-full blur-[120px] animate-pulse"></div>
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-8 ${
              socketStatus === "Connected to Network"
                ? "bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400"
                : "bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400"
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {socketStatus}
            </span>
          </div>

          <button
            onClick={isTracking ? stopTracking : () => startTracking(false)}
            className={`relative group w-48 h-48 rounded-full flex flex-col items-center justify-center gap-4 transition-all duration-300 shadow-2xl cursor-pointer ${
              isTracking
                ? "bg-red-500 hover:bg-red-600 shadow-red-500/40"
                : "bg-teal-600 hover:bg-teal-500 shadow-teal-500/40"
            }`}
          >
            {isTracking && (
              <>
                <span className="absolute inset-0 rounded-full border-4 border-red-500 opacity-50 animate-ping"></span>
                <span
                  className="absolute inset-[-20px] rounded-full border-2 border-red-500/30 animate-ping"
                  style={{ animationDelay: "0.5s" }}
                ></span>
              </>
            )}

            <Power className="w-16 h-16 text-white drop-shadow-md z-10" />
            <span className="text-white font-extrabold tracking-widest uppercase text-xl z-10">
              {isTracking ? "Stop Trip" : "Start Trip"}
            </span>
          </button>

          <div className="mt-10 min-h-[80px]">
            {error ? (
              <div className="flex items-start gap-2 text-red-500 text-sm font-medium bg-red-500/10 p-4 rounded-xl border border-red-500/20">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <p className="text-left">{error}</p>
              </div>
            ) : isTracking ? (
              <div className="space-y-2">
                <p className="text-teal-600 dark:text-teal-400 font-bold flex items-center justify-center gap-2">
                  <Navigation2 className="w-5 h-5 animate-bounce" /> Live GPS
                  Broadcasting Active
                </p>
                <p className="text-slate-500 font-mono text-xs font-semibold bg-zinc-100 dark:bg-zinc-950 px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800">
                  LAT: {location.lat.toFixed(6)} • LNG:{" "}
                  {location.lng.toFixed(6)}
                </p>
              </div>
            ) : (
              <p className="text-slate-500 text-sm font-medium">
                Tap{" "}
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  Start Trip
                </span>{" "}
                when you begin your route. Keep this page open while driving to
                stream live coordinates to students.
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}