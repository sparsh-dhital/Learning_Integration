import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, MessageSquare, CheckCircle2 } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ContactSection({ itemVariants }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };

    try {
      // Send request to your local Node.js backend server where Resend is set up
      const response = await axios.post(
        "http://127.0.0.1:5000/api/contact",
        formData,
      );

      if (response.data.success) {
        toast.success(
          "Inquiry sent successfully to sparshdhital.official@gmail.com!",
        );
        setSubmitted(true);
        e.target.reset();
      } else {
        toast.error("Failed to send message. Please check backend logs.");
      }
    } catch (error) {
      toast.error("Network error: Ensure your backend server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      variants={itemVariants}
      className="w-full py-16 px-4 md:px-0"
    >
      <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 md:p-12 shadow-xl transition-colors duration-300 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 font-bold mb-2 block">
            Direct Dispatch Portal
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Have Questions or Route Inquiries?
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm">
            Send your feedback or transport requests directly to administration
            at{" "}
            <span className="font-mono text-teal-600 dark:text-teal-400">
              sparshdhital.official@gmail.com
            </span>
            .
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Your Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g., John Doe"
                  className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-zinc-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Your Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g., student@vignan.ac.in"
                  className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-zinc-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase font-semibold text-slate-500 dark:text-zinc-400 mb-2">
              Message / Route Inquiry
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-zinc-400" />
              <textarea
                name="message"
                required
                rows="4"
                placeholder="Type your message or transit query here..."
                className="w-full pl-12 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-zinc-500 resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-teal-600 hover:bg-teal-500 text-white rounded-2xl font-semibold text-sm transition-all shadow-lg shadow-teal-600/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Sending Inquiry...</span>
            ) : submitted ? (
              <span className="flex items-center gap-2 text-teal-100">
                <CheckCircle2 className="w-5 h-5" /> Inquiry Sent Successfully
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Send Message <Send className="w-4 h-4" />
              </span>
            )}
          </button>
        </form>
      </div>
    </motion.section>
  );
}