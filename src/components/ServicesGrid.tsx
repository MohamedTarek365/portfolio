import React, { useState } from "react";
import { ServiceItem } from "../types";
import { Check, Calendar, ArrowRight, Video, Sparkles, Send, ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServicesGridProps {
  services: ServiceItem[];
}

export default function ServicesGrid({ services }: ServicesGridProps) {
  const [bookingService, setBookingService] = useState<ServiceItem | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    company: "",
    date: "",
    notes: ""
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookingService(null);
      setBookingForm({ name: "", email: "", company: "", date: "", notes: "" });
    }, 3000);
  };

  return (
    <section id="services-section" className="py-20 border-t border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-2 justify-center">
            <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">COLLABORATION MODELS</span>
            <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
          </div>
          <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white mt-2 leading-tight">
            Professional Services
          </h2>
          <p className="text-slate-500 dark:text-zinc-400 mt-4 leading-relaxed text-sm">
            Meticulously scoped engagements focused on engineering velocity, system resiliency, and architectural clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div
              id={`service-card-${srv.type.toLowerCase()}`}
              key={srv.id}
              className="bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800/80 rounded-2xl p-8 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all hover:border-slate-200"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-100 dark:bg-zinc-800/60 text-slate-600 dark:text-zinc-350">
                    {srv.type}
                  </span>
                  <Calendar className="h-5 w-5 text-slate-400" />
                </div>

                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">
                  {srv.title}
                </h3>
                <p className="text-slate-500 dark:text-zinc-400 text-xs mb-6 font-mono uppercase tracking-wider font-semibold">
                  For: {srv.targetAudience}
                </p>

                <div className="h-px bg-slate-100 dark:bg-zinc-800/50 my-5" />

                <p className="text-slate-600 dark:text-zinc-350 text-sm leading-relaxed mb-6 font-medium">
                  {srv.subtitle}
                </p>

                <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase mb-4">
                  What is Included
                </h4>
                <ul className="space-y-3 mb-8">
                  {srv.included.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <Check className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
                      <span className="text-slate-600 dark:text-zinc-300 leading-relaxed text-xs font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-850 mb-6">
                  <span className="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                    Deliverable Outcome
                  </span>
                  <p className="text-xs font-semibold text-slate-850 dark:text-zinc-200 mt-1 leading-relaxed">
                    {srv.outcome}
                  </p>
                </div>

                <button
                  id={`book-service-${srv.id}`}
                  onClick={() => setBookingService(srv)}
                  className="w-full py-3.5 rounded-full border-2 border-[#0A0A0A] dark:border-zinc-700 text-[#0A0A0A] dark:text-white text-sm font-bold hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-zinc-850/80 transition-all flex items-center justify-center gap-1.5"
                >
                  Request Consultation <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form Dialog Modal */}
      <AnimatePresence>
        {bookingService && (
          <div
            id="booking-modal"
            className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setBookingService(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-6 md:p-8 w-full max-w-lg shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setBookingService(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {bookingSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <Sparkles className="h-6 w-6 animate-pulse" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                    Consultation Requested!
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-sm mx-auto">
                    Thank you. Mohamed will review your request and get in touch within 24 hours to secure a Zoom or Google Meet block.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-blue-500">
                      SECURE A CONSULTATION BLOCK
                    </span>
                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mt-1">
                      {bookingService.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed">
                      Confirm your system specs below. Let's design something scalable.
                    </p>
                  </div>

                  <div className="h-px bg-slate-100 dark:bg-zinc-800/60" />

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold text-slate-500">Your Name</label>
                        <input
                          type="text"
                          required
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50/50 dark:bg-zinc-950 text-sm focus:outline-hidden focus:border-blue-500 text-slate-800 dark:text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold text-slate-500">Corporate Email</label>
                        <input
                          type="email"
                          required
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50/50 dark:bg-zinc-950 text-sm focus:outline-hidden focus:border-blue-500 text-slate-800 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold text-slate-500">Company Name</label>
                        <input
                          type="text"
                          value={bookingForm.company}
                          onChange={(e) => setBookingForm({ ...bookingForm, company: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50/50 dark:bg-zinc-950 text-sm focus:outline-hidden focus:border-blue-500 text-slate-800 dark:text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold text-slate-500">Target Date</label>
                        <input
                          type="date"
                          required
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50/50 dark:bg-zinc-950 text-sm focus:outline-hidden focus:border-blue-500 text-slate-800 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-500">Brief Scope & Core Goals</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Detail any specific engineering bottlenecks, APIs, or data schemas you want me to audit..."
                        value={bookingForm.notes}
                        onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50/50 dark:bg-zinc-950 text-sm focus:outline-hidden focus:border-blue-500 text-slate-800 dark:text-white placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100/60 dark:border-blue-900/20 flex gap-2.5 items-start">
                    <Video className="h-4.5 w-4.5 text-blue-500 mt-0.5 shrink-0" />
                    <span className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                      Consultation blocks are conducted on secure 30-minute encrypted video streams, including an optional pre-call NDA contract.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 text-white dark:bg-white dark:text-zinc-900 rounded-xl text-sm font-semibold hover:bg-slate-850 dark:hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5"
                  >
                    Send Booking Request <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
