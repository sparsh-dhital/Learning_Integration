import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bus,
  Users,
  ShieldCheck,
  Plus,
  Trash2,
  X,
  UserCheck,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("buses");
  const [buses, setBuses] = useState([
    {
      id: 1,
      busNumber: "AP39VD3942",
      route: "VIJAYAWADA - KANKIPADU",
      driver: "V.NAGESWARA RAO",
      capacity: "50 Seats",
    },
    {
      id: 2,
      busNumber: "AP39UH1758",
      route: "VIJAYAWADA - SING NAGAR",
      driver: "S.VIJAYA PRASAD",
      capacity: "45 Seats",
    },
  ]);
  const [drivers, setDrivers] = useState([
    {
      id: 1,
      name: "V.NAGESWARA RAO",
      identifier: "9177518699",
      assignedBus: "AP39VD3942",
    },
    {
      id: 2,
      name: "S.VIJAYA PRASAD",
      identifier: "9876543210",
      assignedBus: "AP39UH1758",
    },
  ]);
  const [students] = useState([
    {
      id: 1,
      name: "Student Demo",
      identifier: "251FA04I95",
      status: "Approved",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [formData, setFormData] = useState({
    busNumber: "",
    route: "",
    driver: "",
    name: "",
    identifier: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleCreate = (e) => {
    e.preventDefault();
    if (modalType === "addBus") {
      setBuses([
        ...buses,
        {
          id: Date.now(),
          busNumber: formData.busNumber,
          route: formData.route,
          driver: formData.driver || "Unassigned",
          capacity: "50 Seats",
        },
      ]);
      toast.success("Bus added successfully!");
    } else if (modalType === "addDriver") {
      setDrivers([
        ...drivers,
        {
          id: Date.now(),
          name: formData.name,
          identifier: formData.identifier,
          assignedBus: formData.busNumber || "Pending",
        },
      ]);
      toast.success("Driver account created successfully!");
    }
    setIsModalOpen(false);
    setFormData({
      busNumber: "",
      route: "",
      driver: "",
      name: "",
      identifier: "",
      password: "",
    });
  };

  const handleDelete = (type, id) => {
    if (type === "bus") {
      setBuses(buses.filter((b) => b.id !== id));
      toast.success("Bus removed from fleet.");
    } else if (type === "driver") {
      setDrivers(drivers.filter((d) => d.id !== id));
      toast.success("Driver account deleted.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-white p-6 md:p-12 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6 transition-colors duration-300">
        <div>
          <div className="flex items-center gap-2 text-red-600 dark:text-red-500 mb-1">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-widest font-bold">
              Root Admin Authorization Active
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            VignanTMS Control Panel
          </h1>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("admin_token");
            navigate("/");
            toast("Exited Admin Gateway", { icon: "🔒" });
          }}
          className="px-4 py-2 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer border border-zinc-200 dark:border-zinc-700 shadow-sm"
        >
          <LogOut className="w-4 h-4" /> Exit Admin Mode
        </button>
      </div>

      <div className="flex gap-4 mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4 overflow-x-auto transition-colors duration-300">
        <button
          onClick={() => setActiveTab("buses")}
          className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer flex items-center gap-2 border ${activeTab === "buses" ? "bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20" : "bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}
        >
          <Bus className="w-4 h-4" /> Fleet Management ({buses.length})
        </button>
        <button
          onClick={() => setActiveTab("drivers")}
          className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer flex items-center gap-2 border ${activeTab === "drivers" ? "bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20" : "bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}
        >
          <Users className="w-4 h-4" /> Driver Accounts ({drivers.length})
        </button>
        <button
          onClick={() => setActiveTab("students")}
          className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer flex items-center gap-2 border ${activeTab === "students" ? "bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20" : "bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}
        >
          <UserCheck className="w-4 h-4" /> Student Directory ({students.length}
          )
        </button>
      </div>

      {activeTab === "buses" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Active Campus Buses</h2>
            <button
              onClick={() => {
                setModalType("addBus");
                setIsModalOpen(true);
              }}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" /> Add New Bus
            </button>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm transition-colors duration-300">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs uppercase text-slate-400 dark:text-zinc-500 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
                  <th className="p-4">Bus Number</th>
                  <th className="p-4">Assigned Route</th>
                  <th className="p-4">Driver Assigned</th>
                  <th className="p-4">Capacity</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {buses.map((bus) => (
                  <tr
                    key={bus.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="p-4 font-mono font-bold text-teal-600 dark:text-teal-400">
                      {bus.busNumber}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-zinc-300">
                      {bus.route}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-zinc-300">
                      {bus.driver}
                    </td>
                    <td className="p-4 text-sm text-slate-500 dark:text-zinc-400">
                      {bus.capacity}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete("bus", bus.id)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === "drivers" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Registered Driver Accounts</h2>
            <button
              onClick={() => {
                setModalType("addDriver");
                setIsModalOpen(true);
              }}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" /> Create Driver Account
            </button>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm transition-colors duration-300">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs uppercase text-slate-400 dark:text-zinc-500 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
                  <th className="p-4">Driver Name</th>
                  <th className="p-4">Mobile / ID</th>
                  <th className="p-4">Assigned Vehicle</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {drivers.map((driver) => (
                  <tr
                    key={driver.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="p-4 font-bold text-slate-900 dark:text-white">
                      {driver.name}
                    </td>
                    <td className="p-4 font-mono text-sm text-slate-600 dark:text-zinc-300">
                      {driver.identifier}
                    </td>
                    <td className="p-4 font-mono text-sm text-teal-600 dark:text-teal-400">
                      {driver.assignedBus}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete("driver", driver.id)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === "students" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-bold">Student Verification Register</h2>
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm transition-colors duration-300">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs uppercase text-slate-400 dark:text-zinc-500 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Registration ID</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="p-4 font-bold text-slate-900 dark:text-white">
                      {student.name}
                    </td>
                    <td className="p-4 font-mono text-sm text-slate-600 dark:text-zinc-300">
                      {student.identifier}
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold">
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 w-full max-w-md rounded-3xl p-8 shadow-2xl relative transition-colors duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full bg-zinc-100 dark:bg-zinc-800/50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
                {modalType === "addBus"
                  ? "Register New Fleet Bus"
                  : "Create Driver Credentials"}
              </h3>

              <form onSubmit={handleCreate} className="space-y-4">
                {modalType === "addBus" ? (
                  <>
                    <div>
                      <label className="block text-xs uppercase text-slate-500 dark:text-zinc-400 mb-1 font-semibold">
                        Bus Registration Number
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., AP39XX1234"
                        value={formData.busNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            busNumber: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-slate-500 dark:text-zinc-400 mb-1 font-semibold">
                        Assigned Route
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., VIJAYAWADA - CAMPUS"
                        value={formData.route}
                        onChange={(e) =>
                          setFormData({ ...formData, route: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-xs uppercase text-slate-500 dark:text-zinc-400 mb-1 font-semibold">
                        Driver Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-slate-500 dark:text-zinc-400 mb-1 font-semibold">
                        Mobile Number (Login ID)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="9876543210"
                        value={formData.identifier}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            identifier: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-slate-500 dark:text-zinc-400 mb-1 font-semibold">
                        Assign Bus Number
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="AP39VD3942"
                        value={formData.busNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            busNumber: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-teal-600/20 mt-4 cursor-pointer"
                >
                  Save Record
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}