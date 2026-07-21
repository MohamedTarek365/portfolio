import React, { useState } from "react";
import { DatabaseContent, AboutValue, AboutTimeline } from "../types";
import { Github, Linkedin, Facebook, MessageSquare, Shield, BookOpen, Star, Mail, CheckCircle, Send, SendHorizontal, Code2, Users, Flame, ChevronRight, Terminal } from "lucide-react";
import { motion } from "motion/react";

interface HomeProps {
  db: DatabaseContent;
  setActiveTab: (tab: string) => void;
}

export default function Home({ db, setActiveTab }: HomeProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const trustMetrics = [
    { value: "5+ Years", label: "Model Development", icon: <Code2 className="h-4.5 w-4.5 text-blue-500" /> },
    { value: "1M+", label: "Automated API Loads Daily", icon: <Flame className="h-4.5 w-4.5 text-orange-500" /> },
    { value: "12+", label: "Technical Workshops Hosted", icon: <Users className="h-4.5 w-4.5 text-indigo-500" /> },
    { value: "99.99%", label: "System Ingestion Uptime", icon: <CheckCircle className="h-4.5 w-4.5 text-emerald-500" /> }
  ];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState)
      });

      if (res.ok) {
        setSubmissionSuccess(true);
        setFormState({ name: "", email: "", company: "", subject: "", message: "" });
        setTimeout(() => setSubmissionSuccess(false), 3000);
      } else {
        throw new Error("Failed to submit form.");
      }
    } catch (err: any) {
      setErrorMsg("An issue occurred sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="pt-32 pb-16 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="flex-1 space-y-6 text-center lg:text-left">
          {/* Top category label & line decoration */}
          <div className="flex items-center gap-2.5 justify-center lg:justify-start">
            <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">AI & Automation Engineer</span>
            <div className="h-[1px] w-12 bg-slate-200 dark:bg-zinc-800"></div>
          </div>

          {db.hero.availableForWork && (
            <div
              id="hero-availability"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-100 dark:border-emerald-950/30 bg-emerald-50/50 dark:bg-emerald-950/10 self-center lg:self-start shadow-2xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Available for Collaboration
              </span>
            </div>
          )}

          <h1 className="text-5xl sm:text-6xl md:text-[84px] leading-[1] font-display font-black tracking-[-0.04em] text-slate-900 dark:text-white">
            {db.hero.title.split(".")[0]}. <br />
            <span className="text-slate-400 dark:text-zinc-500">{db.hero.title.split(".")[1] || ""}</span>
          </h1>

          <p className="text-slate-500 dark:text-zinc-400 text-sm sm:text-base md:text-xl leading-relaxed max-w-2xl font-medium">
            {db.hero.subtitle}
          </p>

          {/* Social icons strip */}
          <div className="flex items-center gap-3.5 justify-center lg:justify-start">
            <a
              href={db.settings?.socialLinks?.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={db.settings?.socialLinks?.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
              aria-label="GitHub Codebase"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${db.settings?.socialLinks?.email}`}
              className="p-2.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Direct Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <a
              href="#contact-form-section"
              className="w-full sm:w-auto px-8 py-4 bg-[#0A0A0A] dark:bg-white text-white dark:text-zinc-950 rounded-full font-semibold flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-lg shadow-slate-900/10 dark:shadow-none"
            >
              <span>{db.hero.ctaText}</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.75 9H14.25M14.25 9L9 3.75M14.25 9L9 14.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <button
              onClick={() => setActiveTab("projects")}
              className="w-full sm:w-auto px-8 py-4 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 rounded-full font-semibold hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors flex items-center justify-center gap-1.5"
            >
              {db.hero.secondaryCtaText} <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="w-full max-w-sm shrink-0 flex justify-center">
          <div className="relative h-[380px] w-[300px] sm:h-[420px] sm:w-[340px] rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-zinc-850 bg-slate-50">
            <img
              src={db.hero.portraitUrl}
              alt="Mohamed Tarek Portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale-20 hover:grayscale-0 transition-all duration-700"
            />
            {/* Absolute Focus Overlay */}
            <div className="absolute inset-x-5 bottom-5 bg-white/20 dark:bg-black/30 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-xl p-4">
              <p className="text-[10px] text-white/80 font-bold uppercase tracking-widest mb-1">Current Focus</p>
              <p className="text-white font-semibold text-xs leading-normal">Scaling Neural Architectures for Enterprise Automation</p>
            </div>
            
            {/* Location badge */}
            <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="text-[9px] text-white font-mono uppercase tracking-wider font-bold">Cairo, Egypt</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST METRICS STRIP */}
      <section className="bg-slate-50 dark:bg-zinc-950/40 border-y border-slate-100 dark:border-zinc-900/60 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustMetrics.map((met, idx) => (
            <div key={idx} className="flex gap-4 items-center p-2">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-zinc-900 border border-slate-150 dark:border-zinc-800 flex items-center justify-center shadow-2xs">
                {met.icon}
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-display font-black text-slate-900 dark:text-white">
                  {met.value}
                </h4>
                <p className="text-slate-500 dark:text-zinc-400 text-xs mt-0.5 leading-tight">
                  {met.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT STORY & JOURNEY */}
      <section id="about-section" className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-16 py-10">
        {/* Left story text */}
        <div className="lg:col-span-3 space-y-6">
          {/* Section heading decorated with high contrast elements */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">STORY & VALUES</span>
            <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
          </div>
          <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.1] mb-6">
            The Philosophy of Intelligent Automation
          </h2>

          <p className="text-slate-600 dark:text-zinc-300 text-sm md:text-base leading-relaxed">
            {db.about.storyText}
          </p>

          {/* Mission Box */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-850/80">
            <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">
              Mission Statement
            </span>
            <p className="text-sm font-display font-medium text-slate-800 dark:text-zinc-200 mt-2 leading-relaxed">
              "{db.about.missionText}"
            </p>
          </div>

          {/* Core values block */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            {db.about.values?.map((val: AboutValue, idx: number) => (
              <div key={idx} className="space-y-1.5">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  {val.title}
                </h4>
                <p className="text-slate-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right timeline */}
        <div className="lg:col-span-2 space-y-8">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
            Milestone Chronology
          </h3>

          <div className="relative border-l border-slate-200 dark:border-zinc-800 pl-6 ml-1 space-y-8">
            {db.about.timeline?.map((time: AboutTimeline, idx: number) => (
              <div key={idx} className="relative group">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white dark:border-zinc-900 bg-blue-500 group-hover:scale-125 transition-transform" />
                <span className="text-xs font-mono font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded">
                  {time.year}
                </span>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-2 leading-tight">
                  {time.title}
                </h4>
                <p className="text-slate-500 dark:text-zinc-400 text-xs mt-1.5 leading-relaxed">
                  {time.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONTACT CTA FORM SECTION */}
      <section id="contact-form-section" className="max-w-7xl mx-auto px-6 py-10 border-t border-slate-100 dark:border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-6">
            {/* Section heading decorated with high contrast elements */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">ENGAGEMENT GATEWAY</span>
              <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
            </div>
            <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.1] mb-6">
              Connect With Mohamed
            </h2>
            <p className="text-slate-500 dark:text-zinc-400 text-sm leading-relaxed max-w-sm">
              Ready to automate operations, scale ML architectures, or up-skill your software department? Securely submit your specifications below.
            </p>

            <div className="space-y-4 pt-4 text-xs font-mono font-semibold text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-blue-500" />
                <span>{db.settings?.socialLinks?.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Linkedin className="h-4.5 w-4.5 text-blue-500" />
                <span>linkedin.com/in/mohamed-tarek</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-3xl border border-slate-150 dark:border-zinc-800 shadow-sm relative overflow-hidden">
              {submissionSuccess ? (
                <div className="text-center py-12 space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                    Message Dispatched Successfully
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-sm mx-auto">
                    Thank you. Your project parameters have been securely saved to the platform's administrator queue.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Professional Email</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Company (Optional)</label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Subject</label>
                      <input
                        type="text"
                        required
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-400 uppercase">Project Specs & Message</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Outline any machine learning tasks, automation goals, or workshop timelines..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors placeholder:text-slate-400"
                    />
                  </div>

                  {errorMsg && <p className="text-xs text-red-500 font-medium">{errorMsg}</p>}

                  <button
                    id="contact-form-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#0A0A0A] text-white dark:bg-white dark:text-zinc-950 rounded-full text-sm font-semibold hover:scale-[1.01] hover:bg-black/95 dark:hover:bg-slate-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 dark:shadow-none"
                  >
                    Transmit Secure Message <SendHorizontal className="h-4.5 w-4.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
