import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    formData.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="w-full h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 text-center shadow-sm flex flex-col items-center justify-center transition-colors duration-300">
        <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8 text-teal-600 dark:text-teal-400" />
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
          Message Sent!
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          We'll get back to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-semibold rounded-xl transition-colors cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm flex flex-col justify-between transition-colors duration-300">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-1.5">
            Get in Touch
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Have a question or need to report an issue with the transit routes?
            Send us a message.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
          aria-label="Contact Form"
        >
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="w-full px-4 py-3 bg-zinc-50 dark:bg-slate-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50"
              placeholder="student@vignan.ac.in"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="3"
              className="w-full px-4 py-3 bg-zinc-50 dark:bg-slate-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 resize-none"
              placeholder="How can we help?"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="relative overflow-hidden w-full px-6 py-3 bg-teal-600 disabled:bg-teal-600/50 text-white rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-md border border-teal-500/50 hover:border-teal-400 mt-2"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {status === "submitting" ? "Sending..." : "Send Message"}
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
            {status !== "submitting" && (
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
          </button>

          {status === "error" && (
            <p className="text-red-500 text-sm font-medium text-center mt-2">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}